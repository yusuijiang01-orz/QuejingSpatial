const {test}=require('node:test')
const assert=require('node:assert/strict')
const {LongyanMatch,chooseAIDiscard}=require('../src/longyan-match.js')
const {LongyanGame,analyzeWin}=require('../src/longyan-rules.js')

function physicalTileCount(game){
  return game.wall.length+game.goldIndicators.length+
    game.players.reduce((sum,p)=>sum+p.hand.length+p.flowers.length+p.discards.length+
      p.melds.reduce((n,m)=>n+(m.type==='pong'?3:4),0),0)+
    (game.pendingKong?1:0)
}

function seeded(seed=123456789){
  let state=seed>>>0
  return ()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
}

test('AI keeps real gold; fake white is valued as the gold face and kept when useful',()=>{
  const hand=[1,2,3,10,11,12,19,20,21,28,28,34,16,17]
  const tile=chooseAIDiscard(hand,[15],()=>0)
  assert.notEqual(tile,34)
  const withGold=[1,2,3,10,11,12,19,20,21,28,28,5,15,15]
  assert.notEqual(chooseAIDiscard(withGold,[15],()=>0),15)
})

test('win judge accounts for exposed pong/kong meld count',()=>{
  const hand=[1,2,3,10,11,12,19,20,21,7,7]
  assert.equal(analyzeWin(hand,{meldCount:1}).win,true)
  assert.equal(analyzeWin(hand).win,false)
})

test('pong moves the called discard from river into the meld',()=>{
  const game=new LongyanGame({mode:'half'})
  game.phase='claim'
  game.lastDiscard={player:0,tile:5,round:0}
  game.players[0].discards=[5]
  game.players[1].hand=[5,5,1,2,3,4,6,7,8,9,10,11,12]
  assert.equal(game.pong(1),true)
  assert.deepEqual(game.players[0].discards,[])
  assert.equal(game.players[1].melds[0].type,'pong')
  assert.equal(game.players[1].hand.length,11)
})

test('four-player AI loop advances turns, draws, discards and reaches a hand-wall end',()=>{
  const match=new LongyanMatch({mode:'half',humanSeat:0,rng:seeded(81)})
  match.start({dealer:1})
  assert.equal(physicalTileCount(match.game),144)
  let actions=0
  while(match.game.phase!=='finished'&&actions<5000){
    actions++
    assert.equal(physicalTileCount(match.game),144,'all physical tiles must remain accounted for')
    if(match.pendingPrompt){
      assert.equal(match.humanPass(),true)
      continue
    }
    const g=match.game
    if(g.turn===match.humanSeat&&g.phase==='draw'){
      match.humanDraw()
      continue
    }
    if(g.turn===match.humanSeat&&g.phase==='discard'){
      const win=match.humanWinOption()
      if(win){match.humanSelfDraw();continue}
      const player=g.players[match.humanSeat]
      let tile=chooseAIDiscard(player.hand,g.goldFaces,seeded(actions))
      if(tile==null)tile=player.hand[0]
      const old=g.allowDiscardWild
      if(!player.hand.some(t=>!g.isWild(t)))g.allowDiscardWild=true
      const ok=match.humanDiscard(tile)
      g.allowDiscardWild=old
      assert.equal(ok,true,'human discard must advance the state')
      continue
    }
    match.stepAI()
  }
  assert.ok(actions<5000,'the four-player loop should not stall')
  assert.equal(match.game.phase,'finished')
  assert.equal(match.totalScores.reduce((a,b)=>a+b,0),0)
})

test('next round preserves cumulative score and rotates dealer after a non-dealer win',()=>{
  const match=new LongyanMatch({rng:seeded(4)})
  match.start({dealer:2})
  match.game.phase='finished'
  match.game.winner=0
  match.totalScores=[12,-4,-4,-4]
  match.game.players.forEach((p,i)=>p.score=match.totalScores[i])
  assert.equal(match.nextRound(),true)
  assert.equal(match.game.dealer,3)
  assert.deepEqual(match.totalScores,[12,-4,-4,-4])
  assert.equal(match.game.players[0].score,12)
})

test('full-auto AI round uses two distinct golds and never opens claims',()=>{
  const match=new LongyanMatch({mode:'full',humanSeat:0,rng:seeded(29)})
  match.start({dealer:2})
  assert.equal(match.game.goldIndicators.length,2)
  assert.notEqual(match.game.goldIndicators[0],match.game.goldIndicators[1])
  let actions=0
  while(match.game.phase!=='finished'&&actions<5000){
    actions++
    assert.equal(physicalTileCount(match.game),144)
    assert.deepEqual(match.game.availableClaims(),[])
    if(match.pendingPrompt){assert.equal(match.humanPass(),true);continue}
    const g=match.game
    if(g.turn===match.humanSeat&&g.phase==='draw'){match.humanDraw();continue}
    if(g.turn===match.humanSeat&&g.phase==='discard'){
      if(match.humanWinOption()){match.humanSelfDraw();continue}
      const player=g.players[match.humanSeat]
      const tile=chooseAIDiscard(player.hand,g.goldFaces,seeded(actions))??player.hand[0]
      const old=g.allowDiscardWild
      if(player.hand.every(t=>g.isWild(t)))g.allowDiscardWild=true
      assert.equal(match.humanDiscard(tile),true)
      g.allowDiscardWild=old
      continue
    }
    match.stepAI()
  }
  assert.ok(actions<5000)
  assert.equal(match.game.phase,'finished')
})
