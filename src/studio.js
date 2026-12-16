import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {machine,TOP,BASE} from './machine.js';
const $=id=>document.getElementById(id),canvas=$('viewport'),guide=$('guide');
const canAR=$('ar').relList.supports?.('ar');
let short=false,renderMode=()=>{},deck='';
function selectAsset(){
  const src='models/'+(short?'Tabletop':'Floor')+deck+'.usdz';
  $('ar').href=src+'#allowsContentScaling=0';
  $('download').href=src;$('download').textContent='下载'+(short?'桌面':'落地')+'款 USDZ 模型';
}
function variant(flag){
  short=flag;
  $('floor').setAttribute('aria-pressed',String(!flag));
  $('desk').setAttribute('aria-pressed',String(flag));
  selectAsset();
  renderMode();
}
$('floor').onclick=()=>variant(false);$('desk').onclick=()=>variant(true);
$('help').onclick=()=>guide.showModal();
guide.onclick=e=>{if(e.target===guide&&e.clientX<guide.getBoundingClientRect().left)guide.close()};
$('ar').onclick=e=>{
  if(!canAR&&!/iP(hone|ad|od)/.test(navigator.userAgent)){
    e.preventDefault();guide.showModal()
  }
};
function start(){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:false});
 renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.96;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,1,.025,18);
 const controls=new OrbitControls(cam,canvas);
 controls.enablePan=false;controls.maxPolarAngle=Math.PI*.496;controls.minPolarAngle=.025;
 controls.rotateSpeed=.72;controls.zoomSpeed=.83;controls.minDistance=.28;controls.maxDistance=7;
 const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
 scene.environment=pmrem.fromScene(room,.03).texture;scene.environmentIntensity=.52;room.dispose();pmrem.dispose();
 const sun=new T.DirectionalLight(0xfff6e8,2.14);sun.position.set(-1.05,3.85,.99);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-1.05,right:1.05,bottom:-1,top:1.4,near:.1,far:8});
 sun.shadow.mapSize.set(2048,2048);sun.shadow.normalBias=.00075;sun.shadow.bias=-.00017;
 scene.add(sun,new T.HemisphereLight(0xe8f1ff,0xfff4ea,.92));
 const stage=machine(),{root,base,panel,dice,walls,hands,slots,blue}=stage,full=stage.fullWalls();
 scene.add(root);
 const floor=new T.Mesh(new T.PlaneGeometry(8,8),new T.ShadowMaterial({color:0x2b466c,opacity:.115}));
 floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
 const map=document.createElement('canvas');map.width=map.height=128;
 const c=map.getContext('2d'),grad=c.createRadialGradient(64,64,0,64,64,64);
 grad.addColorStop(0,'#152740b0');grad.addColorStop(.45,'#1a365664');grad.addColorStop(1,'#21377600');c.fillStyle=grad;c.fillRect(0,0,128,128);
 const shade=new T.Mesh(new T.PlaneGeometry(1.72,1.72),new T.MeshBasicMaterial({map:new T.CanvasTexture(map),transparent:true,depthWrite:false,opacity:.36}));
 shade.rotation.x=-Math.PI/2;shade.position.y=.0003;scene.add(shade);
 const feet=[];
 for(let x of [-.324,.324])for(let z of [-.324,.324]){
  let f=shade.clone();f.scale.setScalar(.121);f.position.set(x,.0006,z);feet.push(f);scene.add(f)
 }
 let closeUp=false,dirty=true,timer,raise=0,rolling=0,green=false,loaded=false;
 const sound=Q.createSound(),normal='拖动旋转 · 双指或滚轮缩放';
 function hint(s,ms=0){clearTimeout(timer);$('hint').textContent=s;if(ms)timer=setTimeout(()=>$('hint').textContent=normal,ms)}
 function invalidate(){dirty=true}
 controls.addEventListener('change',invalidate);
 function frame(){
  let w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  renderer.setSize(w,h,false);cam.aspect=w/h;cam.clearViewOffset();cam.updateProjectionMatrix();
  let top=document.querySelector('.switch').getBoundingClientRect().bottom,
      bottom=$('hint').getBoundingClientRect().top;
  const centerY=closeUp?TOP-(short?BASE:0):short?.091:.445;
  const target=new T.Vector3(0,centerY,0),dir=new T.Vector3(.68,closeUp?1.05:short?.73:.63,1).normalize();
  const pts=[];
  for(let x of [-1,1])for(let z of [-1,1]){
    for(let y of (closeUp?[TOP,.795]:[.61,.795]))pts.push(new T.Vector3(.475*x,y-(short?BASE:0),.475*z));
    if(!short&&!closeUp)pts.push(new T.Vector3(.37*x,0,.37*z))
  }
  let distance=1,low=1,high=6,minY,maxY;
  for(let i=0;i<18;i++){
    distance=(low+high)/2;cam.position.copy(target).addScaledVector(dir,distance);cam.lookAt(target);cam.updateMatrixWorld();
    const p=pts.map(v=>v.clone().project(cam));
    minY=Math.min(...p.map(v=>v.y));maxY=Math.max(...p.map(v=>v.y));
    if(Math.max(...p.map(v=>Math.abs(v.x)))>(w<650?.953:.885)||(maxY-minY)*h/2>(bottom-top)*.947)low=distance;
    else high=distance;
  }
  cam.setViewOffset(w,h,0,(h-top-bottom)/2-(minY+maxY)*h/4,w,h);
  controls.target.copy(target);controls.update();invalidate();
 }
 renderMode=()=>{
   closeUp=false;base.visible=!short;feet.forEach(o=>o.visible=!short);
   root.position.y=short?-BASE:0;shade.material.opacity=short?.68:.36;
   frame();
 };
 function rest(){
  deck=loaded?(green?'Green':'Blue'):'';selectAsset();
  panel.position.y=TOP;dice.forEach(d=>d.position.y=TOP+.016);
  for(let i=0;i<4;i++){
   walls[i].visible=hands[i].visible=!loaded;full[i].visible=loaded;
   for(const g of [walls[i],hands[i],full[i],slots[i]])g.position.y=TOP;
   hands[i].scale.setScalar(1);slots[i].visible=true;
  }
  $('lift').disabled=$('roll').disabled=false;invalidate()
 }
 $('reset').onclick=()=>{
  closeUp=false;raise=rolling=0;loaded=green=false;blue.color.setHex(0x2b60bc);rest();frame();hint(normal);
 };
 canvas.addEventListener('dblclick',()=>{closeUp=!closeUp;frame()});
 const diceFaces=[-Math.PI/2,0,0,0,Math.PI,Math.PI/2],rz=[0,0,Math.PI/2,-Math.PI/2,0,0];
 function roll(){
  if(raise||rolling)return;
  sound.unlock();sound.play('hit');rolling=performance.now();$('lift').disabled=$('roll').disabled=true;
  dice.forEach(d=>{d.userData.number=Math.floor(Math.random()*6);d.userData.yaw=Math.random()*.8-.4});
  hint('摇骰中…')
 }
 $('roll').onclick=roll;
 $('lift').onclick=()=>{
  if(raise||rolling)return;
  sound.unlock();sound.play('grab');raise=performance.now();$('roll').disabled=$('lift').disabled=true;
  hint('收牌中…')
 };
 const ray=new T.Raycaster();let tap;
 canvas.addEventListener('pointerdown',e=>{tap=e.isPrimary?[e.clientX,e.clientY]:null});
 canvas.addEventListener('pointerup',e=>{
  if(!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>7)return;
  ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cam);
  if(ray.intersectObject(panel,true).length)roll();
 });
 const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
 let then=0;
 function tick(now){
  if(rolling){
   let t=Math.min(1,(now-rolling)/1150),s=1-(1-t)**2;
   dice.forEach((d,i)=>{
    let n=d.userData.number;
    d.position.y=TOP+.016+.014*Math.abs(Math.sin(5*Math.PI*t))*(1-t);
    d.rotation.set(diceFaces[n]+(1-s)*Math.PI*6,d.userData.yaw+(1-s)*Math.PI*4,rz[n]+(1-s)*Math.PI*(i?-4:4),'YXZ');
   });
   if(now-then>112){sound.play('hit');then=now}
   if(t===1){
    rolling=0;rest();const [a,b]=dice.map(d=>d.userData.number+1);
    hint('骰点  '+a+' + '+b+' = '+(a+b),4200)
   }
   dirty=true;
  }
  if(raise){
   const t=(now-raise)*.001,up=.065*(ease(t/.48)-ease((t-1.1)/.46));
   panel.position.y=TOP+up;dice.forEach(d=>d.position.y=TOP+.016+up);
   for(let i=0;i<4;i++){
    const old=loaded?full[i]:walls[i],s=ease((t-.36)/.78);
    if(t<1.18){
      old.position.y=TOP-.062*s;
      hands[i].scale.setScalar(Math.max(.001,1-s));
      slots[i].position.y=TOP-.062*s;
    }else{
      if(walls[i].visible||full[i].position.y<TOP-.055&&i===0&&t<1.6)hint('机内换牌中…');
      walls[i].visible=hands[i].visible=false;full[i].visible=true;
      blue.color.setHex(!green?0x087e60:0x2b60bc);
      const dy=-.058*(1-ease((t-1.76-i*.045)/.88));
      slots[i].position.y=full[i].position.y=TOP+dy;slots[i].visible=true;
    }
   }
   if(t>1.76&&t<2.7){hint('四面升牌中…');if(now-then>190){sound.play('hit');then=now}}
   if(t>=2.82){raise=0;green=!green;loaded=true;rest();sound.play('drop');hint((green?'绿':'蓝')+'背 · 四面各 18 墩，共 144 张',4200)}
   dirty=true;
  }
  if(dirty){renderer.render(scene,cam);dirty=false}
  requestAnimationFrame(tick)
 }
 rest();renderMode();$('loading').hidden=true;
 window.addEventListener('resize',frame);requestAnimationFrame(tick);
}
try{start()}catch(e){console.error(e);$('loading').textContent='三维预览需要 WebGL 2，可直接打开实景模型';$('roll').disabled=$('lift').disabled=true}

