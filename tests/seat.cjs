const {test}=require('node:test'),assert=require('node:assert/strict'),T=require('three')
const {seated,Seat}=require('../src/seat.js')
const {makeMatte,buffers}=require('../src/matte.js')
const {Hands}=require('../src/hands.js')
function screen(pose,b){
 const p=new T.Vector3(b.x,b.y,b.z).sub(pose.p).applyQuaternion(pose.q.clone().invert())
 return {x:640-pose.f*p.x/p.z,y:294.5+pose.f*p.y/p.z}
}
function ray(pose,s){
 return {o:pose.p.toArray(),d:new T.Vector3((s.x-640)/pose.f,(294.5-s.y)/pose.f,-1).applyQuaternion(pose.q).toArray()}
}
test('player view matches the 1280 x 589 reference and each standing tile can be picked',()=>{
 const pose=seated(1280,589),game=new Hands()
 game.sit()
 assert.equal(game.tiles.length,144)
 const row=game.tiles.filter(b=>b.turn===0&&b.face===0).sort((a,b)=>a.x-b.x)
 assert.equal(row.length,13)
 const width=screen(pose,row[12]).x-screen(pose,row[0]).x
 assert.ok(width>610&&width<670)
 for(const tile of row){
  const s=screen(pose,tile)
  assert.ok(s.y>360&&s.y<398)
  assert.equal(game.pick(ray(pose,s)),tile)
 }
 const wall=game.tiles.find(b=>b.turn===0&&b.face===1&&b.y>.03)
 assert.ok(game.grab('four',ray(pose,screen(pose,wall)),true))
 assert.equal(game.selected.length,4)
})
test('near-edge grasp follows the projected pinch without clipping the table',()=>{
 const game=new Hands(),pose=seated(1280,589)
 game.sit()
 const s={x:864,y:347},r=ray(pose,s)
 assert.ok(game.grab('right',r))
 game.move('right',r,.064);for(let i=0;i<15;i++)game.step(.016)
 const b=game.selected[0],actual=screen(pose,b)
 assert.ok(Math.hypot(s.x-actual.x,s.y-actual.y)<12)
 assert.ok(b.z+b.l<=.41401)
})
test('only measured poses are used with a camera; no fallback seating',()=>{
 const s=new Seat(1280,589),q=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-Math.PI/2)
 s.register({p:new T.Vector3(0,1,0),q})
 const start=s.camera(1000)
 s.register({p:new T.Vector3(.11,1,0),q})
 const end=s.camera(1000)
 assert.ok(Math.abs(end.p.distanceTo(start.p)-.11)<1e-6)
 assert.deepEqual(start.p.toArray(),[0,1,0]);assert.equal(start.f,1000)
 assert.throws(()=>new Seat(1280,589).camera(1000),/Missing plane pose/)
 assert.equal(s.camera(1000).p.x,.11)
})
test('skin shadow remains in the matte, neutral floor and blue gaps do not',()=>{
 const w=96,h=96,n=w*h,src=new Uint8Array(4*n),out=new Uint8Array(4*n)
 const p=Array.from({length:21},(_,i)=>({x:48,y:i===0?70:42}))
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const rgb=x<42?[173,166,155]:x<49?[207,160,134]:x<54?[115,58,49]:[39,86,138]
  src.set([...rgb,255],(y*w+x)*4)
 }
 assert.ok(makeMatte(src,w,h,p,30,null,out,buffers(n)))
 const alpha=x=>out[4*(w*56+x)+3]
 assert.equal(alpha(38),0);assert.equal(alpha(56),0)
 assert.ok(alpha(45)>245&&alpha(51)>245)
 assert.equal(makeMatte(src,w,h,p,30,src,out,buffers(n)),false)
})