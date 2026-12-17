// Longyan Mahjong rules core. Kept independent from the 3D renderer so the same
// adjudication can be used by the web table and the native iOS bridge.
export const MODE_RULES = Object.freeze({
  half: Object.freeze({
    key: 'half', label: '半自摸', goldIndicators: 1,
    canPong: true, canOpenKong: true, canConcealedKong: true,
    canAddedKong: true, canRobKong: true, threeGold: true,
    goldDrawRange: null
  }),
  full: Object.freeze({
    key: 'full', label: '全自摸', goldIndicators: 2,
    canPong: false, canOpenKong: false, canConcealedKong: true,
    canAddedKong: false, canRobKong: false, threeGold: false,
    goldDrawRange: [4, 6]
  })
});

export const TILE_NAMES = Object.freeze([
  '', ...Array.from({ length: 9 }, (_, i) => (i + 1) + '万'),
  ...Array.from({ length: 9 }, (_, i) => (i + 1) + '筒'),
  ...Array.from({ length: 9 }, (_, i) => (i + 1) + '条'),
  '东风', '南风', '西风', '北风', '红中', '发财', '白板',
  '梅', '兰', '竹', '菊', '春', '夏', '秋', '冬'
]);

export const ORPHANS = Object.freeze([1, 9, 10, 18, 19, 27, 28, 29, 30, 31, 32, 33, 34]);

export function normalizeMode(mode = 'half') {
  if (mode === 'full' || mode === 'full-auto' || mode === '全自摸') return 'full';
  if (mode === 'half' || mode === 'half-auto' || mode === '半自摸') return 'half';
  throw new RangeError('未知龙岩麻将模式：' + mode);
}

export function tileInfo(tile) {
  if (!Number.isInteger(tile) || tile < 1 || tile > 42) return null;
  if (tile <= 27) {
    const suit = Math.floor((tile - 1) / 9);
    return { tile, kind: 'suited', suit, rank: (tile - 1) % 9 + 1, name: TILE_NAMES[tile] };
  }
  if (tile <= 34) return { tile, kind: 'honor', name: TILE_NAMES[tile] };
  return { tile, kind: 'flower', name: TILE_NAMES[tile] };
}

export const isFlower = tile => Number.isInteger(tile) && tile >= 35 && tile <= 42;
export const isSuited = tile => Number.isInteger(tile) && tile >= 1 && tile <= 27;
export const tileName = tile => TILE_NAMES[tile] || '未知牌';

export function createDeck() {
  const deck = [];
  for (let tile = 1; tile <= 34; tile++) {
    for (let copy = 0; copy < 4; copy++) deck.push(tile);
  }
  for (let tile = 35; tile <= 42; tile++) deck.push(tile);
  return deck;
}

export function shuffle(input, rng = Math.random) {
  const deck = input.slice();
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function asSet(goldFaces) {
  return goldFaces instanceof Set ? goldFaces : new Set(goldFaces || []);
}

export function isWildTile(tile, goldFaces = []) {
  return tile === 34 || asSet(goldFaces).has(tile);
}

// 真金/假金：只有翻出的金牌本身（正金，含翻出白板的情形）才算金。
// 白板是假金，仅顶替真金的牌面参与牌型，不计入金数（三金倒/金倒只看真金）。
export function countGold(hand, goldFaces = [], mode = 'half') {
  normalizeMode(mode);
  const gold = asSet(goldFaces);
  return hand.reduce((sum, tile) => sum + (gold.has(tile) ? 1 : 0), 0);
}

function handCounts(hand, goldFaces) {
  const gold = asSet(goldFaces);
  const counts = Array(34).fill(0);
  let jokers = 0;
  // A white dragon stands in for the revealed gold's printed face (gold 7-bamboo
  // makes every white dragon a natural 7-bamboo), not a free joker. Only when the
  // flip itself is a white dragon (正金) does it act as the wild itself.
  const whiteFace = gold.size === 1 && !gold.has(34) ? [...gold][0] : null;
  for (const tile of hand) {
    if (!Number.isInteger(tile) || tile < 1 || tile > 34) return null;
    if (tile === 34 && whiteFace) counts[whiteFace - 1]++;
    else if (tile === 34 || gold.has(tile)) jokers++;
    else counts[tile - 1]++;
  }
  return { counts, jokers };
}

function canMelds(source, jokerCount) {
  const memo = new Map();
  function visit(counts, jokers) {
    if (jokers < 0) return false;
    const first = counts.findIndex(n => n > 0);
    if (first < 0) return jokers % 3 === 0;
    const key = counts.join(',') + '|' + jokers;
    if (memo.has(key)) return memo.get(key);

    const maxTake = Math.min(3, counts[first]);
    for (let take = 1; take <= maxTake; take++) {
      const need = 3 - take;
      if (need > jokers) continue;
      counts[first] -= take;
      const ok = visit(counts, jokers - need);
      counts[first] += take;
      if (ok) { memo.set(key, true); return true; }
    }

    if (first < 27) {
      const suitStart = Math.floor(first / 9) * 9;
      const suitEnd = suitStart + 8;
      const minStart = Math.max(suitStart, first - 2);
      for (let start = minStart; start <= first && start + 2 <= suitEnd; start++) {
        const used = [];
        let need = 0;
        for (let index = start; index <= start + 2; index++) {
          if (counts[index] > 0) {
            counts[index]--;
            used.push(index);
          } else need++;
        }
        if (need <= jokers && visit(counts, jokers - need)) {
          for (const index of used) counts[index]++;
          memo.set(key, true);
          return true;
        }
        for (const index of used) counts[index]++;
      }
    }
    memo.set(key, false);
    return false;
  }
  return visit(source.slice(), jokerCount);
}

function canStandard(counts, jokers) {
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] >= 2) {
      counts[i] -= 2;
      const ok = canMelds(counts, jokers);
      counts[i] += 2;
      if (ok) return true;
    }
    if (counts[i] >= 1 && jokers >= 1) {
      counts[i]--;
      const ok = canMelds(counts, jokers - 1);
      counts[i]++;
      if (ok) return true;
    }
  }
  return jokers >= 2 && canMelds(counts, jokers - 2);
}

function canSevenPairs(counts, jokers) {
  let pairs = 0, singles = 0;
  for (const n of counts) {
    pairs += Math.floor(n / 2);
    singles += n % 2;
  }
  if (singles > jokers) return false;
  const remaining = jokers - singles;
  return remaining % 2 === 0 && pairs + singles + remaining / 2 === 7;
}

function canThirteenOrphans(counts, jokers) {
  const required = new Set(ORPHANS);
  let missing = 0, duplicates = 0;
  for (let tile = 1; tile <= 34; tile++) {
    const n = counts[tile - 1];
    if (!required.has(tile) && n > 0) return false;
    if (required.has(tile)) {
      if (n === 0) missing++;
      else duplicates += n - 1;
    }
  }
  if (duplicates > 1) return false;
  return jokers === missing + (duplicates === 0 ? 1 : 0);
}

function isSevenPairsTourReady(split) {
  if (!split || split.jokers !== 1) return false;
  let pairs = 0, singles = 0;
  for (const n of split.counts) {
    pairs += Math.floor(n / 2);
    singles += n % 2;
  }
  return pairs === 6 && singles === 0;
}

function isTourReadyHand(hand, goldFaces, meldCount = 0) {
  if (hand.length !== 13 - 3 * meldCount) return false;
  const split = handCounts(hand, goldFaces);
  if (!split || split.jokers !== 1) return false;
  if (canMelds(split.counts, 0)) return true;
  return meldCount === 0 && isSevenPairsTourReady(split);
}

function isSingleTour(hand, winningTile, goldFaces, meldCount = 0) {
  if (winningTile == null) return false;
  const rest = hand.slice();
  const index = rest.indexOf(winningTile);
  if (index < 0) return false;
  rest.splice(index, 1);
  if (rest.length !== 13 - 3 * meldCount) return false;
  const split = handCounts(rest, goldFaces);
  if (!split || split.jokers !== 1) return false;
  return canMelds(split.counts, 0);
}

export function analyzeWin(hand, options = {}) {
  const mode = normalizeMode(options.mode || 'half');
  const meldCount = Math.max(0, Math.min(4, Number.isInteger(options.meldCount) ? options.meldCount : 0));
  const goldFaces = options.goldFaces || [];
  const goldCount = countGold(hand, goldFaces, mode);
  const rules = MODE_RULES[mode];

  // 抢金 must complete a real hand shape. Per Longyan rules a player holding
  // two golds cannot claim the exposed gold as the third for 三金倒, so the
  // instant gold wins never apply to a gold-claim evaluation.
  if (options.winMethod !== 'gold-claim') {
    if (rules.threeGold && goldCount >= 3) {
      return { win: true, kind: 'three-gold', goldCount, tourLevel: 0 };
    }
    if (rules.goldDrawRange && goldCount >= rules.goldDrawRange[0] && goldCount <= rules.goldDrawRange[1]) {
      return { win: true, kind: 'gold-draw', goldCount, tourLevel: 0 };
    }
  }
  const expectedLength = 14 - 3 * meldCount;
  if (hand.length !== expectedLength) return { win: false, reason: '和牌手牌张数与副露数量不符', goldCount, expectedLength };

  const split = handCounts(hand, goldFaces);
  if (!split) return { win: false, reason: '手牌包含花牌或无效牌', goldCount };
  let pattern = '';
  if (meldCount === 0 && canThirteenOrphans(split.counts, split.jokers)) pattern = 'thirteen-orphans';
  else if (meldCount === 0 && canSevenPairs(split.counts, split.jokers)) pattern = 'seven-pairs';
  else if (canStandard(split.counts, split.jokers)) pattern = 'standard';
  if (!pattern) return { win: false, reason: '未满足龙岩麻将和牌牌型', goldCount };

  let tourLevel = Number.isInteger(options.tourLevel) ? Math.max(0, Math.min(3, options.tourLevel)) : 0;
  if (pattern === 'thirteen-orphans') tourLevel = 2;
  else if (pattern === 'standard' && options.winMethod === 'self-draw' &&
           isSingleTour(hand, options.winningTile, goldFaces, meldCount)) tourLevel = Math.max(1, tourLevel);

  const result = { win: true, kind: pattern, pattern, goldCount, tourLevel };
  if (options.winMethod === 'gold-claim') return { ...result, kind: 'rob-gold' };
  if (options.winMethod === 'rob-kong') return { ...result, kind: 'rob-kong' };
  if (options.winMethod === 'initial') return { ...result, kind: 'heavenly' };
  if (tourLevel === 1 && pattern === 'standard') return { ...result, kind: 'single-tour' };
  return result;
}

export function scoreMultiplier(result, scoring = {}) {
  if (!result || !result.win) return 0;
  const kind = result.kind === 'heavenly' ? (result.pattern || 'standard') : result.kind;
  const level = Math.max(0, Math.min(3, result.tourLevel || 0));
  if (kind === 'rob-gold') return 4;
  if (kind === 'three-gold') return 3;
  if (kind === 'gold-draw') {
    const table = scoring.goldDrawMultipliers || {};
    return table[result.goldCount] ?? null;
  }
  if (kind === 'rob-kong') return scoring.robKongMultiplier ?? scoring.selfDrawMultiplier ?? 2;
  if (kind === 'thirteen-orphans') return 10;
  if (kind === 'seven-pairs') return [3, 6, 12, 24][level];
  if (kind === 'single-tour' || kind === 'standard') return [2, 5, 10, 20][level];
  return scoring.selfDrawMultiplier ?? 2;
}

export function settleWin({ winner, dealer, win, playerCount = 4, base = 1, dealerMultiplier = 2, scoring = {} }) {
  if (!Number.isInteger(winner) || winner < 0 || winner >= playerCount) throw new RangeError('winner 座位无效');
  if (!Number.isInteger(dealer) || dealer < 0 || dealer >= playerCount) throw new RangeError('dealer 座位无效');
  const multiplier = scoreMultiplier(win, scoring);
  if (!Number.isFinite(multiplier)) throw new Error('该和牌类型尚未配置番数，不能自动结算');
  const deltas = Array(playerCount).fill(0);
  for (let payer = 0; payer < playerCount; payer++) {
    if (payer === winner) continue;
    const dealerFactor = winner === dealer || payer === dealer ? dealerMultiplier : 1;
    const amount = base * multiplier * dealerFactor;
    deltas[payer] -= amount;
    deltas[winner] += amount;
  }
  return { multiplier, deltas, winnerGain: deltas[winner] };
}

// The supplied rule gives the unit values but not the payer layout for every
// kong/flower variant. Callers pass the actual payers and configured point value.
export function settleKong({ declarer, payers, pointsPerPayer, playerCount = 4, dealer, dealerMultiplier = 2 }) {
  if (!Number.isFinite(pointsPerPayer) || pointsPerPayer < 0) throw new RangeError('杠分必须是非负数字');
  const deltas = Array(playerCount).fill(0);
  for (const payer of new Set(payers || [])) {
    if (payer === declarer || payer < 0 || payer >= playerCount) continue;
    const factor = declarer === dealer || payer === dealer ? dealerMultiplier : 1;
    const amount = pointsPerPayer * factor;
    deltas[payer] -= amount;
    deltas[declarer] += amount;
  }
  return { deltas, declarerGain: deltas[declarer] };
}

export function followPayment(tile, round = 0) {
  if (round !== 0 && round !== 1) return 0;
  const base = isSuited(tile) ? 2 : 1;
  return base * (round === 1 ? 2 : 1);
}

export function flowerTierForCount(count) {
  if (count < 4) return { kind: 'none', count };
  if (count === 4) return { kind: 'flower-kong', count: 4 };
  // The brief specifies that 5–8 flowers map to tour/self-draw tiers, but not
  // the exact mapping or settlement values. Keep it explicit instead of guessing.
  return { kind: 'unmapped-flower-tier', count, requiresConfiguration: true };
}

function removeCopies(hand, tile, amount) {
  for (let i = 0; i < amount; i++) {
    const index = hand.indexOf(tile);
    if (index < 0) return false;
    hand.splice(index, 1);
  }
  return true;
}

export class LongyanGame {
  constructor(options = {}) {
    this.mode = normalizeMode(options.mode || 'half');
    this.rng = options.rng || Math.random;
    this.allowDiscardWild = !!options.allowDiscardWild;
    this.baseScore = options.baseScore ?? 1;
    this.dealerMultiplier = options.dealerMultiplier ?? 2;
    this.scoring = options.scoring || {};
    this.reset();
  }

  reset() {
    this.players = Array.from({ length: 4 }, (_, seat) => ({
      seat, hand: [], flowers: [], melds: [], discards: [], score: 0, tourLevel: 0
    }));
    this.wall = [];
    this.goldIndicators = [];
    this.goldFaces = [];
    this.dealer = 0;
    this.turn = 0;
    this.phase = 'idle';
    this.lastDraw = null;
    this.lastDiscard = null;
    this.pendingKong = null;
    this.openingClaims = [];
    this.followEvents = [];
    this.events = [];
    this.winner = null;
    this.winResult = null;
    this.winSettlement = null;
  }

  start({ dealer = 0 } = {}) {
    if (!Number.isInteger(dealer) || dealer < 0 || dealer > 3) throw new RangeError('庄家座位必须为0–3');
    this.reset();
    this.dealer = dealer;
    this.turn = dealer;
    this.wall = shuffle(createDeck(), this.rng);

    // Deal 13 to every seat, then the dealer's fourteenth tile.
    for (let n = 0; n < 13; n++) {
      for (let offset = 0; offset < 4; offset++) {
        this.players[(dealer + offset) % 4].hand.push(this.wall.shift());
      }
    }
    this.players[dealer].hand.push(this.wall.shift());

    for (let seat = 0; seat < 4; seat++) this.replaceInitialFlowers(this.players[seat]);
    this.revealGoldIndicators();
    this.openingClaims = this.findOpeningClaims();
    this.phase = this.openingClaims.length ? 'opening-claim' : 'discard';
    this.events.push({ type: 'start', dealer, mode: this.mode, goldFaces: this.goldFaces.slice() });
    return this.snapshot();
  }

  replaceInitialFlowers(player) {
    const pending = player.hand.filter(isFlower);
    player.hand = player.hand.filter(tile => !isFlower(tile));
    while (pending.length) {
      const flower = pending.shift();
      player.flowers.push(flower);
      this.events.push({ type: 'flower', player: player.seat, tile: flower, count: player.flowers.length, source: 'initial' });
      const replacement = this.wall.pop();
      if (replacement == null) break;
      if (isFlower(replacement)) pending.push(replacement);
      else player.hand.push(replacement);
    }
    player.flowerKongs = Math.floor(player.flowers.length / 4);
  }

  revealGoldIndicators() {
    const required = MODE_RULES[this.mode].goldIndicators;
    let attempts = 0;
    while (this.goldIndicators.length < required && this.wall.length && attempts++ < 144) {
      const tile = this.wall.pop();
      if (isFlower(tile)) {
        const dealer = this.players[this.dealer];
        dealer.flowers.push(tile);
        dealer.flowerKongs = Math.floor(dealer.flowers.length / 4);
        this.events.push({ type: 'flower', player: this.dealer, tile, count: dealer.flowers.length, source: 'gold-indicator' });
        continue;
      }
      if (this.mode === 'full' && this.goldIndicators.includes(tile)) {
        this.wall.unshift(tile);
        continue;
      }
      this.goldIndicators.push(tile);
    }
    this.goldFaces = this.goldIndicators.slice();
  }

  findOpeningClaims() {
    const dealer = this.players[this.dealer];
    const heavenly = analyzeWin(dealer.hand, {
      mode: this.mode, goldFaces: this.goldFaces, winMethod: 'initial'
    });
    if (heavenly.win) return [{ player: this.dealer, kind: 'heavenly', win: heavenly }];

    if (this.mode !== 'half' || !this.goldIndicators.length) return [];
    const indicator = this.goldIndicators[0];
    const claims = [];
    for (let offset = 1; offset < 4; offset++) {
      const seat = (this.dealer + offset) % 4;
      const hand = this.players[seat].hand;
      if (hand.length !== 13) continue;
      const win = analyzeWin([...hand, indicator], {
        mode: this.mode, goldFaces: this.goldFaces,
        winningTile: indicator, winMethod: 'gold-claim'
      });
      if (win.win) claims.push({ player: seat, kind: 'rob-gold', win });
    }
    if (claims.length) return claims;

    // The dealer already has 14 tiles. A dealer抢金 candidate is evaluated as
    // exchanging one legal discard for the exposed gold; the exact local table
    // convention can be changed here without touching the hand solver.
    for (const tile of dealer.hand) {
      if (!this.allowDiscardWild && isWildTile(tile, this.goldFaces)) continue;
      const hand = dealer.hand.slice();
      if (!removeCopies(hand, tile, 1)) continue;
      hand.push(indicator);
      const win = analyzeWin(hand, {
        mode: this.mode, goldFaces: this.goldFaces,
        winningTile: indicator, winMethod: 'gold-claim'
      });
      if (win.win) return [{ player: this.dealer, kind: 'rob-gold', win, discardTile: tile }];
    }
    return [];
  }

  resolveOpeningClaim(player = this.openingClaims[0]?.player) {
    const claim = this.openingClaims.find(item => item.player === player);
    if (this.phase !== 'opening-claim' || !claim) return false;
    const winner = this.players[player];
    if (claim.kind === 'rob-gold') {
      if (claim.discardTile != null) {
        // The dealer trades one hand tile for the exposed gold. Keep the traded
        // tile on the table so all 144 physical tiles stay accounted for.
        if (!removeCopies(winner.hand, claim.discardTile, 1)) return false;
        winner.discards.push(claim.discardTile);
      }
      const indicator = this.goldIndicators.shift();
      if (indicator == null) return false;
      winner.hand.push(indicator);
    }
    this.winner = player;
    this.winResult = claim.kind === 'heavenly'
      ? { ...claim.win, kind: 'heavenly', pattern: claim.win.pattern || claim.win.kind }
      : claim.win;
    this.phase = 'finished';
    this.events.push({ type: 'opening-win', player, kind: claim.kind });
    return this.winResult;
  }

  nextSeat(seat) { return (seat + 1) % 4; }

  isWild(tile) { return isWildTile(tile, this.goldFaces); }

  canChow() { return false; }
  canRon() { return false; }

  availableClaims() {
    if (this.mode !== 'half' || this.phase !== 'claim' || !this.lastDiscard || this.isWild(this.lastDiscard.tile)) return [];
    const { player: discarder, tile } = this.lastDiscard;
    const claims = [];
    for (let seat = 0; seat < 4; seat++) {
      if (seat === discarder) continue;
      const count = this.players[seat].hand.filter(t => t === tile).length;
      if (count >= 2 && !this.isWild(tile)) claims.push({ player: seat, pong: true, kong: count >= 3 });
    }
    return claims;
  }

  draw(player = this.turn) {
    if (this.phase !== 'draw' || player !== this.turn) return false;
    return this.drawWithReplacement(player, 'head');
  }

  drawWithReplacement(player, source = 'tail') {
    const seat = this.players[player];
    let tile = source === 'head' ? this.wall.shift() : this.wall.pop();
    if (tile == null) {
      this.phase = 'finished';
      this.events.push({ type: 'wall-exhausted' });
      return false;
    }
    while (isFlower(tile)) {
      seat.flowers.push(tile);
      seat.flowerKongs = Math.floor(seat.flowers.length / 4);
      this.events.push({ type: 'flower', player, tile, count: seat.flowers.length });
      tile = this.wall.pop();
      if (tile == null) {
        this.phase = 'finished';
        this.events.push({ type: 'wall-exhausted' });
        return false;
      }
    }
    seat.hand.push(tile);
    this.lastDraw = { player, tile, source };
    this.phase = 'discard';
    this.events.push({ type: 'draw', player, tile, source });
    return tile;
  }

  canDiscardWildForTour(player, tile) {
    const state = this.players[player];
    // 游金只认真金：假金白板顶替牌面，打出它不算游金。
    if (!state || !this.goldFaces.includes(tile) || !state.hand.includes(tile)) return false;
    const rest = state.hand.slice();
    if (!removeCopies(rest, tile, 1)) return false;
    return isTourReadyHand(rest, this.goldFaces, state.melds.length);
  }

  discard(player, tile) {
    if (this.phase !== 'discard' || player !== this.turn) return false;
    const state = this.players[player], hand = state.hand;
    if (!hand.includes(tile)) return false;
    const rest = hand.slice();
    if (!removeCopies(rest, tile, 1)) return false;
    const tourReady = this.goldFaces.includes(tile) && isTourReadyHand(rest, this.goldFaces, state.melds.length);
    const forcedWildDiscard = hand.every(t => this.isWild(t));
    // 假金白板没有出牌限制；真金仍只能游金时打出（含双游/三游）。
    const freeWhite = tile === 34 && !this.goldFaces.includes(34);
    if (!this.allowDiscardWild && this.isWild(tile) && !tourReady && !forcedWildDiscard && !freeWhite) return false;
    const nextTourLevel = tourReady ? Math.min(3, (state.tourLevel || 0) + 1) : 0;
    const round = state.discards.length;
    if (!removeCopies(hand, tile, 1)) return false;
    state.tourLevel = nextTourLevel;
    this.players[player].discards.push(tile);
    this.lastDiscard = { player, tile, round };
    this.lastDraw = null;
    this.recordFollow(player, tile, round);
    this.events.push({ type: 'discard', player, tile, round });
    if (this.mode === 'full') {
      this.turn = this.nextSeat(player);
      this.phase = 'draw';
    } else this.phase = 'claim';
    return true;
  }

  recordFollow(player, tile, round) {
    if (round > 1 || !this.players[this.dealer].discards[round] && this.dealer === player) return;
    if (!this.players.every(p => p.discards.length > round)) return;
    const dealerTile = this.players[this.dealer].discards[round];
    if (dealerTile == null) return;
    const followers = this.players.filter(p => p.seat !== this.dealer && p.discards[round] === dealerTile);
    if (followers.length !== 3) return;
    const points = followPayment(dealerTile, round);
    this.players[this.dealer].score -= points * 3;
    for (const follower of followers) follower.score += points;
    const event = { round, tile: dealerTile, pointsPerFollower: points, dealer: this.dealer, followers: followers.map(p => p.seat) };
    this.followEvents.push(event);
    this.events.push({ type: 'follow-payment', ...event });
  }

  passClaims() {
    if (this.phase !== 'claim' || !this.lastDiscard) return false;
    this.turn = this.nextSeat(this.lastDiscard.player);
    this.lastDiscard = null;
    this.phase = 'draw';
    return true;
  }

  pong(player) {
    if (this.phase !== 'claim' || !this.lastDiscard) return false;
    if (!this.availableClaims().some(c => c.player === player && c.pong)) return false;
    const { tile, player: from } = this.lastDiscard;
    if (!removeCopies(this.players[player].hand, tile, 2)) return false;
    const pile = this.players[from].discards;
    if (pile[pile.length - 1] === tile) pile.pop();
    this.players[player].melds.push({ type: 'pong', tile, from, concealed: false });
    this.players[player].tourLevel = 0;
    this.lastDiscard = null;
    this.lastDraw = null;
    this.turn = player;
    this.phase = 'discard';
    this.events.push({ type: 'pong', player, tile, from });
    return true;
  }

  kongFromDiscard(player) {
    if (this.mode !== 'half' || this.phase !== 'claim' || !this.lastDiscard) return false;
    if (!this.availableClaims().some(c => c.player === player && c.kong)) return false;
    const { tile, player: from } = this.lastDiscard;
    if (!removeCopies(this.players[player].hand, tile, 3)) return false;
    const pile = this.players[from].discards;
    if (pile[pile.length - 1] === tile) pile.pop();
    this.players[player].melds.push({ type: 'kong', tile, from, concealed: false, added: false });
    this.players[player].tourLevel = 0;
    this.lastDiscard = null;
    this.turn = player;
    this.phase = 'draw';
    this.events.push({ type: 'open-kong', player, tile, from });
    this.drawWithReplacement(player, 'tail');
    return true;
  }

  concealedKong(player, tile) {
    if (!MODE_RULES[this.mode].canConcealedKong || this.phase !== 'discard' || player !== this.turn) return false;
    if (this.players[player].hand.filter(t => t === tile).length < 4) return false;
    if (!removeCopies(this.players[player].hand, tile, 4)) return false;
    this.players[player].melds.push({ type: 'kong', tile, from: player, concealed: true, added: false });
    this.players[player].tourLevel = 0;
    this.phase = 'draw';
    this.events.push({ type: 'concealed-kong', player, tile });
    this.drawWithReplacement(player, 'tail');
    return true;
  }

  addedKong(player, tile) {
    if (!MODE_RULES[this.mode].canAddedKong || this.phase !== 'discard' || player !== this.turn) return false;
    const meldIndex = this.players[player].melds.findIndex(m => m.type === 'pong' && m.tile === tile);
    if (meldIndex < 0 || !removeCopies(this.players[player].hand, tile, 1)) return false;
    this.pendingKong = { player, tile, meldIndex };
    this.phase = 'rob-kong';
    this.events.push({ type: 'added-kong-pending', player, tile });
    if (!this.availableRobKong().length) return this.completeAddedKong();
    return true;
  }

  availableRobKong() {
    if (this.mode !== 'half' || this.phase !== 'rob-kong' || !this.pendingKong) return [];
    const { player: declarer, tile } = this.pendingKong;
    const eligible = [];
    for (let seat = 0; seat < 4; seat++) {
      if (seat === declarer) continue;
      const win = analyzeWin([...this.players[seat].hand, tile], {
        mode: this.mode, goldFaces: this.goldFaces, meldCount: this.players[seat].melds.length,
        winningTile: tile, winMethod: 'rob-kong'
      });
      if (win.win) eligible.push({ player: seat, win });
    }
    return eligible;
  }

  robKong(player) {
    if (!this.availableRobKong().some(c => c.player === player)) return false;
    const { tile, player: declarer } = this.pendingKong;
    const win = this.availableRobKong().find(c => c.player === player).win;
    this.players[player].hand.push(tile);
    this.winner = player;
    this.winResult = win;
    this.phase = 'finished';
    this.events.push({ type: 'rob-kong', player, declarer, tile });
    this.pendingKong = null;
    return true;
  }

  completeAddedKong() {
    if (!this.pendingKong) return false;
    const { player, tile, meldIndex } = this.pendingKong;
    const meld = this.players[player].melds[meldIndex];
    if (!meld || meld.type !== 'pong') return false;
    meld.type = 'kong';
    this.players[player].tourLevel = 0;
    meld.added = true;
    meld.concealed = false;
    this.pendingKong = null;
    this.turn = player;
    this.phase = 'draw';
    this.events.push({ type: 'added-kong', player, tile });
    this.drawWithReplacement(player, 'tail');
    return true;
  }

  declareSelfDraw(player = this.turn, tourLevel = 0) {
    if (this.phase !== 'discard' || player !== this.turn) return false;
    const win = analyzeWin(this.players[player].hand, {
      mode: this.mode, goldFaces: this.goldFaces, meldCount: this.players[player].melds.length,
      winningTile: this.lastDraw?.player === player ? this.lastDraw.tile : null,
      winMethod: 'self-draw', tourLevel: Math.max(tourLevel, this.players[player].tourLevel || 0)
    });
    if (!win.win) return false;
    this.winner = player;
    this.winResult = win;
    this.phase = 'finished';
    this.events.push({ type: 'self-draw-win', player, win });
    return win;
  }

  settleCurrentWin() {
    if (this.winSettlement) return this.winSettlement;
    if (this.phase !== 'finished' || this.winner == null || !this.winResult) return false;
    const settlement = settleWin({
      winner: this.winner, dealer: this.dealer, win: this.winResult,
      playerCount: 4, base: this.baseScore,
      dealerMultiplier: this.dealerMultiplier, scoring: this.scoring
    });
    settlement.deltas.forEach((delta, seat) => { this.players[seat].score += delta; });
    this.winSettlement = settlement;
    return settlement;
  }

  advanceDealer({ winner = this.winner, draw = false } = {}) {
    if (draw || winner === this.dealer) return this.dealer;
    return this.nextSeat(this.dealer);
  }

  snapshot() {
    return {
      mode: this.mode, phase: this.phase, dealer: this.dealer, turn: this.turn,
      wallCount: this.wall.length, goldIndicators: this.goldIndicators.slice(),
      goldFaces: this.goldFaces.slice(),
      players: this.players.map(p => ({
        seat: p.seat, hand: p.hand.slice(), flowers: p.flowers.slice(),
        flowerKongs: p.flowerKongs || 0, melds: p.melds.map(m => ({ ...m })),
        discards: p.discards.slice(), score: p.score, tourLevel: p.tourLevel || 0
      })),
      lastDraw: this.lastDraw && { ...this.lastDraw },
      lastDiscard: this.lastDiscard && { ...this.lastDiscard },
      openingClaims: this.openingClaims.map(c => ({ ...c })),
      winner: this.winner, winResult: this.winResult && { ...this.winResult },
      winSettlement: this.winSettlement && { ...this.winSettlement },
      followEvents: this.followEvents.map(e => ({ ...e })),
      events: this.events.slice()
    };
  }
}
