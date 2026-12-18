import {player as fallback} from './seated-player.js'
import {lazuli} from './lazuli.js'
const localAvatar=typeof __LAZULI__!=='undefined' && __LAZULI__
const player=localAvatar?lazuli:fallback
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

// Cross sections in millimetres, swept along the wrist and finger joints.
function skinTexture(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(128,128)
  let seed=29
  for(let i=0;i<image.data.length;i+=4){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const grain=118+((seed>>>24)-128)*.24
    image.data[i]=image.data[i+1]=image.data[i+2]=grain;image.data[i+3]=255
  }
  ctx.putImageData(image,0,0)
  const texture=new T.CanvasTexture(canvas);texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.repeat.set(3,3);texture.colorSpace=T.NoColorSpace;texture.anisotropy=4
  return texture
}
let skinBump=null
function skinMesh(parent,material,sections){
  const curve=new T.CatmullRomCurve3(sections.map(([x,y,z])=>new T.Vector3(x,y,z)))
  const rings=(sections.length-1)*8,N=28,vertices=[],uv=[],indices=[]
  const ref=new T.Vector3(1,0,0)
  for(let i=0;i<=rings;i++){
    const u=i/rings,p=curve.getPoint(u),axis=curve.getTangent(u)
    const up=new T.Vector3().crossVectors(axis,ref).normalize()
    const across=new T.Vector3().crossVectors(up,axis)
    const k=Math.min(sections.length-2,Math.floor(i/8)),t=i/8-k
    const radius=j=>T.MathUtils.lerp(sections[k][j]??sections[k][3],sections[k+1][j]??sections[k+1][3],t)
    for(let j=0;j<N;j++){
      const a=j*2*Math.PI/N,v=p.clone().addScaledVector(across,radius(3)*Math.cos(a)).addScaledVector(up,radius(4)*Math.sin(a))
      vertices.push(...v.toArray());uv.push(j/N,u)
      const n=i*N+j,m=i*N+(j+1)%N
      if(i)indices.push(n-N,m-N,n,m-N,m,n)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(indices);geometry.computeVertexNormals()
  const mesh=new T.Mesh(geometry,material)
  parent.add(mesh)
  return mesh
}


// WebXR stores tracked joints as siblings. Rebuild their anatomical chains
// in wrist-local millimetres, retaining the source vertex weights.
export async function loadHand(bytes){
  const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'')
  let mesh
  gltf.scene.traverse(o=>{if(o.isSkinnedMesh)mesh=o})
  const joints=mesh.skeleton.bones
  const axis=new T.Matrix4().set(0,0,1000,0,1000,0,0,0,0,1000,0,0,0,0,0,1)
  const origin=joints[0].position.clone().applyMatrix4(axis)
  const rest=joints.map(b=>b.position.clone().applyMatrix4(axis).sub(origin))
  const geometry=mesh.geometry.applyMatrix4(axis).translate(-origin.x,-origin.y,-origin.z)
  const colors=[]
  for(let i=0;i<geometry.attributes.position.count;i++){
    const p=new T.Vector3().fromBufferAttribute(geometry.attributes.position,i)
    const warm=T.MathUtils.smoothstep(-p.z,90,170)
    const shade=.95+.05*Math.sin(p.x*.37+p.z*.02)**2
    colors.push(shade,shade*(1-.14*warm),shade*(1-.11*warm))
  }
  geometry.computeVertexNormals()
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  return {rest,geometry,names:joints.map(b=>b.name)}
}

const V=(...args)=>new T.Vector3(...args)
const starts=[1,6,11,16,21]
const clamp=T.MathUtils.clamp
// Two-link solve with a coupled distal joint. The bend pole places the
// knuckles above the contact pad and keeps all three segments rigid.
function chain(bones,rest,start){
  const links=[0,1,2].map(k=>rest[start+k+1].clone().sub(rest[start+k]))
  const [a,b,c]=links.map(v=>v.length())
  const pole=start===1?V(-1,.35,.12):V(0,.55,-1)
  const direction=V(),normal=V(),bend=V(),delta=V(),unit=links.map(v=>v.normalize())
  const previous=new T.Quaternion(),q=new T.Quaternion()
  return (target,flex)=>{
    direction.subVectors(target,rest[start])
    const l=Math.sqrt(b*b+c*c+2*b*c*Math.cos(flex))
    const d=clamp(direction.length(),Math.abs(a-l)+.05,a+l-.05)
    direction.normalize()
    normal.crossVectors(direction,pole).normalize()
    bend.crossVectors(normal,direction)
    const first=Math.acos(clamp((a*a+d*d-l*l)/(2*a*d),-1,1))
    const second=-Math.acos(clamp((l*l+d*d-a*a)/(2*l*d),-1,1))+Math.atan2(c*Math.sin(flex),b+c*Math.cos(flex))
    previous.identity()
    for(let i=0;i<3;i++){
      const angle=i===0?first:i===1?second:second-flex
      delta.copy(direction).multiplyScalar(Math.cos(angle)).addScaledVector(bend,Math.sin(angle))
      q.setFromUnitVectors(unit[i],delta)
      bones[start+i].quaternion.copy(previous).invert().multiply(q)
      previous.copy(q)
    }
  }
}

export function makeHand(scene,seat,asset){
  const root=new T.Group(),wrist=new T.Group()
  const {geometry,names,rest}=asset
  const bones=names.map((name,i)=>{
    const b=new T.Bone()
    b.name=name;b.position.copy(rest[i])
    return b
  })
  for(let i=1;i<bones.length;i++){
    const parent=[1,5,10,15,20].includes(i)?0:i-1
    bones[i].position.sub(rest[parent])
    bones[parent].add(bones[i])
  }
  const bumpMap=typeof document==='undefined'?null:(skinBump||(skinBump=skinTexture()))
  const skin=new T.MeshPhysicalMaterial({color:[0xd7aa91,0xc9957b,0xbc866a,0xc58f75][seat],roughness:.52,metalness:0,clearcoat:.035,clearcoatRoughness:.68,sheen:.13,sheenRoughness:.82,vertexColors:true,bumpMap,bumpScale:.12})
  const mesh=new T.SkinnedMesh(geometry,skin)
  mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true
  mesh.add(bones[0]);mesh.updateMatrixWorld(true)
  mesh.bind(new T.Skeleton(bones))
  wrist.add(mesh)
  const cloth=new T.MeshStandardMaterial({color:[0x243d56,0x474626,0x594674,0x292629][seat],roughness:.92})
  const sleeve=skinMesh(wrist,cloth,[[0,0,0,1],[0,0,3,36,24],[0,0,18,37,25],[1,0,28,41,29],[5,6,180,45,35],[9,33,560,53,43],[12,124,1200,60,52]])
  sleeve.castShadow=true;sleeve.receiveShadow=true
  // Keep the other end of each moving cuff attached to the seated player.
  const pos=sleeve.geometry.attributes.position,restSleeve=pos.array.slice()
  const end=V(),elbow=V(),offset=V()
  sleeve.frustumCulled=false;sleeve.castShadow=true;sleeve.receiveShadow=true
  function fitSleeve(sign){
    if(seat===0)return
    
    const a=seat*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
    const x=sign*(.24),z=1.22
    wrist.worldToLocal(end.set(c*x+s*z,.14,c*z-s*x))
    wrist.worldToLocal(elbow.set(c*x+s*.56,.025,c*.56-s*x))
    const distance=end.length()
    if(distance>530)end.multiplyScalar(530/distance)
    elbow.copy(end).multiplyScalar(.51)
    elbow.y+=24
    for(let i=0;i<pos.count;i++){
      const j=i*3,t=Math.max(0,(restSleeve[j+2]-28)/1172)
      if(!t)continue
      offset.set(0,0,28).multiplyScalar((1-t)**2).addScaledVector(elbow,2*t*(1-t)).addScaledVector(end,t*t)
      const taper=1
      pos.setXYZ(i,offset.x+(restSleeve[j]-12*t)*taper,offset.y+(restSleeve[j+1]-124*t*t)*taper,offset.z)
    }
    pos.needsUpdate=true
    sleeve.geometry.computeVertexNormals()
  }
  if(seat!==2)skinMesh(wrist,new T.MeshStandardMaterial({color:0xc9a369}),[[0,0,10,37,25],[0,0,13,38,26]])
  root.add(wrist);scene.add(root);root.scale.setScalar(.001)
  const solve=starts.map(i=>chain(bones,rest,i))
  const resting=[V(-42,-35,-93),V(-21,-36,-133),V(0,-36,-136),V(20,-36,-126),V(39,-36,-110)]
  const curled=[V(),V(),V(1,-53,-119),V(17,-48,-107),V(35,-44,-94)]
  const tip=V()
  function pose(idle,spread,taps,span){
    wrist.position.set(29,63,113)
    for(let j=0;j<5;j++){
      const side=j===0?-1:1
      if(j<2)curled[j].set(-29+side*(span*.63+spread*8),-63+spread*5,-113-side*(span*.78+spread*7))
      tip.copy(curled[j]).lerp(resting[j],idle)
      tip.y+=taps[j]
      solve[j](tip,j===0?.35:.66+.22*idle)
    }
  }
  return {root,wrist,mesh,skin,fitSleeve,poseRig:pose,reach:0,releasing:0}
}
export function tapHeight(t,i){
  const beat=(t%5.6)-i*.175
  if(beat<0||beat>.32)return 0
  return 10*Math.sin(Math.PI*beat/.32)**2
}

const ease=t=>T.MathUtils.smoothstep(t,0,1)
export function tableHands(scene,bytes,actorBytes){
  let asset
  loadHand(bytes).then(result=>{asset=result}).catch(e=>console.error('手部骨骼加载失败',e))
  const hands=[],active=[],updatePlayer=player(scene,actorBytes)
  const mask=document.createElement('canvas')
  mask.width=mask.height=64
  const ink=mask.getContext('2d'),fade=ink.createRadialGradient(32,32,2,32,32,32)
  fade.addColorStop(0,'#11111fba');fade.addColorStop(1,'#11111f00')
  ink.fillStyle=fade;ink.fillRect(0,0,64,64)
  const shadows=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(mask),transparent:true,depthWrite:false,opacity:.6
  }),48)
  shadows.frustumCulled=false;shadows.count=0;scene.add(shadows)
  const shadow=new T.Object3D()
  function shade(pos,width,length,yaw){
    if(Math.abs(pos.x)>.435||Math.abs(pos.z)>.435||pos.y>.135)return
    const radius=Math.hypot(Math.max(0,Math.abs(pos.x)-.016),Math.max(0,Math.abs(pos.z)-.016))
    const surface=radius<.039?.028:radius<.08?.006:.0008
    const lift=Math.max(0,pos.y-surface)
    shadow.position.set(pos.x,surface+.0008,pos.z)
    shadow.rotation.set(-Math.PI/2,yaw,0,'YXZ')
    shadow.scale.set(width+lift*.28,length+lift*.28,1)
    shadow.updateMatrix()
    shadows.setMatrixAt(shadows.count++,shadow.matrix)
  }
  const point=V()
  let time=0
  let appliedTone=''
  return (targets,dt,practice,match,skinTone)=>{
    if(!asset)return
    time+=dt;shadows.count=0
    if(skinTone?.length===3){
      const key=skinTone.map(v=>Math.round(v/4)).join(':')
      if(key!==appliedTone){
        const tone=new T.Color().setRGB(skinTone[0]/255,skinTone[1]/255,skinTone[2]/255,T.SRGBColorSpace)
        hands.forEach((h,i)=>{if(h)h.skin.color.copy(tone).multiplyScalar([.97,1.015,1.04,.985][i>>1])})
        appliedTone=key
      }
    }
    // Select the nearer wrist only at the start of a reach.
    for(let seat=0;seat<4;seat++){
      const t=targets[seat]
      if(!t){active[seat]=null;continue}
      const a=seat*Math.PI/2
      active[seat]??=Number(Math.cos(a)*t.pose.x-Math.sin(a)*t.pose.z<-.025)
    }
    for(let id=0;id<8;id++){
      const seat=id>>1,left=id%2,sign=left?-1:1
      const visible=localAvatar&&practice&&match?seat===0:seat===0?practice:match
      if(!visible){if(hands[id])hands[id].root.visible=false;continue}
      const h=hands[id]??=makeHand(scene,seat,asset)
      const target=active[seat]===left?targets[seat]:null
      if(target){
        h.pose={x:target.pose.x,y:target.pose.y,z:target.pose.z,face:target.pose.face,turn:target.pose.turn}
        h.reach=target.reach??Math.min(1,h.reach+dt*6)
        h.releasing=0
      }else{
        h.releasing+=dt
        if(h.releasing>.075)h.reach=Math.max(0,h.reach-dt*3.5)
      }
      const {root,pose:p,reach}=h
      root.visible=true;root.scale.x=sign*.001
      const base=seat*Math.PI/2,s=Math.sin(base),c=Math.cos(base)
      const u=ease(reach),idle=1-ease(reach*2.5)
      const spread=(1-idle)*Math.max(1-ease((reach-.72)/.28),ease(h.releasing/.075))
      const cross=p?sign*(c*p.x-s*p.z):0
      const yaw=base+sign*(.26+u*(seat===0?.59-.68*cross:.04-.45*cross))
      const x=sign*(seat===0?.309:seat===2?.211:.26),z=.416
      root.rotation.set(0,yaw,0,'YXZ')
      root.position.set(
        T.MathUtils.lerp(c*x+s*z,p?.x??0,u),
        T.MathUtils.lerp(-.012,(p?.y??0)+.002+.012*(1-Math.abs(p?.face??1)),u)+.095*Math.sin(Math.PI*u),
        T.MathUtils.lerp(c*z-s*x,p?.z??0,u))
      // Keep wrists within a seated arm’s reach of their own table edge.
      const anchor=V(s*.52,.075,c*.52)
      if(seat!==2&&!target&&!reach){
        const delta=root.position.clone().sub(anchor)
        if(delta.length()>.51)root.position.copy(anchor).add(delta.setLength(.51))
      }
      const flat=ease(Math.abs(p?.face??1))
      const taps=[0,1,2,3,4].map(i=>left?0:idle*tapHeight(time+seat*1.37,i))
      h.poseRig(idle,spread,taps,20+flat*7)
      root.updateMatrixWorld(true)
      if(p&&reach>0){
        const bones=h.mesh.skeleton.bones
        const pinch=V().setFromMatrixPosition(bones[4].matrixWorld)
          .add(V().setFromMatrixPosition(bones[9].matrixWorld)).multiplyScalar(.5)
        const correction=V(p.x,p.y,p.z).sub(pinch).multiplyScalar(u)
        root.position.add(correction)
        root.updateMatrixWorld(true)
      }
      if(target||reach||h.lastPose!==innerWidth||h.lastHeight!==innerHeight){h.fitSleeve(sign);h.lastPose=reach?null:innerWidth;h.lastHeight=innerHeight}
      shade(point.set(26,50,46).applyMatrix4(root.matrixWorld),.125,.16,yaw)
      for(const i of [4,9,14,19,24]){
        point.setFromMatrixPosition(h.mesh.skeleton.bones[i].matrixWorld)
        if(point.y<.04)shade(point,.032,.035,yaw)
      }
    }
    const ready=updatePlayer(targets,dt,practice&&match)
    if(!localAvatar&&practice&&match)for(const i of [4,5])hands[i].root.visible=ready
    shadows.instanceMatrix.needsUpdate=true
  }
}

