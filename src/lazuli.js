import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm'

const V=(...args)=>new T.Vector3(...args),Q=()=>new T.Quaternion(),pos=b=>b.getWorldPosition(V())
function turn(b,q){
 const parent=b.parent.getWorldQuaternion(Q())
 b.quaternion.premultiply(parent.clone().invert().multiply(q).multiply(parent))
 b.updateWorldMatrix(false,true)
}
function aim(b,child,direction){
 turn(b,Q().setFromUnitVectors(pos(child).sub(pos(b)).normalize(),direction.normalize()))
}
function oneLazuli(scene,seat,bytes){
 const angle=(seat-2)*Math.PI/2,rotate=new T.Quaternion().setFromAxisAngle(V(0,1,0),angle)

 const local=v=>v.clone().applyQuaternion(rotate.clone().invert())
 let vrm,rig,t=0,yaw=0,lean=0,selected=-1
 const arms=[],rest=new Map()
 const status=document.createElement('div')
 status.style.cssText='position:fixed;top:14%;left:50%;transform:translateX(-50%);background:#101817d9;padding:8px 14px;border-radius:8px;color:white;pointer-events:none'
 status.textContent='Lazuli 入座中…';if(seat===2)document.body.append(status)
 const loader=new GLTFLoader()
 loader.register(parser=>new VRMLoaderPlugin(parser,{autoUpdateHumanBones:false}))
 bytes.then(data=>loader.parseAsync(data,'/js/')).then(g=>{
  const model=g.userData.vrm
  VRMUtils.rotateVRM0(model)
  model.humanoid.autoUpdateHumanBones=false
  rig=new T.Group()
  rig.add(model.scene)
  rig.visible=false
  rig.scale.setScalar(.94)
  const materials=new Set()
  rig.traverse(o=>{if(o.isMesh){
   o.frustumCulled=false;o.castShadow=true
   for(const m of [o.material].flat())materials.add(m)
  }})
  for(const m of materials){
   m.color?.multiplyScalar(.48)
   m.shadeColorFactor?.multiplyScalar(.48)
  }
  scene.add(rig);rig.name="Lazuli-"+seat;rig.updateMatrixWorld(true)
  const joint=n=>model.humanoid.getRawBoneNode(n)
  if(seat===0)rig.traverse(o=>{if(o.isMesh){
   if(!/Body_Base/.test(o.name)||!o.isSkinnedMesh){o.visible=false;return}
   const g=o.geometry.clone(),p=g.attributes.position,w=g.attributes.skinWeight,ix=g.attributes.skinIndex
   const names=o.skeleton.bones.map(b=>b.name.toLowerCase())
   const out=[]
   for(let k=0;k<g.index.count;k+=3){
    let good=true
    for(let j=0;j<3;j++){
     const v=g.index.getX(k+j);let weight=0
     for(let n=0;n<4;n++)if(/arm|hand|finger|thumb/.test(names[ix.getComponent(v,n)]||''))weight+=w.getComponent(v,n)
     if(weight<.5)good=false
    }
    if(good)out.push(g.index.getX(k),g.index.getX(k+1),g.index.getX(k+2))
   }
   g.setIndex(out);o.geometry=g
  }})
  for(const side of ['right','left']){
   const [upper,fore,hand,index]=['UpperArm','LowerArm','Hand','IndexProximal'].map(n=>joint(side+n))
   const fingers=['Index','Middle','Ring','Little'].flatMap(n=>['Proximal','Intermediate','Distal'].map(k=>joint(side+n+k))).filter(Boolean)
   for(const b of [upper,fore,hand,...fingers])rest.set(b,b.quaternion.clone())
   arms.push({upper,fore,hand,index,fingers,thumb:joint(side+"ThumbDistal"),tip:joint(side+"IndexDistal"),sign:Math.sign(pos(upper).x),reach:0,goal:V()})
  }
  for(const n of ['spine','head'])rest.set(joint(n),joint(n).quaternion.clone())
  vrm=model;status.remove()
 }).catch(e=>{console.error(e);status.textContent='Lazuli 加载失败'})
 return (targets,dt,enabled)=>{
  if(!vrm)return false
  rig.visible=enabled
  // Solve every skeleton facing +Z, then rotate the finished pose around the table.
  rig.rotation.y=0
  if(!enabled)return false
  t+=dt
  const raw=targets[seat], target=raw?{...raw,pose:{...raw.pose,...local(V(raw.pose.x,raw.pose.y,raw.pose.z))}}:null
  const focus=target
  if(target&&selected<0)selected=arms.findIndex(a=>a.sign===(target.pose.x<0?-1:1))
  if(!target)selected=-1
  for(const [b,q] of rest)b.quaternion.copy(q)
  yaw=T.MathUtils.damp(yaw,focus?T.MathUtils.clamp(focus.pose.x,-.44,.44):.1*Math.sin(t*1.5),6,dt)
  lean=T.MathUtils.damp(lean,target?(target.reach??1)*Math.max(0,target.pose.z+.41):0,10,dt)
  rig.position.set(yaw*lean*.48,.097+.115*lean-1.137*.94+.003*Math.sin(t*2),-.62+.46*lean)
  rig.updateMatrixWorld(true)
  turn(vrm.humanoid.getRawBoneNode('spine'),Q().setFromEuler(new T.Euler(.07+lean*.82,yaw*.3,0)))
  turn(vrm.humanoid.getRawBoneNode('head'),Q().setFromEuler(new T.Euler(.12-lean*.56,yaw*.7,.025*Math.sin(t))))
  arms.forEach((arm,i)=>{
   const {upper,fore,hand,index,fingers,sign,thumb,tip}=arm
   if(selected===i){arm.goal.copy(target.pose);arm.reach=target.reach??1}
   else arm.reach=Math.max(0,arm.reach-dt*3.4)
   const u=T.MathUtils.smoothstep(arm.reach,0,1)
   const goal=V(sign*.24,.05,-.485).lerp(arm.goal.clone().add(V(sign*.046,.048,-.075)),u)
   goal.y+=.085*Math.sin(u*Math.PI)
   const base=pos(upper),dir=goal.clone().sub(base),a=pos(fore).distanceTo(base),b=pos(hand).distanceTo(pos(fore))
   const d=T.MathUtils.clamp(dir.length(),Math.abs(a-b)+.002,a+b-.001)
   dir.normalize()
   const pole=V(sign*.65,-.74,-1)
   pole.addScaledVector(dir,-pole.dot(dir)).normalize()
   const along=(d*d+a*a-b*b)/(2*d)
   const elbow=dir.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,a*a-along*along)))
   aim(upper,fore,elbow.clone());aim(fore,hand,dir.multiplyScalar(d).sub(elbow))
   aim(hand,index,V(-sign*.4,-.22,.92))
   for(const finger of fingers)turn(finger,Q().setFromAxisAngle(V(1,0,0),.22+u*.33))
   if(u>.01&&thumb&&tip){
    // Re-solve after curling to keep the pinch centred on the moving tile.
    for(let pass=0;pass<2;pass++){
     const pinch=pos(tip).lerp(pos(thumb),.5)
     const desired=pos(hand).addScaledVector(arm.goal.clone().sub(pinch),u)
     const line=desired.sub(base),r=T.MathUtils.clamp(line.length(),Math.abs(a-b)+.002,a+b-.001)
     line.normalize()
     const elbowAxis=V(sign*.65,-.74,-1)
     elbowAxis.addScaledVector(line,-elbowAxis.dot(line)).normalize()
     const x=(r*r+a*a-b*b)/(2*r)
     const bend=line.clone().multiplyScalar(x).addScaledVector(elbowAxis,Math.sqrt(Math.max(0,a*a-x*x)))
     aim(upper,fore,bend.clone());aim(fore,hand,line.multiplyScalar(r).sub(bend))
     aim(hand,index,V(-sign*.4,-.22,.92))
    }
   }
  })
  rig.position.applyQuaternion(rotate)
  rig.rotation.y=angle
  rig.updateMatrixWorld(true)
  const e=vrm.expressionManager
  e.setValue('blink',Math.max(0,1-Math.abs(t%3.7-1.87)/.13))
  e.setValue('relaxed',.18);e.setValue('lookDown',.26)
  vrm.update(Math.min(.04,dt))
  return true
 }
}

export function lazuli(scene){
 const bytes=fetch('/js/lazuli-model.js?v=seat1').then(response=>{
  if(!response.ok)throw Error('Lazuli HTTP '+response.status)
  return response.arrayBuffer()
 })
 const players=[1,2,3].map(i=>oneLazuli(scene,i,bytes))
 return (targets,dt,enabled)=>{
  const ready=players.map(p=>p(targets,dt,enabled)).every(Boolean)
  if(ready&&document.body.dataset.actor!=='Lazuli')document.body.dataset.actor='Lazuli'
  return ready
 }
}
