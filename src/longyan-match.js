import {
  LongyanGame, analyzeWin, isWildTile, normalizeMode, tileName
} from './longyan-rules.js';

const nextSeat = seat => (seat + 1) % 4;
const distance = (from, to) => (to - from + 4) % 4;

function tileCounts(hand) {
  const counts = new Map();
  for (const tile of hand) counts.set(tile, (counts.get(tile) || 0) + 1);
  return counts;
}

function suitPotential(counts) {
  const memo = new Map();
  function visit(source) {
    const first = source.findIndex(n => n > 0);
    if (first < 0) return 0;
    const key = source.join(',');
    if (memo.has(key)) return memo.get(key);
    let best = -Infinity;
    const take = (indices, score) => {
      for (const i of indices) source[i]--;
      const value = score + visit(source);
      for (const i of indices) source[i]++;
      best = Math.max(best, value);
    };
    if (source[first] >= 3) take([first, first, first], 6.8);
    if (source[first] >= 2) take([first, first], 2.65);
    if (first < 7 && source[first + 1] && source[first + 2]) take([first, first + 1, first + 2], 5.8);
    if (first < 8 && source[first + 1]) take([first, first + 1], 1.25);
    if (first < 7 && source[first + 2]) take([first, first + 2], .72);
    take([first], -.48);
    memo.set(key, best);
    return best;
  }
  return visit(counts.slice());
}

function handPotential(hand, goldFaces = []) {
  const gold = new Set(goldFaces);
  // Mirror the adjudicator: with one revealed gold a white dragon is a natural
  // copy of that gold's face, not a free joker.
  const whiteFace = gold.size === 1 && !gold.has(34) ? goldFaces[0] : null;
  const counts = Array(34).fill(0);
  let wild = 0;
  for (const tile of hand) {
    if (tile === 34 && whiteFace) counts[whiteFace - 1]++;
    else if (tile === 34 || gold.has(tile)) wild++;
    else if (tile >= 1 && tile <= 34) counts[tile - 1]++;
  }
  let value = wild * 5.4;
  for (let suit = 0; suit < 3; suit++) {
    value += suitPotential(counts.slice(suit * 9, suit * 9 + 9));
  }
  for (let i = 27; i < 34; i++) {
    const n = counts[i];
    value += n >= 3 ? 6.8 : n === 2 ? 2.65 : n === 1 ? -1.1 : 0;
  }
  return value;
}

export function chooseAIDiscard(hand, goldFaces = [], rng = Math.random) {
  if (!hand.length) return null;
  // 假金白板可自由打出，只排除真金；白板按真金牌面参与手牌价值评估。
  const candidates = [...new Set(hand)].filter(tile => !goldFaces.includes(tile));
  const pool = candidates.length ? candidates : [...new Set(hand)];
  let best = -Infinity, choices = [];
  for (const tile of pool) {
    const copy = hand.slice();
    copy.splice(copy.indexOf(tile), 1);
    const score = handPotential(copy, goldFaces);
    if (score > best + 1e-7) { best = score; choices = [tile]; }
    else if (Math.abs(score - best) <= 1e-7) choices.push(tile);
  }
  return choices[Math.floor(rng() * choices.length)];
}

export class LongyanMatch {
  constructor(options = {}) {
    this.mode = normalizeMode(options.mode || 'half');
    this.rng = options.rng || Math.random;
    this.humanSeat = options.humanSeat ?? 0;
    this.baseScore = options.baseScore ?? 1;
    this.dealerMultiplier = options.dealerMultiplier ?? 2;
    this.scoring = {
      // Provisional full-auto gold-draw ladder; keep these values configurable
      // until the local table's 4/5/6-gold schedule is confirmed.
      goldDrawMultipliers: { 4: 4, 5: 8, 6: 16 },
      robKongMultiplier: 2,
      ...(options.scoring || {})
    };
    this.totalScores = [0, 0, 0, 0];
    this.round = 0;
    this.pendingPrompt = null;
    this.passed = new Set();
    this.message = '';
    this.game = null;
  }

  start({ dealer } = {}) {
    const seat = dealer ?? Math.floor(this.rng() * 4);
    this.game = new LongyanGame({
      mode: this.mode, rng: this.rng, baseScore: this.baseScore,
      dealerMultiplier: this.dealerMultiplier, scoring: this.scoring
    });
    this.game.start({ dealer: seat });
    this.game.players.forEach((player, i) => { player.score = this.totalScores[i]; });
    this.round++;
    this.pendingPrompt = null;
    this.passed.clear();
    this.message = '新的一局开始';
    return this.snapshot();
  }

  get phase() { return this.game?.phase || 'idle'; }
  get dealer() { return this.game?.dealer ?? 0; }
  get turn() { return this.game?.turn ?? 0; }

  _winFor(seat, method = 'self-draw', winningTile = null) {
    const player = this.game.players[seat];
    return analyzeWin(player.hand, {
      mode: this.mode, goldFaces: this.game.goldFaces,
      meldCount: player.melds.length, winningTile, winMethod: method,
      tourLevel: player.tourLevel || 0
    });
  }

  _finishWin(seat, win, event = 'self-draw-win') {
    this.game.winner = seat;
    this.game.winResult = win;
    this.game.phase = 'finished';
    this.game.events.push({ type: event, player: seat, win });
    this.pendingPrompt = null;
    this._settle();
    this.message = this.game.winResult?.kind === 'heavenly'
      ? '天胡！'
      : seat === this.humanSeat ? '自摸成功！' : 'AI ' + (seat + 1) + ' 自摸';
  }

  _settle() {
    if (this.game?.phase !== 'finished' || this.game.winner == null || this.game.winSettlement) return;
    const settlement = this.game.settleCurrentWin();
    if (settlement) this.totalScores = this.game.players.map(player => player.score);
  }

  _seatOrder(candidates, from) {
    return candidates.slice().sort((a, b) => distance(from, a.player) - distance(from, b.player));
  }

  _openingStep() {
    const candidates = this._seatOrder(
      this.game.openingClaims.filter(item => !this.passed.has(item.player)),
      this.game.dealer
    );
    if (!candidates.length) {
      this.game.phase = 'discard';
      this.game.turn = this.game.dealer;
      this.pendingPrompt = null;
      this.message = '开局抢金阶段结束';
      return 'opening-passed';
    }
    const claim = candidates[0];
    if (claim.player === this.humanSeat) {
      this.pendingPrompt = 'opening-claim';
      this.message = claim.kind === 'heavenly' ? '天胡！' : '可以抢金，选择胡牌或过';
      return 'human-input';
    }
    this.game.resolveOpeningClaim(claim.player);
    this._settle();
    this.message = claim.kind === 'heavenly' ? 'AI 天胡' : 'AI ' + (claim.player + 1) + ' 抢金';
    return 'ai-opening-win';
  }

  _claimStep() {
    const candidates = this._seatOrder(
      this.game.availableClaims().filter(item => !this.passed.has(item.player)),
      this.game.lastDiscard.player
    );
    if (!candidates.length) {
      this.game.passClaims();
      this.passed.clear();
      this.pendingPrompt = null;
      return 'claims-passed';
    }
    const claim = candidates[0];
    if (claim.player === this.humanSeat) {
      this.pendingPrompt = 'claim';
      this.message = claim.kong ? '可以碰或杠，或选择过' : '可以碰牌，或选择过';
      return 'human-input';
    }
    const tile = this.game.lastDiscard.tile;
    const count = this.game.players[claim.player].hand.filter(t => t === tile).length;
    const callKong = claim.kong && count >= 3;
    const callPong = claim.pong && (tile >= 28 || this.rng() < .42);
    if (callKong && this.game.kongFromDiscard(claim.player)) {
      this.passed.clear();
      this.pendingPrompt = null;
      this.message = 'AI ' + (claim.player + 1) + ' 明杠';
      return 'ai-kong';
    }
    if (callPong && this.game.pong(claim.player)) {
      this.passed.clear();
      this.pendingPrompt = null;
      this.message = 'AI ' + (claim.player + 1) + ' 碰牌';
      return 'ai-pong';
    }
    this.passed.add(claim.player);
    return 'ai-pass-claim';
  }

  _robKongStep() {
    const candidates = this._seatOrder(
      this.game.availableRobKong().filter(item => !this.passed.has(item.player)),
      this.game.pendingKong.player
    );
    if (!candidates.length) {
      this.game.completeAddedKong();
      this.pendingPrompt = null;
      this.passed.clear();
      this.message = '补杠完成';
      return 'kong-complete';
    }
    const claim = candidates[0];
    if (claim.player === this.humanSeat) {
      this.pendingPrompt = 'rob-kong';
      this.message = '可以抢杠胡，或选择过';
      return 'human-input';
    }
    this.game.robKong(claim.player);
    this._settle();
    this.message = 'AI ' + (claim.player + 1) + ' 抢杠胡';
    return 'ai-rob-kong';
  }

  _aiTurnStep() {
    const seat = this.game.turn;
    const player = this.game.players[seat];
    if (this.game.phase === 'draw') {
      const tile = this.game.draw(seat);
      if (tile === false) { this.message = '流局：牌墙已空'; return 'draw-end'; }
      const win = this._winFor(seat, 'self-draw', tile);
      if (win.win) { this._finishWin(seat, win); return 'ai-win'; }
      this.message = 'AI ' + (seat + 1) + ' 摸牌';
      return 'ai-draw';
    }

    if (this.game.phase !== 'discard') return 'idle';
    const winningTile = this.game.lastDraw?.player === seat ? this.game.lastDraw.tile : null;
    const win = this._winFor(seat, 'self-draw', winningTile);
    if (win.win) { this._finishWin(seat, win); return 'ai-win'; }

    const counts = tileCounts(player.hand);
    for (const [tile, count] of counts) {
      if (count === 4 && !isWildTile(tile, this.game.goldFaces) &&
          this.game.concealedKong(seat, tile)) {
        this.message = 'AI ' + (seat + 1) + ' 暗杠';
        return 'ai-concealed-kong';
      }
    }
    if (this.mode === 'half') {
      for (const meld of player.melds) {
        if (meld.type === 'pong' && counts.has(meld.tile) &&
            !isWildTile(meld.tile, this.game.goldFaces) && this.rng() < .22) {
          if (this.game.addedKong(seat, meld.tile)) {
            this.message = 'AI ' + (seat + 1) + ' 申请补杠';
            return 'ai-added-kong';
          }
        }
      }
    }

    let tile = chooseAIDiscard(player.hand, this.game.goldFaces, this.rng);
    const tourTiles = player.hand.filter(t => this.game.canDiscardWildForTour(seat, t));
    if (tourTiles.length && this.rng() < (player.tourLevel ? .72 : .2)) tile = tourTiles[0];
    if (tile == null) return 'idle';
    const hasNatural = player.hand.some(t => !isWildTile(t, this.game.goldFaces));
    const old = this.game.allowDiscardWild;
    if (!hasNatural) this.game.allowDiscardWild = true;
    const ok = this.game.discard(seat, tile);
    this.game.allowDiscardWild = old;
    if (ok) {
      this.message = 'AI ' + (seat + 1) + ' 打出 ' + tileName(tile);
      this.passed.clear();
      return 'ai-discard';
    }
    return 'idle';
  }

  stepAI() {
    if (!this.game || this.game.phase === 'finished') return 'finished';
    if (this.pendingPrompt) return 'human-input';
    if (this.game.phase === 'opening-claim') return this._openingStep();
    if (this.game.phase === 'claim') return this._claimStep();
    if (this.game.phase === 'rob-kong') return this._robKongStep();
    if (this.game.phase === 'draw' || this.game.phase === 'discard') {
      if (this.game.turn === this.humanSeat) return 'human-input';
      return this._aiTurnStep();
    }
    return 'idle';
  }

  humanDraw() {
    if (!this.game || this.game.phase !== 'draw' || this.game.turn !== this.humanSeat) return false;
    const tile = this.game.draw(this.humanSeat);
    if (tile === false) { this.message = '流局：牌墙已空'; return false; }
    this.pendingPrompt = null;
    this.message = '摸到 ' + tileName(tile);
    return tile;
  }

  humanDiscard(tile) {
    if (!this.game || this.game.phase !== 'discard' || this.game.turn !== this.humanSeat) return false;
    const ok = this.game.discard(this.humanSeat, tile);
    if (ok) {
      this.pendingPrompt = null;
      this.passed.clear();
      this.message = '你打出 ' + tileName(tile);
    }
    return ok;
  }

  humanSelfDraw() {
    if (!this.game || this.game.phase !== 'discard' || this.game.turn !== this.humanSeat) return false;
    const win = this._winFor(this.humanSeat, 'self-draw',
      this.game.lastDraw?.player === this.humanSeat ? this.game.lastDraw.tile : null);
    if (!win.win) return false;
    this._finishWin(this.humanSeat, win);
    return win;
  }

  humanOpeningWin() {
    if (!this.game || this.game.phase !== 'opening-claim' || this.pendingPrompt !== 'opening-claim') return false;
    const win = this.game.resolveOpeningClaim(this.humanSeat);
    if (!win) return false;
    this._settle();
    this.pendingPrompt = null;
    this.message = win.kind === 'heavenly' ? '天胡！' : '抢金成功！';
    return win;
  }

  humanPong() {
    if (!this.game || this.pendingPrompt !== 'claim') return false;
    const ok = this.game.pong(this.humanSeat);
    if (ok) { this.pendingPrompt = null; this.passed.clear(); this.message = '你碰牌'; }
    return ok;
  }

  humanKongFromDiscard() {
    if (!this.game || this.pendingPrompt !== 'claim') return false;
    const ok = this.game.kongFromDiscard(this.humanSeat);
    if (ok) { this.pendingPrompt = null; this.passed.clear(); this.message = '你明杠'; }
    return ok;
  }

  humanRobKong() {
    if (!this.game || this.pendingPrompt !== 'rob-kong') return false;
    const ok = this.game.robKong(this.humanSeat);
    if (ok) { this._settle(); this.pendingPrompt = null; this.message = '抢杠胡成功！'; }
    return ok;
  }

  humanConcealedKong(tile) {
    if (!this.game || this.game.phase !== 'discard' || this.game.turn !== this.humanSeat) return false;
    const ok = this.game.concealedKong(this.humanSeat, tile);
    if (ok) { this.message = '你暗杠'; this.pendingPrompt = null; }
    return ok;
  }

  humanAddedKong(tile) {
    if (!this.game || this.mode !== 'half' || this.game.phase !== 'discard' ||
        this.game.turn !== this.humanSeat) return false;
    const ok = this.game.addedKong(this.humanSeat, tile);
    if (ok) { this.message = '你申请补杠'; this.pendingPrompt = null; }
    return ok;
  }

  humanPass() {
    if (!this.game || !this.pendingPrompt) return false;
    this.passed.add(this.humanSeat);
    this.pendingPrompt = null;
    this.message = '已过';
    return true;
  }

  humanKongOptions() {
    if (!this.game || this.game.phase !== 'discard' || this.game.turn !== this.humanSeat) return [];
    const player = this.game.players[this.humanSeat], counts = tileCounts(player.hand);
    const options = [];
    for (const [tile, count] of counts) {
      if (count === 4 && !isWildTile(tile, this.game.goldFaces)) options.push({ type: 'concealed', tile });
      if (this.mode === 'half' && count >= 1 && player.melds.some(m => m.type === 'pong' && m.tile === tile) &&
          !isWildTile(tile, this.game.goldFaces)) options.push({ type: 'added', tile });
    }
    return options;
  }

  humanClaimOptions() {
    if (!this.game || this.game.phase !== 'claim') return null;
    return this.game.availableClaims().find(item => item.player === this.humanSeat) || null;
  }

  humanRobKongOption() {
    if (!this.game || this.game.phase !== 'rob-kong') return null;
    return this.game.availableRobKong().find(item => item.player === this.humanSeat) || null;
  }

  humanWinOption() {
    if (!this.game || this.game.phase !== 'discard' || this.game.turn !== this.humanSeat) return null;
    const tile = this.game.lastDraw?.player === this.humanSeat ? this.game.lastDraw.tile : null;
    const win = this._winFor(this.humanSeat, 'self-draw', tile);
    return win.win ? win : null;
  }

  nextRound() {
    if (!this.game || this.game.phase !== 'finished') return false;
    this.totalScores = this.game.players.map(player => player.score);
    const dealer = this.game.advanceDealer({
      winner: this.game.winner,
      draw: this.game.winner == null
    });
    this.start({ dealer });
    return true;
  }

  snapshot() {
    if (!this.game) return { phase: 'idle', mode: this.mode, totalScores: this.totalScores.slice() };
    this.totalScores = this.game.players.map(player => player.score);
    return {
      ...this.game.snapshot(),
      round: this.round,
      humanSeat: this.humanSeat,
      totalScores: this.totalScores.slice(),
      pendingPrompt: this.pendingPrompt,
      message: this.message,
      humanClaim: this.humanClaimOptions(),
      humanRobKong: this.humanRobKongOption(),
      humanWin: this.humanWinOption(),
      humanKongs: this.humanKongOptions()
    };
  }
}
