const {test}=require('node:test'),assert=require('node:assert/strict')
const {guide,PlaneAnchor}=require('../src/anchor.js')
const {focal}=require('../src/pose.js'),T=require('three')
const w=640,h=360
let seed=13794
const noise=Uint8Array.from({length:w*h},()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24))
function image(dx=0,dy=0,scale=1,blank=false){
 const data=new Uint8ClampedArray(w*h*4)
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=Math.round((x-w/2-dx)/scale+w/2),v=Math.round((y-h/2-dy)/scale+h/2)
   const j=u+v*w,k=(x+y*w)*4
   const l=blank?132:(noise[j]+noise[j-1]+noise[j-w]+noise[j-w-1])/4
   data[k]=data[k+1]=data[k+2]=l;data[k+3]=255
 }
 return {data,width:w,height:h}
}
function center({p,q}){
 const c=p.clone().negate().applyQuaternion(q.clone().invert())
 return {x:w/2-focal(w,h)*c.x/c.z,y:h/2+focal(w,h)*c.y/c.z}
}
test('real image features carry the table through camera pans, loss and recovery',()=>{
 const anchor=new PlaneAnchor(image(),guide(w,h),.68),home=center(anchor.home)
 for(const x of [0,5,12,22,32,44,55,50,42,30,20,8,0]){
   const pose=anchor.track(image(x,x/2))
   assert.ok(pose,'tracking at '+x)
   const p=center(pose)
   assert.ok(Math.abs(p.x-home.x-x)<2&&Math.abs(p.y-home.y-x/2)<2)
 }
 assert.equal(anchor.track(image(0,0,1,true)),null)
 assert.ok(anchor.track(image()))
})
test('no anchor when surface has no texture',()=>{
 assert.throws(()=>new PlaneAnchor(image(0,0,1,true),guide(w,h),.68),/纹理/)
})
test('approach changes measured camera distance',()=>{
 const a=new PlaneAnchor(image(),guide(w,h),.68)
 for(const z of [1.02,1.045,1.07,1.1]){
   const p=a.track(image(0,0,z))
   assert.ok(p,'approach '+z)
   assert.ok(p.p.length()<a.home.p.length())
 }
})
