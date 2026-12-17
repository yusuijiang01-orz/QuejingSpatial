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
  // 假金不计金数：白板只有本身是翻出的正金时才算金。
  assert.equal(R.countGold([34,34],[], 'full'),0)
  assert.equal(R.countGold([34,34,34],[25],'half'),0)
  assert.equal(R.countGold([34,34,34],[34],'half'),3)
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

test('white dragon stands in for the gold face, not an arbitrary tile',()=>{
  const base=[1,2,3,10,11,12,19,20,21,28,28]
  const gap=[...base,24,26]
  assert.equal(R.analyzeWin([...gap,34],{goldFaces:[25]}).win,true)
  assert.equal(R.analyzeWin([...base,1,5,34],{goldFaces:[25]}).win,false)
  assert.equal(R.analyzeWin([...gap,25],{goldFaces:[25]}).win,true)
  assert.equal(R.analyzeWin([...base,1,2,34],{goldFaces:[34]}).win,true)
})

test('fake-gold white dragons never make 三金倒 and never advance tour',()=>{
  const scattered=[1,2,4,6,8,11,15,19,22,25,28]
  assert.equal(R.analyzeWin([...scattered,34,34,34],{goldFaces:[25],mode:'half'}).win,false)
  assert.equal(R.analyzeWin([...scattered,34,34,34],{goldFaces:[34],mode:'half'}).kind,'three-gold')
  // 假金只顶替真金牌面：真金六筒时白板=六筒，可凑六七八筒。
  const base=[1,2,3,10,11,12,19,20,21,28,28]
  assert.equal(R.analyzeWin([...base,34,16,17],{goldFaces:[15]}).win,true)
  assert.equal(R.analyzeWin([...base,34,16,17],{goldFaces:[25]}).win,false)
  const game=new R.LongyanGame({mode:'half'})
  game.goldFaces=[9];game.turn=0;game.phase='discard'
  game.players[0].hand=[1,2,3,10,11,12,19,20,21,28,28,28,9,34]
  assert.equal(game.canDiscardWildForTour(0,34),false)
})

test('fake-gold white dragon discards freely; real gold only via tour',()=>{
  const game=new R.LongyanGame({mode:'half'})
  game.goldFaces=[9];game.turn=0;game.phase='discard'
  game.players[0].hand=[1,2,3,10,11,12,19,20,21,28,28,5,34,9]
  assert.equal(game.discard(0,34),true)
  assert.equal(game.players[0].tourLevel,0)
  game.phase='discard';game.turn=0
  game.players[0].hand=[1,2,3,10,11,12,19,20,21,28,28,5,34,9]
  assert.equal(game.discard(0,9),false)
  game.players[0].hand=[1,2,3,10,11,12,19,20,21,28,28,28,9,9]
  assert.equal(game.discard(0,9),true)
  assert.equal(game.players[0].tourLevel,1)
})

test('two golds in hand cannot rob the exposed gold as a third for 三金倒',()=>{
  const scattered=[9,9,1,2,4,6,8,11,15,19,22,25,28]
  const claim=R.analyzeWin([...scattered,9],{goldFaces:[9],winMethod:'gold-claim',winningTile:9})
  assert.equal(claim.win,false)
  assert.equal(R.analyzeWin([...scattered,9],{goldFaces:[9],winMethod:'initial'}).kind,'three-gold')
  const ready=[1,2,3,10,11,12,19,20,21,28,28,28,7]
  assert.equal(R.analyzeWin([...ready,9],{goldFaces:[9],winMethod:'gold-claim',winningTile:9}).win,true)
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
