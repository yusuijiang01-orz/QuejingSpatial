
import handBytes from '../models/webxr-hand.glb'
import {tableHands} from './table-hands.js'
import {handLayer} from './handLayer.js'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {machine,TOP} from './machine.js'
import {supportHeight} from './table.js'
export function sceneFor(canvas,theme="lake"){
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(44,1,.018,10)
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.08
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
  const table=machine(true,theme)
  table.root.position.y=-TOP;table.base.visible=false;scene.add(table.root)

  // A camera-free practice room: warm wall, restrained walnut floor and a
  // soft pool of light. It is hidden automatically when the real camera is used.
  const studio=new T.Group();studio.name='PracticeRoom';studio.visible=false;scene.add(studio)
  const wallCanvas=document.createElement('canvas');wallCanvas.width=wallCanvas.height=512
  const wc=wallCanvas.getContext('2d')
  const wallPalette=theme==='bamboo'?['#263d34','#43584b','#1d2b27']:
    theme==='amber'?['#382a2c','#5c4240','#281f24']:['#273845','#4a5961','#202a34']
  const wallGrad=wc.createLinearGradient(0,0,0,512)
  wallGrad.addColorStop(0,wallPalette[0]);wallGrad.addColorStop(.58,wallPalette[1]);wallGrad.addColorStop(1,wallPalette[2])
  wc.fillStyle=wallGrad;wc.fillRect(0,0,512,512)
  for(let x=0;x<512;x+=2){
    const v=((x*37)%17)/17
    wc.fillStyle='rgba(220,224,214,'+(v*.035)+')';wc.fillRect(x,0,1,512)
  }
  for(let x=0;x<512;x+=64){
    wc.fillStyle='rgba(7,14,20,.12)';wc.fillRect(x,0,2,512)
    wc.fillStyle='rgba(230,215,188,.045)';wc.fillRect(x+3,0,1,512)
  }
  const wallTex=new T.CanvasTexture(wallCanvas);wallTex.colorSpace=T.SRGBColorSpace
  const wall=new T.Mesh(new T.PlaneGeometry(8,4),new T.MeshStandardMaterial({map:wallTex,roughness:.97,metalness:0}))
  wall.position.set(0,1.05,-2.45);studio.add(wall)

  const floorCanvas=document.createElement('canvas');floorCanvas.width=floorCanvas.height=512
  const fc=floorCanvas.getContext('2d')
  const floorGrad=fc.createLinearGradient(0,0,0,512)
  floorGrad.addColorStop(0,'#655143');floorGrad.addColorStop(1,'#302720')
  fc.fillStyle=floorGrad;fc.fillRect(0,0,512,512)
  for(let y=0;y<512;y+=5){
    const wave=Math.sin(y*.11)*2+Math.sin(y*.037)*3
    fc.strokeStyle=y%32===0?'rgba(20,12,8,.24)':'rgba(226,190,145,.035)'
    fc.lineWidth=y%32===0?2:1;fc.beginPath();fc.moveTo(0,y+wave)
    fc.bezierCurveTo(140,y+wave+2,340,y+wave-2,512,y+wave);fc.stroke()
  }
  for(let y=0;y<512;y+=128)for(let x=(y/128%2)*64;x<512;x+=128){
    fc.strokeStyle='rgba(17,11,8,.22)';fc.lineWidth=2;fc.beginPath()
    fc.moveTo(x,y);fc.lineTo(x,y+128);fc.stroke()
  }
  const floorTex=new T.CanvasTexture(floorCanvas);floorTex.colorSpace=T.SRGBColorSpace
  floorTex.wrapS=floorTex.wrapT=T.RepeatWrapping;floorTex.repeat.set(3,3)
  const floor=new T.Mesh(new T.PlaneGeometry(8,8),new T.MeshStandardMaterial({
    map:floorTex,bumpMap:floorTex,bumpScale:.0018,roughness:.92,metalness:0
  }))
  floor.rotation.x=-Math.PI/2;floor.position.y=-.752;floor.receiveShadow=true;studio.add(floor)
  const baseboard=new T.Mesh(new T.BoxGeometry(8,.16,.055),new T.MeshStandardMaterial({color:0x30251f,roughness:.78}))
  baseboard.position.set(0,-.655,-2.405);studio.add(baseboard)
  const trim=new T.Mesh(new T.BoxGeometry(8,.018,.065),new T.MeshStandardMaterial({color:0x8a6a4b,roughness:.5,metalness:.08}))
  trim.position.set(0,-.565,-2.397);studio.add(trim)
  const slatMat=new T.MeshStandardMaterial({color:theme==='bamboo'?0x1c3029:theme==='amber'?0x302126:0x1e303c,roughness:.82})
  for(let x=-3.45;x<=3.45;x+=.48){
    const slat=new T.Mesh(new T.BoxGeometry(.012,2.75,.018),slatMat)
    slat.position.set(x,.82,-2.425);studio.add(slat)
  }
  const poolCanvas=document.createElement('canvas');poolCanvas.width=poolCanvas.height=256
  const pc=poolCanvas.getContext('2d'),pool=pc.createRadialGradient(128,128,5,128,128,126)
  pool.addColorStop(0,'rgba(255,225,184,.23)');pool.addColorStop(.42,'rgba(255,218,174,.10)');pool.addColorStop(1,'rgba(255,218,174,0)')
  pc.fillStyle=pool;pc.fillRect(0,0,256,256)
  const poolLight=new T.Mesh(new T.PlaneGeometry(3.4,3.4),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(poolCanvas),transparent:true,depthWrite:false,toneMapped:false
  }))
  poolLight.rotation.x=-Math.PI/2;poolLight.position.y=-.749;studio.add(poolLight)

  scene.add(new T.HemisphereLight(0xfff8ef,0x8a9baa,1.14))
  const fill=new T.DirectionalLight(0xdceaff,.52)
  fill.position.set(.55,.62,-.42);scene.add(fill)
  const rim=new T.DirectionalLight(0xffd8ad,.42)
  rim.position.set(.15,.48,.72);scene.add(rim)
  const key=new T.PointLight(0xffd9b2,.38,3.4)
  key.position.set(-1.05,1.55,1.25);scene.add(key)
  const sun=new T.DirectionalLight(0xfff4df,2.18)
  sun.position.set(-.4,1,.32);sun.castShadow=true
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.camera.left=-.82;sun.shadow.camera.right=.82
  sun.shadow.camera.top=.82;sun.shadow.camera.bottom=-.82
  sun.shadow.camera.near=.01;sun.shadow.camera.far=2.4
  sun.shadow.bias=-.00005;sun.shadow.normalBias=.00065
  sun.shadow.radius=2;sun.shadow.camera.updateProjectionMatrix();scene.add(sun)
  table.root.traverse(o=>{if(o.isMesh){o.receiveShadow=true;o.castShadow=true}})
  const batch=(geo,mat,n=144)=>{
    const o=new T.InstancedMesh(geo,mat,n)
    o.frustumCulled=false;scene.add(o);return o
  }
  const grainData=new Uint8Array(128*128*4)
  let grainSeed=0x51f15e
  for(let i=0;i<grainData.length;i+=4){
    grainSeed=(Math.imul(grainSeed,1664525)+1013904223)>>>0
    const v=128+Math.round(((grainSeed>>>24)-128)*.12)
    grainData[i]=grainData[i+1]=grainData[i+2]=v;grainData[i+3]=255
  }
  const tileGrain=new T.DataTexture(grainData,128,128,T.RGBAFormat)
  tileGrain.wrapS=tileGrain.wrapT=T.RepeatWrapping
  tileGrain.magFilter=T.LinearFilter;tileGrain.minFilter=T.LinearMipmapLinearFilter
  tileGrain.generateMipmaps=true;tileGrain.anisotropy=4
  tileGrain.colorSpace=T.NoColorSpace;tileGrain.needsUpdate=true
  // Porcelain has a restrained glaze: broad highlights, soft reflections and
  // fine surface relief rather than a wet, mirror-like plastic sheen.
  const ivoryMaterial=new T.MeshPhysicalMaterial({
    color:table.porcelain.color.clone(),roughness:.27,metalness:0,
    clearcoat:.22,clearcoatRoughness:.28,sheen:.025,sheenRoughness:.82,
    bumpMap:tileGrain,bumpScale:.00004
  })
  const backMaterial=new T.MeshPhysicalMaterial({
    color:table.blue.color.clone(),roughness:.31,metalness:0,
    clearcoat:.16,clearcoatRoughness:.3,bumpMap:tileGrain,bumpScale:.000032
  })
  // table.face is a MeshStandardMaterial; rebuild it as a physical material
  // so the printed face actually receives the subtle clearcoat specified here.
  const faceMaterial=new T.MeshPhysicalMaterial({
    color:table.face.color.clone(),map:table.face.map,roughness:.36,metalness:0,
    clearcoat:.11,clearcoatRoughness:.34,
    bumpMap:tileGrain,bumpScale:.000012
  })
  // Four bevel segments keep the edge highlight smooth at close viewing distance.
  const ivory=batch(new RoundedBoxGeometry(.033,.045,.016,4,.0024),ivoryMaterial)
  const back=batch(new RoundedBoxGeometry(.03296,.04496,.0076,4,.0017),backMaterial)
  ivory.castShadow=true;back.castShadow=true;ivory.receiveShadow=true;back.receiveShadow=true
  const faces=new T.PlaneGeometry(.029,.0405)
  const shift=new T.InstancedBufferAttribute(new Float32Array(288),2)
  faces.setAttribute('shift',shift)
  faceMaterial.onBeforeCompile=s=>{
    s.vertexShader='attribute vec2 shift;\n'+s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv=(vMapUv+shift)/vec2(8.,6.);')
  }
  const print=batch(faces,faceMaterial);print.castShadow=false;print.receiveShadow=true
  const shade=document.createElement('canvas');shade.width=shade.height=64
  const ctx=shade.getContext('2d'),soft=ctx.createRadialGradient(32,32,3,32,32,31)
  soft.addColorStop(0,'rgba(5,8,14,.42)')
  soft.addColorStop(.48,'rgba(5,8,14,.19)')
  soft.addColorStop(1,'rgba(5,8,14,0)')
  ctx.fillStyle=soft;ctx.fillRect(0,0,64,64)
  const shadows=batch(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(shade),transparent:true,opacity:.73,depthWrite:false,toneMapped:false
  }))
  shadows.renderOrder=1
  const obj=new T.Object3D(),m=new T.Matrix4(),tmp=new T.Matrix4(),shadowProbe={}
  const border=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:0xffdf77}))
  const outlines=[border,border.clone(),border.clone(),border.clone()]
  scene.add(...outlines)
  const halo=document.createElement('canvas')
  halo.width=128;halo.height=160
  const ink=halo.getContext('2d')
  ink.strokeStyle='#ffe797';ink.shadowColor='#ffb526';ink.shadowBlur=10;ink.lineWidth=4
  ink.beginPath();ink.roundRect(16,15,96,130,7);ink.stroke();ink.stroke()
  const glow=batch(new T.PlaneGeometry(.044,.055),new T.MeshBasicMaterial({
    map:new T.CanvasTexture(halo),transparent:true,depthWrite:false,opacity:.86
  }),14)
  const drawHands=tableHands(scene,handBytes)
  let last=0
  function draw(game,dt,rise,green){
    studio.visible=!!game.practice&&!game.inMatch
    table.base.visible=!!game.practice
    table.blue.color.set(green?0x137964:0x337eda)
    backMaterial.color.set(green?0x137964:0x337eda)
    glow.count=0;print.count=0
    for(const b of game.tiles){
      const i=b.n
      const pose=b.motionPose||game.visual(b,dt)
      obj.position.set(pose.x,pose.y-rise,pose.z)
      obj.rotation.set(pose.face*Math.PI/2,pose.turn*Math.PI/2+(pose.yaw||b.yaw||0),0,'YXZ')
      obj.scale.setScalar(1);obj.updateMatrix()
      for(const [o,d] of [[ivory,.003],[back,-.0072]]){
        o.setMatrixAt(i,m.multiplyMatrices(obj.matrix,tmp.makeTranslation(0,0,d)))
      }
      if(b.wild)glow.setMatrixAt(glow.count++,m.multiplyMatrices(obj.matrix,tmp.makeTranslation(0,0,.0114)))
      if(!b.concealed){
        const j=print.count++
        print.setMatrixAt(j,m.multiplyMatrices(obj.matrix,tmp.makeTranslation(0,0,.01105)))
        shift.setXY(j,(b.id-1)%8,5-Math.floor((b.id-1)/8))
      }
      Object.assign(shadowProbe,b,{x:pose.x,y:pose.y,z:pose.z})
      const support=supportHeight(shadowProbe,game.tiles,.085)
      const high=Math.max(0,pose.y-b.h-support)
      obj.position.set(pose.x+.002+high*.34,support+.00055,pose.z+.001-high*.27)
      obj.rotation.set(-Math.PI/2,0,0);obj.scale.set(b.w*2.75+high*.34,b.l*2.75+high*.34,1)
      obj.updateMatrix();shadows.setMatrixAt(i,obj.matrix)
    }
    for(const o of [ivory,back,print,shadows,glow])o.instanceMatrix.needsUpdate=true
    shift.needsUpdate=true
    for(const g of table.slots)g.position.y=TOP-rise
    outlines.forEach((line,i)=>{
      const b=game.selected[i]
      line.visible=!!b&&!b.motionPose&&b.owner===null&&rise===0
      if(b){line.position.set(b.x,b.y,b.z);line.scale.set(2*b.w+.001,2*b.h+.001,2*b.l+.001)}
    })
    if(last>0){
      last=Math.max(0,last-dt)
      table.dice.forEach((d,i)=>{d.rotation.set(last*last*23+d.userData.x,i*.7,last*last*18+d.userData.z,'YXZ')})
    }
    drawHands(game.handTargets||[],dt,game.practice,game.inMatch,game.skinTone)
    renderer.render(scene,camera)
  }
  function roll(){
    last=.84
    table.dice.forEach(d=>{
      const [x,z]=[[0,0],[1,0],[2,0],[3,0],[0,1],[0,-1]][Math.floor(Math.random()*6)]
      d.userData.x=x*Math.PI/2;d.userData.z=z*Math.PI/2
    })
  }
  return {camera,renderer,draw,roll,hand:handLayer(scene,camera)}
}


