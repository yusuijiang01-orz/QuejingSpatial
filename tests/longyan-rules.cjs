const {test}=require('node:test')
const assert=require('node:assert/strict')
const R=require('../src/longyan-rules.js')

test('144 tiles: 4 copies of 34 faces and 8 unique flowers',()=>{
  const deck=R.createDeck()
  assert.equal(deck.length,144)
  for(let tile=1;tile<=34;tile++)assert.equal(deck.filter(x=>x===tile).length,4)
  for(let tile=35;tile<=42;tile++)assert.equal(deck.filter(x=>x===tile).length,1)
})

test('suits, honours, flowers and gold identity',()=>{
  assert.deepEqual(R.tileInfo(9),{tile:9,kind:'suited',suit:0,rank:9,name:'9万'})
  assert.equal(R.tileInfo(31).kind,'honor')
  assert.equal(R.isFlower(35),true)
  assert.equal(R.isWildTile(34,[5]),true)
  assert.equal(R.isWildTile(5,[5]),true)
})

test('standard hand and joker substitution',()=>{
  const standard=[1,2,3, 10,11,12, 19,20,21, 28,28,28, 7,7]
  assert.equal(R.analyzeWin(standard).kind,'standard')
  const withGold=[1,2,3, 10,11,12, 19,20,21, 28,28,28, 7,9]
  assert.equal(R.analyzeWin(withGold,{goldFaces:[9]}).win,true)
})

test('seven pairs and thirteen orphans',()=>{
  const seven=[1,1,2,2,3,3,10,10,11,11,19,19,28,28]
  assert.equal(R.analyzeWin(seven).kind,'seven-pairs')
  const orphans=[1,9,10,18,19,27,28,29,30,31,32,33,34,1]
  const result=R.analyzeWin(orphans)
  assert.equal(result.kind,'thirteen-orphans')
  assert.equal(result.tourLevel,2)
})

test('half-auto three gold and full-auto 4–6 gold threshold',()=>{
  assert.equal(R.analyzeWin([5,5,5],{goldFaces:[5],mode:'half'}).kind,'three-gold')
  assert.equal(R.analyzeWin([5,5,6,6],{goldFaces:[5,6],mode:'full'}).kind,'gold-draw')
  assert.equal(R.analyzeWin([5,5,6],{goldFaces:[5,6],mode:'full'}).win,false)
  assert.equal(R.countGold([34,34],[], 'full'),4)
})

test('single tour and scoring ladder',()=>{
  const hand=[1,2,3, 10,11,12, 19,20,21, 28,28,28, 7,9]
  const win=R.analyzeWin(hand,{goldFaces:[9],winningTile:7,winMethod:'self-draw'})
  assert.equal(win.kind,'single-tour')
  assert.equal(R.scoreMultiplier(win),5)
  assert.equal(R.scoreMultiplier({win:true,kind:'seven-pairs',tourLevel:3}),24)
})

test('claim and follow scoring',()=>{
  assert.equal(R.followPayment(1,0),2)
  assert.equal(R.followPayment(28,0),1)
  assert.equal(R.followPayment(1,1),4)
  const settlement=R.settleWin({winner:0,dealer:0,win:{win:true,kind:'single-tour',tourLevel:1}})
  assert.deepEqual(settlement.deltas,[30,-10,-10,-10])
})

test('game start deals 13/14, flowers are replaced and gold indicators revealed',()=>{
  const game=new R.LongyanGame({rng:()=>0.37})
  const state=game.start({dealer:2})
  assert.equal(state.players[2].hand.length,14)
  for(let seat=0;seat<4;seat++)if(seat!==2)assert.equal(state.players[seat].hand.length,13)
  assert.equal(state.goldIndicators.length,1)
  assert.equal(state.phase==='opening-claim'||state.phase==='discard',true)
  assert.ok(state.players.every(p=>p.hand.every(tile=>!R.isFlower(tile))))
})

test('no chow or discard-win; full-auto disallows pong and open kong',()=>{
  const game=new R.LongyanGame({mode:'full'})
  assert.equal(game.canChow(),false)
  assert.equal(game.canRon(),false)
  assert.equal(R.MODE_RULES.full.canPong,false)
  assert.equal(R.MODE_RULES.full.canOpenKong,false)
  assert.equal(R.MODE_RULES.full.canConcealedKong,true)
})

test('gold discard advances single and double tour only from a one-tile gold wait',()=>{
  const game=new R.LongyanGame({mode:'half'})
  game.goldFaces=[9]
  game.turn=0;game.phase='discard'
  game.players[0].hand=[1,2,3,10,11,12,19,20,21,28,28,28,9,9]
  assert.equal(game.canDiscardWildForTour(0,9),true)
  assert.equal(game.discard(0,9),true)
  assert.equal(game.players[0].tourLevel,1)
  const waiting=[...game.players[0].hand,7]
  const win=R.analyzeWin(waiting,{goldFaces:[9],winningTile:7,winMethod:'self-draw',tourLevel:1})
  assert.equal(win.kind,'single-tour')
  assert.equal(R.scoreMultiplier(win),5)

  game.phase='discard';game.turn=0
  game.players[0].hand=[1,2,3,10,11,12,19,20,21,28,28,28,9,9]
  assert.equal(game.discard(0,9),true)
  assert.equal(game.players[0].tourLevel,2)
})

test('seven-pairs tour has its own 3/6/12/24 multiplier ladder',()=>{
  const sixPairs=[1,1,2,2,3,3,10,10,11,11,19,19]
  const game=new R.LongyanGame({mode:'half'})
  game.goldFaces=[9];game.turn=0;game.phase='discard'
  game.players[0].hand=[...sixPairs,9,9]
  assert.equal(game.canDiscardWildForTour(0,9),true)
  assert.equal(game.discard(0,9),true)
  assert.equal(game.players[0].tourLevel,1)
  const win=R.analyzeWin([...sixPairs,9,20],{goldFaces:[9],winningTile:20,winMethod:'self-draw',tourLevel:1})
  assert.equal(win.kind,'seven-pairs')
  assert.equal(R.scoreMultiplier(win),6)
})

test('full-auto indicators must be distinct without losing a tile from the wall',()=>{
  const game=new R.LongyanGame({mode:'full'})
  game.players[0].flowers=[]
  game.wall=[6,7,7]
  game.revealGoldIndicators()
  assert.deepEqual(game.goldIndicators,[7,6])
  assert.deepEqual(game.wall,[7])
})

test('抢金 transfers the physical indicator tile into the winner hand',()=>{
  const game=new R.LongyanGame({mode:'half'})
  game.goldIndicators=[9];game.goldFaces=[9]
  game.phase='opening-claim'
  game.players[1].hand=Array(13).fill(1)
  game.openingClaims=[{player:1,kind:'rob-gold',win:{win:true,kind:'rob-gold'}}]
  const before=game.players[1].hand.length
  assert.ok(game.resolveOpeningClaim(1))
  assert.equal(game.players[1].hand.length,before+1)
  assert.deepEqual(game.goldIndicators,[])
  assert.deepEqual(game.goldFaces,[9])
})

test('a player is never locked out when every concealed tile is a wildcard',()=>{
  const game=new R.LongyanGame({mode:'half'})
  game.goldFaces=[9];game.turn=0;game.phase='discard'
  game.players[0].hand=[9,9,9,9,34,34,34,34,9,9,34,34,9,34]
  assert.equal(game.discard(0,9),true)
  assert.equal(game.players[0].hand.length,13)
})

test('initial flower replacement emits a voice-callable flower event',()=>{
  const game=new R.LongyanGame()
  const player=game.players[0]
  player.hand=[35,1]
  game.wall=[7]
  game.replaceInitialFlowers(player)
  assert.deepEqual(player.flowers,[35])
  assert.ok(game.events.some(e=>e.type==='flower'&&e.tile===35&&e.source==='initial'))
})
