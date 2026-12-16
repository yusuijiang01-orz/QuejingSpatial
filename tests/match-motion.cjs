const test=require('node:test')
const assert=require('node:assert/strict')
const {takeGrip,moveGrip,followGrip,wallPose,advanceTile,animateChanges,animateTile}=require('../src/match-motion.js')
const ray=(x,z)=>({o:[x,1,z],d:[0,-1,0]})

test('a held wall tile follows the grip without committing or revealing on tap',()=>{
  const b={...wallPose(0,88),face:1}
  const g=takeGrip(b,'finger',ray(b.x,b.z),true)
  moveGrip(g,ray(b.x,b.z));followGrip(g,.15)
  assert.equal(g.valid,false)
  assert.ok(g.pose.y>b.y)
  assert.equal(g.pose.face,1)
  moveGrip(g,ray(.1,.38));followGrip(g,.15)
  assert.ok(g.valid&&g.pose.face<.1&&g.pose.x>0)
  assert.equal(b.z,.272)
  moveGrip(g,ray(.1,.21))
  assert.equal(g.valid,false)
  animateTile(b,g.pose,.24,.026,'drop')
  const hits=Array.from({length:40},()=>advanceTile(b,.01)).filter(Boolean)
  assert.deepEqual(hits,['drop'])
  assert.equal(b.motionPose,null)
})
test('discard needs a push into the river, with the held copy turning face up',()=>{
  const b={n:0,id:8,x:0,y:.0233,z:.37,face:0,turn:0}
  const g=takeGrip(b,'hand',ray(0,.37),false)
  moveGrip(g,ray(0,.31));assert.equal(g.valid,false)
  moveGrip(g,ray(.08,.17));followGrip(g,.15);assert.equal(g.valid,true)
  const kept={...b,n:1,x:.034,zone:'hand',seat:0}
  const thrown={...b,z:.12,y:.0118,face:-1}
  const meta=new Map([[0,{zone:'discard',seat:0}],[1,{zone:'hand',seat:0}]])
  animateChanges([{...b,pose:g.pose,seat:0,zone:'hand'},kept],[thrown,kept],meta,0)
  assert.equal(thrown.motionPose,g.pose)
  assert.ok(!kept.flight)
  advanceTile(thrown,.14)
  assert.ok(thrown.motionPose.face<g.pose.face)
  assert.equal(advanceTile(thrown,.1),'drop')
})
test('wall consumption leaves adjoining stacks fixed and the next lower tile supported',()=>{
  assert.equal(wallPose(0,88).y,.0338)
  assert.equal(wallPose(1,88).y,.0118)
  for(let i=2;i<86;i++)assert.deepEqual(wallPose(i,88),wallPose(i,87))
})

test('reorder leaves all copies intact and distinguishes a push from a lateral drag',()=>{
  const {reorderHand,insertionIndex}=require('../src/match-motion.js')
  const hand=[9,1,9,6],row=hand.map((id,i)=>({id,x:i*.034}))
  const grip={b:row[2],x:0,z:.37,draw:false}
  assert.equal(insertionIndex(grip,row),0)
  assert.equal(insertionIndex({...grip,draw:true},row),-1)
  assert.equal(insertionIndex({...grip,z:.18},row),-1)
  assert.ok(reorderHand(hand,2,0))
  assert.deepEqual(hand,[9,9,1,6])
  assert.ok(reorderHand(hand,0,3))
  assert.deepEqual(hand,[9,1,6,9])
  assert.equal(reorderHand(hand,0,-1),false)
})
test('all three opponents reach before a tile moves and keep their own seat',()=>{
  for(let seat=1;seat<=3;seat++){
    const pose={...wallPose(0,88),face:1}
    const b={id:7,n:0,x:.1,z:.1,y:.0118,face:1,turn:seat}
    animateChanges([{pose,id:7,n:22,zone:'wall'}],[b],new Map([[0,{seat,zone:'hand'}]]),null)
    assert.equal(b.flight.seat,seat)
    advanceTile(b,.20)
    assert.equal(b.motionPose,pose)
    advanceTile(b,.22)
    assert.ok(b.motionPose.y>pose.y)
    assert.equal(advanceTile(b,.3),'drop')
  }
})

const {meldFaces,wallLayout,riverSpot,rackSlot,finishDraw,canThrowDraw}=require('../src/match-motion.js')
const {LongyanMatch}=require('../src/longyan-match.js')
const {tapHeight}=require('../src/table-hands.js')
test('pong and kongs lie flat, only one concealed back',()=>{
  assert.deepEqual(meldFaces({type:'pong'}),[-1,-1,-1])
  assert.deepEqual(meldFaces({type:'kong',added:true}),[-1,-1,-1,-1])
  assert.deepEqual(meldFaces({type:'kong',concealed:true}),[-1,-1,-1,1])
})
test('one or two golds reuse tail supports without overlapping or inventing tiles',()=>{
  for(const n of [1,2])for(let head=0;head<=88;head++){
    const {wall,indicators}=wallLayout(head,88-head,n)
    const all=wall.concat(indicators)
    assert.equal(new Set(all.map(p=>[p.x,p.y,p.z].join())).size,88-head+n)
    for(const p of indicators.slice(0,wall.length)){
      assert.ok(wall.some(q=>q.x===p.x&&q.z===p.z&&q.y<p.y))
    }
  }
})
function drawFixture(id){
  const m=new LongyanMatch({mode:'full',humanSeat:0})
  m.start({dealer:1})
  Object.assign(m.game,{turn:0,phase:'draw',wall:[id,6,8],goldFaces:[30,31]})
  m.game.players[0].hand=[1,2,3,5,6,7,9,11,12,15,17,18,19]
  const g={b:{id,x:0,z:.272},x:.14,z:.1,aimed:true,draw:true,revealed:true}
  return {m,g,h:m.game.players[0].hand}
}
test('direct discard only after reveal and keeps identical copies in original order',()=>{
  const {m,g,h}=drawFixture(5),before=h.slice()
  assert.ok(!canThrowDraw({...g,revealed:false}))
  assert.ok(!canThrowDraw({...g,aimed:false}))
  assert.ok(canThrowDraw(g))
  assert.equal(finishDraw(m,g,-1),'discard')
  assert.deepEqual(h,before)
  assert.deepEqual(m.game.players[0].discards,[5])
  assert.equal(m.game.wall.length,2)
  assert.equal(m.turn,1)
})
test('flower replacement and forbidden wildcard never auto-discard',()=>{
  for(const [id,result,face] of [[35,'flower',8],[30,'blocked',30]]){
    const {m,g,h}=drawFixture(id)
    assert.equal(finishDraw(m,g,-1),result)
    assert.equal(h.at(-1),face)
    assert.equal(m.phase,'discard')
    assert.equal(m.game.players[0].discards.length,0)
  }
})
test('draw straight into every gap, including before and after the hand',()=>{
  for(let i=0;i<=13;i++){
    const {m,g,h}=drawFixture(14)
    const x=(i-6.5)*.034
    assert.equal(rackSlot(x,h.length),i)
    assert.equal(finishDraw(m,{...g,x,z:.37},i),'take')
    assert.equal(h[i],14)
    assert.equal(h.length,14)
  }
})
test('river respects release position, avoids dice and leaves existing tiles alone',()=>{
  const first=riverSpot(0,[],{x:.15,z:.1})
  assert.equal(first.x,.15)
  const next=riverSpot(0,[first],first)
  assert.ok(Math.hypot(next.x-first.x,next.z-first.z)>.055)
  assert.ok(Math.hypot(next.x,next.z)>.098)
})
test('five finger taps peak in sequence with a rest between cycles',()=>{
  for(let i=0;i<5;i++){
    assert.ok(tapHeight(.16+i*.175,i)>9.9)
    assert.equal(tapHeight(2,i),0)
  }
})
test('four melds stay alongside the standing rack and insertion uses the shifted centre',()=>{
  const {rackLayout}=require('../src/match-motion.js')
  for(let count=1;count<=4;count++){
    const n=14-count*3
    const {groups,center}=rackLayout(Array(count).fill({type:'kong'}),n)
    assert.ok(groups[0]>-.31)
    assert.ok(groups.at(-1)+.034*4<center-(n-1)*.017)
    for(let i=0;i<n;i++)assert.equal(rackSlot(center+(i-(n-1)/2)*.034-center,n-1),i)
  }
})

test('flowers occupy their own compact row in front of the hand beside exposed melds',()=>{
  const {rackLayout}=require('../src/match-motion.js')
  const layout=rackLayout([{type:'pong'}],11,4)
  assert.equal(layout.flowerGroups.length,4)
  assert.equal(layout.meldGroups.length,1)
  for(let i=1;i<layout.flowerGroups.length;i++)
    assert.ok(Math.abs(layout.flowerGroups[i]-layout.flowerGroups[i-1]-.042)<1e-8)
  assert.ok(layout.meldGroups[0]>layout.flowerGroups.at(-1))
})

test('winning concealed hand animates from standing to face-up on the table',()=>{
  const {animateChanges,advanceTile}=require('../src/match-motion.js')
  const tile={n:0,id:7,x:0,y:.0233,z:.37,face:-1,turn:0,w:.0165,l:.0225,h:.011}
  const old=[{n:0,id:7,zone:'hand',seat:2,slot:0,x:0,y:.0233,z:.37,
    pose:{x:0,y:.0233,z:.37,face:0,turn:2}}]
  animateChanges(old,[tile],new Map([[0,{zone:'hand',seat:2,slot:0}]]))
  assert.ok(tile.flight)
  advanceTile(tile,.14)
  assert.ok(tile.motionPose.face<0)
  advanceTile(tile,.2)
  assert.equal(tile.flight,null)
})

test('discard spin survives a game-state sync without losing its angular velocity',()=>{
  const {animateChanges}=require('../src/match-motion.js')
  const tile={n:0,id:7,x:0,y:.0118,z:.14,face:-1,turn:0,w:.0165,l:.0225,h:.011}
  const old=[{n:0,id:7,zone:'discard',seat:0,slot:0,x:0,y:.0118,z:.14,
    yaw:.42,omega:1.8,pose:{x:0,y:.0118,z:.14,face:-1,turn:0,yaw:.42}}]
  const meta=new Map([[0,{zone:'discard',seat:0,slot:0}]])
  animateChanges(old,[tile],meta)
  assert.equal(tile.yaw,.42)
  assert.equal(tile.omega,1.8)
})
