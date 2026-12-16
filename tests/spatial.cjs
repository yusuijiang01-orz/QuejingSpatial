const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const {Hands}=require('../src/hands.js')
const {overlapInfo,projectedRadius}=require('../src/tile-physics.js')
const {estimate,focal}=require('../src/pose.js')
const ray=(x,z)=>({o:[x,1,z],d:[0,-1,0]})
function hand(x,z,side,closed=true,rot=0){
 const p=Array.from({length:21},()=>({x:300+450*x,y:200+200*z}))
 p[0].y+=80;p[5].x-=40*Math.cos(rot);p[17].x+=40*Math.cos(rot);p[5].y-=40*Math.sin(rot);p[17].y+=40*Math.sin(rot)
 p[4].x-=closed?4:36;p[8].x+=closed?4:36;p[12].y-=65
 return {p,side,r:p.map(()=>ray(x,z))}
}
function settle(t){for(let k=0;k<55;k++)t.step(1/60)}
function verify(t){
 for(const a of t.tiles){
  const rx=projectedRadius(a,1,0),rz=projectedRadius(a,0,1)
  assert.ok(a.y>=a.h-1e-5&&a.y<.65&&Math.abs(a.x)+rx<=.41401&&Math.abs(a.z)+rz<=.41401)
  for(const b of t.tiles)if(b.n>a.n){
   const horizontal=overlapInfo(a,b),vertical=a.h+b.h-Math.abs(a.y-b.y)
   assert.ok(!horizontal||horizontal.depth<.0001||vertical<.0001,'overlap '+a.n+' / '+b.n+' '+(horizontal?.depth??0))
  }
 }
}
test('144 pieces, complete set, no initial penetration',()=>{
 const t=new Hands();verify(t)
 for(let i=1;i<=42;i++)assert.equal(t.tiles.filter(a=>a.id===i).length,i<=34?4:1)
})
test('pinch hysteresis, independent grips, crossed detection order and loss timeout',()=>{
 const t=new Hands(),a=hand(-.118,.272,'L'),b=hand(.12,.272,'R')
 t.observe([a,b],0);assert.equal(t.grips.size,0)
 t.observe([b,a],.04);assert.equal(t.grips.size,2)
 const held=[...t.grips.values()];assert.notEqual(held[0].group[0],held[1].group[0])
 const open=hand(.12,.272,'R',false)
 t.observe([a,open],.09);assert.equal(t.grips.size,2)
 t.observe([open,a],.14);assert.equal(t.grips.size,1)
 t.expire(.5);assert.equal(t.grips.size,0);settle(t);verify(t)
})
test('two stacks to player rack, turn over, refuse group discard',()=>{
 const t=new Hands();assert.ok(t.grab(1,ray(.018,.272),true));assert.equal(t.selected.length,4)
 t.release(1);t.action('stand');settle(t);verify(t)
 assert.ok(t.selected.every(b=>b.face===0&&b.z>.32))
 t.action('flip');settle(t);verify(t);assert.ok(t.selected.every(b=>b.face===-1))
 assert.equal(t.action('out'),false);settle(t);verify(t);assert.ok(t.selected.every(b=>b.z>.32&&b.face===-1))
})
test('raise and place single tile on top of another stack',()=>{
 const t=new Hands();t.grab(1,ray(.018,.272));const a=t.selected[0]
 t.move(1,ray(-.118,.272));settle(t);t.release(1);settle(t)
 assert.ok(Math.abs(a.y-.0558)<.0001);verify(t)
})
test('explicit quartet, roll once per wrist rotation',()=>{
 const t=new Hands();t.choose(true)
 for(let k=0;k<5;k++){
  const a=hand(-.118,.272,'R',true,k>1?1.2:0)
  a.p[12].y+=65
  t.observe([a],k*.04);t.step(.04)
 }
 assert.equal(t.selected.length,4);assert.ok(t.selected.every(b=>b.face===0))
 t.release(1);settle(t);verify(t)
})
test('simultaneous hands converge without lifting each other indefinitely',()=>{
 const t=new Hands();t.grab(1,ray(-.118,.272));t.grab(2,ray(.12,.272))
 t.move(1,ray(0,.15));t.move(2,ray(0,.15));settle(t);verify(t)
 t.release(1);t.release(2);settle(t);verify(t)
})
test('contact impulse from physical fingertip is bounded',()=>{
 const t=new Hands(),b=t.tiles[1];t.push({x:b.x-.017,y:b.y,z:b.z},{x:b.x-.04,y:b.y,z:b.z},.009)
 assert.ok(b.vx>0&&b.vx<=.32);settle(t);verify(t)
})
test('two camera distances reconstruct the same 16cm marker',()=>{
 for(const depth of [.82,1.14]){
 const f=focal(720,480),r=f*.08/depth
 const p=estimate([[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>({x:360+r*x,y:240+r*y})),720,480,.16,.151)
 assert.ok(Math.abs(p.p.y-depth+.151)<1e-5)
 }
})
test('native bundle in a JS runtime without DOM, touch & Vision observations',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync('ios/engine.js','utf8'),c)
 assert.equal(c.frame(.016,0).tiles.length,144)
 c.command('four');assert.ok(c.touch(0,'A',ray(.018,.272)))
 assert.equal(c.frame(.016,.04).held,4)
 c.cancel();c.deal();const input=[hand(-.118,.272,'L'),hand(.12,.272,'R')]
 c.observe(input,.1);c.observe(input,.15);assert.equal(c.frame(.03,.16).held,2)
 assert.equal(c.frame(.03,.61).held,0)
})
test('ten pinch-release cycles and no churn in the threshold gap',()=>{
 const t=new Hands()
 let now=0
 for(let c=0;c<10;c++){
  for(let i=0;i<8;i++){
   const a=hand(-.118,.272,'Left',i<6)
   if(i>=2&&i<=5){a.p[4].x-=16;a.p[8].x+=16}
   t.observe([a],now+=.045);t.step(.045)
   if(i>=1&&i<7)assert.equal(t.grips.size,1)
  }
  assert.equal(t.grips.size,0)
  settle(t);verify(t)
 }
 assert.equal(t.count,10)
})
test('depth may veto a remote pinch and allow near one',()=>{
 const t=new Hands()
 for(let k=0;k<6;k++){
  const a=hand(-.118,.272,'L',k<2||k>3)
  a.p[4].depth=a.p[8].depth=k<2?.35:.963
  t.observe([a],k*.065)
  if(k===1)assert.equal(t.grips.size,0)
 }
 assert.equal(t.grips.size,1)
})
test('fast release cannot throw or turn over, explicit discard is single-use',()=>{
 const t=new Hands()
 t.grab(1,ray(.018,.272))
 t.move(1,ray(.018,.106));t.step(.05);t.release(1,true)
 const b=t.selected[0]
 assert.equal(b.face,1);assert.equal(b.vz,0)
 settle(t);assert.equal(b.vz,0);verify(t)
 assert.ok(t.action('out'));settle(t);assert.equal(b.face,-1);assert.ok(b.z<.2)
 assert.equal(t.action('out'),false);verify(t)
})
test('repeatable 180 mixed moves, all tiles inside rim with no lasting overlap',()=>{
 const t=new Hands()
 let r=9751
 const rand=()=>((r=Math.imul(r,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<180;i++){
  const b=t.tiles[Math.floor(rand()*144)]
  if(!t.grab('a',ray(b.x,b.z),i%7===0))continue
  t.move('a',ray(rand()*.8-.4,rand()*.8-.4))
  for(let k=0;k<9;k++)t.step(.03)
  t.release('a',i%3===0)
  if(i%5===0)t.action(['flip','stand','out'][Math.floor(rand()*3)])
  for(let k=0;k<15;k++)t.step(.03)
  verify(t)
 }
})


test('middle finger never overrides explicit count, changing count while holding is rejected',()=>{
 for(const four of [false,true])for(const curled of [false,true]){
  const t=new Hands();t.choose(four)
  for(let k=0;k<3;k++){
   const a=hand(-.118,.272,'R')
   if(curled)a.p[12].y+=65
   t.observe([a],k*.042);t.step(.042)
  }
  assert.equal(t.selected.length,four?4:1)
  assert.equal(t.choose(!four),false)
  assert.equal(t.four,four)
 }
})
test('missing second stack never silently downgrades four to one',()=>{
 const t=new Hands();t.sit();t.choose(true)
 assert.equal(t.grab('finger',ray(0,.37)),false)
 assert.equal(t.grips.size,0);assert.equal(t.count,0)
 assert.equal(t.four,true)
})
test('near-edge release docks one or four, even if fingers separate abruptly',()=>{
 for(const four of [false,true]){
  const t=new Hands();t.sit();t.choose(four)
  const sequence=[[.272,true],[.272,true],[.35,true],[.38,true],[.13,false],[.08,false]]
  for(const [i,[z,closed]] of sequence.entries()){
   t.observe([hand(-.064,z,'R',closed)],i*.05)
   t.step(.05)
  }
  assert.equal(t.grips.size,0);settle(t);verify(t)
  assert.equal(t.selected.length,four?4:1)
  assert.ok(t.selected.every(b=>b.face===0&&b.z>.32&&b.vz===0))
 }
})
test('native explicit one and four controls are idempotent',()=>{
 const c=vm.createContext({});vm.runInContext(fs.readFileSync('ios/engine.js','utf8'),c)
 c.command('four');c.command('four');c.touch(0,'finger',ray(.018,.272))
 assert.equal(c.frame(.02,1).held,4);assert.equal(c.command('out'),false)
 c.touch(1,'finger',ray(.018,.37));c.touch(2,'finger',ray(.018,.37))
 for(let i=0;i<20;i++)c.frame(.025,1+i*.025)
 const result=c.frame(.01,2)
 assert.equal(result.tiles.filter(b=>b[3]===0&&b[2]>.32).length,4)
 c.command('one');c.command('one');c.touch(0,'finger',ray(-.118,.272))
 assert.equal(c.frame(.02,3).held,1)
})
