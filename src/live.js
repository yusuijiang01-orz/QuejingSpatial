import {PlaneAnchor,guide} from './anchor.js'
import {Seat} from './seat.js'
import * as T from 'three'
import {AR} from 'js-aruco2'
import {Hands} from './hands.js'
import {at} from './table.js'
import {estimate,focal} from './pose.js'
import {sceneFor} from './render.js'
const $=id=>document.getElementById(id)
const video=$('cam'),canvas=$('view'),ctx=$('ui').getContext('2d'),start=$('start')
const game=new Hands(),sound=Q.createSound(),detector=new AR.Detector()
const downsample=document.createElement('canvas'),scan=downsample.getContext('2d',{willReadFrequently:true})
const touch=new Map()
game.sit()
let seat,showingHand=true,controls=true
let anchor=null,lastFrame=-1,failed=false
let rig,mode='practice',vision,loading,status='',points=[],ready=false,prev=0,lastMark=-1,lastScan=-1,seen=0
let now=0,w,h,view,green=false,began=-2,nextTip=0,tip='',pending=false,wasReady=false,trackingLostAt=0
function say(s,sec=2){tip=s;nextTip=performance.now()/1000+sec}
function stop(){
  for(const k of game.grips.keys())game.release(k,false)
  game.tracks=[];touch.clear();rig?.hand.reset()
}
function projection(f){
  const c=rig.camera
  c.userData.f=f;c.fov=2*Math.atan(h/(2*f))*180/Math.PI;c.aspect=w/h;c.updateProjectionMatrix()
}
function size(){
  w=innerWidth;h=innerHeight
  rig.renderer.setSize(w,h,false)
  const scale=Math.min(devicePixelRatio,2)
  $('ui').width=w*scale;$('ui').height=h*scale;ctx.setTransform(scale,0,0,scale,0,0)
  stop();points=[];seen=0;ready=false
  seat=new Seat(w,h)
  anchor=null;lastFrame=-1;lastMark=-1;failed=false;lastScan=-1;trackingLostAt=0
  controls=true;document.body.classList.remove('minimal')
  $('perspective').hidden=mode!=='practice'
  $('tip').textContent='';nextTip=0
  if(mode==='practice'){applyView();ready=true}
  else if(video.videoWidth){
    view=Q.cameraView(video,w,h,false);projection(focal(view.width,view.height))
    const s=(mode==='marker'?720:640)/Math.max(video.videoWidth,video.videoHeight)
    downsample.width=Math.round(video.videoWidth*s);downsample.height=Math.round(video.videoHeight*s)
  }
}
function applyView(){
  const pose=seat.camera(mode==='practice'?0:focal(view.width,view.height))
  projection(pose.f)
  setPose(pose,1)
  $('perspective').textContent=seat.zoom>1?'近看':'座位'
}
function setPose(p,k){
  rig.camera.position.lerp(p.p,k);rig.camera.quaternion.slerp(p.q,k)
}
function ray(x,y){
  const c=rig.camera,f=c.userData.f
  return {o:c.position.toArray(),d:new T.Vector3((x-w/2)/f,(h/2-y)/f,-1).applyQuaternion(c.quaternion).toArray()}
}
function sample(){
  const {width:a,height:b}=downsample
  scan.drawImage(video,0,0,a,b)
  return scan.getImageData(0,0,a,b)
}
function place(corners,side){
  try{
    anchor=new PlaneAnchor(sample(),corners,side)
    seen=0;lastFrame=-1;failed=false;nextTip=0
  }catch(e){
    anchor=null;points=[];say(e.message,3)
  }
}
function lost(){
  if(!trackingLostAt)trackingLostAt=now
  failed=true
  // Keep the last measured pose through brief hand occlusion and camera shake.
  if(now-trackingLostAt>1.35){
    if(ready)stop()
    seen=0;ready=false
  }
}
function track(){
  if(mode!=='marker'&&!anchor)return
  if(now-lastScan<.033)return
  if(video.currentTime===lastFrame){
    if(now-lastMark>.24)lost()
    return
  }
  lastFrame=video.currentTime;lastScan=now
  const image=sample()
  let pose
  if(mode==='marker'){
    const m=detector.detect(image).find(m=>m.id===23&&m.hammingDistance<=2)
    if(m){
      pose=estimate(m.corners,image.width,image.height,.16,.151)
      if(pose?.error>3)pose=null
    }
  }else pose=anchor.track(image)
  if(!pose){lost();return}
  // Never recenter on the viewer. Respond immediately to deliberate motion,
  // filter only tiny variations in absolute measurements.
  if(seen&&seat.raw){
    const dist=pose.p.distanceTo(seat.raw.p)
    const rad=pose.q.angleTo(seat.raw.q)
    const k=T.MathUtils.clamp(Math.max(dist*65,rad*75),.32,1)
    pose.p=seat.raw.p.clone().lerp(pose.p,k)
    pose.q=seat.raw.q.clone().slerp(pose.q,k)
  }
  seat.register(pose)
  if(!ready){applyView();seen++;ready=seen>=2}
  else {
    const dt=Math.max(.001,now-lastMark)
    const alpha=1-Math.exp(-dt*13)
    rig.camera.position.lerp(pose.p,alpha)
    rig.camera.quaternion.slerp(pose.q,alpha)
  }
  lastMark=now;trackingLostAt=0
  if(ready)failed=false
}
function targetGuide(){
  const c=guide(downsample.width,downsample.height)
  return c.map(p=>view.point({x:p.x/downsample.width,y:p.y/downsample.height}))
}
$('lock').onclick=()=>{
  if(ready)return
  if(anchor){anchor=null;points=[];failed=false;return}
  if(mode==='manual'){points=[];return}
  if(mode==='seat'&&video.readyState>=2)place(guide(downsample.width,downsample.height),.68)
}
async function hands(){
  if(vision||loading)return
  status='正在载入双手识别'
  loading=true
  try{
    vision=await Q.createVision(n=>{status='双手识别 '+n+'%'},2)
    status=''
  }catch(e){status='手势载入失败 · 可触屏';console.error(e)}
  finally{loading=false}
}
// Fit camera depth to MediaPipe's relative metric joints. This is a scale estimate, not a measured depth map.
function depthFit(p,world,f){
  if(!world||world.length!==21)return
  let num=0,den=0
  for(const [i,j] of [[0,5],[0,9],[0,17],[5,17],[5,9],[9,17],[0,13]]){
    for(const key of ['x','y']){
      const middle=key==='x'?w/2:h/2
      const a=(p[i][key]-middle)/f,b=(p[j][key]-middle)/f
      num+=(a-b)*(world[i][key]-world[j][key]-a*world[i].z+b*world[j].z)
      den+=(a-b)**2
    }
  }
  const z=num/den
  if(z>.11&&z<2.4)return world.map(q=>z+q.z)
}
function observe(){
  const values=vision.sample(video,view,now*1000)
  if(!values)return
  game.observe(values.map(v=>{
    const p=v.points.map(pt=>({...view.point(pt),z:pt.z*view.width}))
    return {p,r:p.map(pt=>ray(pt.x,pt.y)),side:v.side,estimated:depthFit(p,v.world,rig.camera.userData.f)}
  }),now)
  if(showingHand)rig.hand.capture(video,view,w,h,game.tracks,now,false)
}
function closeCamera(){
  video.srcObject?.getTracks().forEach(t=>t.stop())
  video.srcObject=null;video.style.visibility='hidden';view=null
}
async function enter(which){
  if(pending)return
  sound.unlock();$('error').textContent=''
  if(which==='practice'){
    closeCamera();mode=which;size();start.close();return
  }
  pending=true
  try{
    if(!navigator.mediaDevices?.getUserMedia)throw Error('请用 Safari 打开 HTTPS 网页')
    if(!video.srcObject||video.srcObject.getVideoTracks()[0]?.readyState!=='live'){
      video.srcObject=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}},audio:false})
    }
    await video.play()
    mode=which;video.style.visibility='visible';size();start.close();hands()
  }catch(e){
    closeCamera();mode='practice';size()
    $('error').textContent=e.name==='NotAllowedError'?'相机未获允许，请在 Safari 的网站设置中允许摄像头。':'无法打开相机 · '+e.message
  }finally{pending=false}
}
function dot(p,color,r){
  ctx.beginPath();ctx.arc(p.x,p.y,r,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.stroke()
}
function hint(){
  document.body.classList.toggle('calibrating',!ready&&mode==='manual')
  const paused=start.open||$('guide').open
  const label=mode==='practice'?'触屏练习':mode==='marker'?'定位卡':'桌面跟踪'
  $('lock').hidden=ready||mode==='marker'||mode==='practice'||!!anchor&&!failed
  $('lock').textContent=anchor?'重新定位':mode==='manual'?'重选四角':'固定在这里'
  document.body.classList.toggle('placing',!ready)
  let text=mode==='practice'?'点牌选中 · 拖动叠牌 · 点中央摇骰':status||'捏合抓牌 · 转腕翻牌或立牌'
  if(!ready&&mode==='seat'&&!anchor&&view){
    text='把虚线框对准有纹理的水平桌面，手先移开'
    ctx.save();ctx.beginPath()
    targetGuide().forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y))
    ctx.closePath();ctx.fillStyle='#72ffda1c';ctx.fill()
    ctx.strokeStyle='#b9ffea';ctx.setLineDash([7,5]);ctx.lineWidth=2;ctx.stroke();ctx.restore()
  }else if(!ready&&mode==='manual'&&!anchor){
    text='点选方形桌面的'+['左上角','右上角','右下角','左下角'][points.length]+'　'+(points.length+1)+'/4'
    for(const p of points)dot(p,'#f9cd7a',7)
  }else if(!ready)text=mode==='marker'?'请对准桌面中心的定位卡，露出四角':failed?'跟踪暂失 · 正在保留上次位置':'正在确认桌面'
  const holding=[...game.grips.values()]
  const docking=holding.some(g=>g.dock)
  $('stand').classList.toggle('dock',docking)
  $('out').disabled=!ready||holding.length>1||(holding[0]?.group.length??game.selected.length)!==1
  for(const id of ['one','four'])$(id).disabled=!!holding.length
  $('tip').textContent=!ready&&failed?text:docking?'松手摆到面前':now<nextTip?tip:(!ready||status&&mode!=='practice'?text:'')
  document.body.classList.toggle('playing',ready&&!paused)
  const n=[...game.grips.values()].reduce((s,g)=>s+g.group.length,0)
  $('state').textContent=label+' · '+(!ready?'定位中':n?'手持 '+n+' 张':mode==='practice'?'已抓 '+game.count+' 次':game.tracks.length+' 只手')
  if(!paused)for(const t of game.tracks)if(t.target&&!t.pinched&&now-t.time<.14){
    const eligible=!game.four||game.quartet(t.target).length===4
    dot(t.cursor,eligible?'#ffcd60':'#f59386',6)
  }
}
function frame(time){
  now=time/1000
  const dt=Math.min(.07,now-prev);prev=now
  ctx.clearRect(0,0,w,h)
  const blocked=start.open||$('guide').open
  if(mode!=='practice'&&video.readyState>=2&&view&&!blocked){
    track()
    if(ready&&vision&&trackingLostAt===0&&now-began>.8){
      try{observe()}catch(e){vision.close();vision=null;status='识别暂停 · 重新定位可重试';console.warn(e)}
    }
  }
  if(mode!=='practice'&&video.readyState<2&&ready)lost()
  if(game.note){say(game.note,1.2);game.note=''}
  game.expire(now);game.step(dt)
  if(game.sound){sound.play(game.sound);game.sound=''}
  if(ready){
    rig.hand.expire(game.tracks,now)
    rig.draw(game,dt,.055*(1-T.MathUtils.smoothstep(now-began,0,.8)),green)
  }else if(wasReady)rig.renderer.clear()
  wasReady=ready
  hint();requestAnimationFrame(frame)
}
function calibrate(p){
  if(anchor||!view)return
  points.push(p)
  if(points.length===4){
    const source=points.map(q=>({
      x:((q.x-w/2)/view.width+.5)*downsample.width,
      y:((q.y-h/2)/view.height+.5)*downsample.height
    }))
    place(source,.964)
  }
}
canvas.onpointerdown=e=>{
  sound.unlock()
  const p={x:e.clientX,y:e.clientY}
  if(!ready){if(mode==='manual')calibrate(p);return}
  if(now-began<.8)return
  const key='tap'+e.pointerId,r=ray(p.x,p.y),q=at(r,.012)
  if(q&&Math.hypot(q.x,q.z)<.078){rig.roll();sound.play('hit');return}
  if(game.grab(key,r)){
    canvas.setPointerCapture(e.pointerId);touch.set(e.pointerId,{key,...p})
  }else if(!game.note&&!game.pick(r)){
    controls=!controls;document.body.classList.toggle('minimal',!controls)
  }
}
canvas.onpointermove=e=>{
  const t=touch.get(e.pointerId)
  if(t)game.move(t.key,ray(e.clientX,e.clientY))
}
function release(e){
  const t=touch.get(e.pointerId)
  if(!t)return
  touch.delete(e.pointerId)
  const g=game.grips.get(t.key)
  if(g&&e.type==='pointerup'&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>8){
    game.move(t.key,ray(e.clientX,e.clientY));game.carry(g,.016,true)
  }
  game.release(t.key,e.type==='pointerup')
}
canvas.onpointerup=canvas.onlostpointercapture=canvas.onpointercancel=release
$('setup').onclick=()=>{stop();start.showModal()}
$('help').onclick=()=>{stop();$('guide').showModal()}
$('back').onclick=()=>$('guide').close()
$('perspective').onclick=()=>{
  if(!ready||mode!=='practice')return
  stop()
  seat.zoom=seat.zoom===1?1.16:1
  applyView()
}
$('matte').onclick=()=>{
  showingHand=!showingHand;rig.hand.reset()
  $('matte').textContent=showingHand?'手部遮挡已开':'手部遮挡已关'
}
for(const id of ['seat','marker','manual','practice'])$(id).onclick=()=>enter(id)
function gripUI(){
  $('one').setAttribute('aria-pressed',String(!game.four))
  $('four').setAttribute('aria-pressed',String(game.four))
}
$('one').onclick=()=>{game.choose(false);gripUI()}
$('four').onclick=()=>{game.choose(true);gripUI()}
for(const id of ['flip','stand','out'])$(id).onclick=()=>{if(ready)game.action(id)}
$('audio').onclick=()=>{$('audio').textContent=sound.toggle()?'音效开':'音效关'}
$('deal').onclick=()=>{
  if(!ready||now-began<.8)return
  stop()
  if($('deal').textContent==='发牌'){game.sit();$('deal').textContent='洗牌'}
  else {game.reset();green=!green;$('deal').textContent='发牌'}
  began=now;sound.play('hit')
  gripUI()
}
addEventListener('resize',()=>{if(rig)size()})
video.onresize=()=>{if(mode!=='practice')size()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();if(mode!=='practice'&&ready)lost()}else if(video.srcObject)video.play().catch(()=>$('setup').click())})
addEventListener('pagehide',()=>{stop();closeCamera();vision?.close();vision=null})
addEventListener('pageshow',e=>{if(e.persisted)enter('practice')})
try{
  rig=sceneFor(canvas);size();requestAnimationFrame(frame);start.showModal()
}catch(e){$('state').textContent='无法启动 3D，请启用 WebGL';console.error(e)}
