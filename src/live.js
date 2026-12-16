import {PlaneAnchor,guide} from './anchor.js'
import {Seat} from './seat.js'
import * as T from 'three'
import {AR} from 'js-aruco2'
import {Hands} from './hands.js'
import {at} from './table.js'
import {estimate,focal} from './pose.js'
import {sceneFor} from './render.js'
import {LongyanMatch} from './longyan-match.js'
import {tileName} from './longyan-rules.js'
const $=id=>document.getElementById(id)
const video=$('cam'),canvas=$('view'),ctx=$('ui').getContext('2d'),start=$('start')
const game=new Hands(),sound=Q.createSound(),detector=new AR.Detector()
const downsample=document.createElement('canvas'),scan=downsample.getContext('2d',{willReadFrequently:true})
const touch=new Map()
game.sit()
let seat,showingHand=true,controls=true
let match=null,matchMode=false,matchTimer=null,matchTiles=new Map(),matchModeChoice='half'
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
  if(matchMode&&match)syncMatchToTable()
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
  if(!matchMode)game.observe(values.map(v=>{
    const p=v.points.map(pt=>({...view.point(pt),z:pt.z*view.width}))
    return {p,r:p.map(pt=>ray(pt.x,pt.y)),side:v.side,estimated:depthFit(p,v.world,rig.camera.userData.f)}
  }),now)
  else game.tracks=values.slice(0,2).map(v=>{
    const p=v.points.map(pt=>({...view.point(pt),z:pt.z*view.width}))
    const span=(Math.hypot(p[0].x-p[9].x,p[0].y-p[9].y)+Math.hypot(p[5].x-p[17].x,p[5].y-p[17].y))/2
    return {p,side:v.side,span,time:now,pinched:false,target:null,cursor:{x:(p[4].x+p[8].x)/2,y:(p[4].y+p[8].y)/2}}
  })
  if(showingHand)rig.hand.capture(video,view,w,h,game.tracks,now,false)
}
function closeCamera(){
  video.srcObject?.getTracks().forEach(t=>t.stop())
  video.srcObject=null;video.style.visibility='hidden';view=null
}
function phaseLabel(){
  if(!match)return ''
  const g=match.game
  if(g.phase==='opening-claim')return '开局判定'
  if(g.phase==='draw')return g.turn===match.humanSeat?'等待摸牌':'AI 摸牌'
  if(g.phase==='discard')return g.turn===match.humanSeat?'你的回合':'AI 出牌'
  if(g.phase==='claim')return '碰杠判定'
  if(g.phase==='rob-kong')return '抢杠判定'
  if(g.phase==='finished')return g.winner==null?'流局':'本局结束'
  return g.phase
}
function setMatchTile(b,tile,x,z,y,turn=0,pose=0,meta=null){
  b.id=tile;b.x=x;b.z=z;b.y=y;b.turn=turn;b.face=pose
  b.h=pose===0?.0225:.011
  b.w=turn%2?(pose===0?.011:.0225):.0165
  b.l=turn%2?.0165:(pose===0?.011:.0225)
  b.vx=b.vy=b.vz=0;b.owner=null;b.transition=null
  if(meta)matchTiles.set(b.n,meta)
}
function syncMatchToTable(){
  if(!match?.game)return
  const g=match.game, pool=game.tiles.slice().sort((a,b)=>a.n-b.n)
  matchTiles.clear();let cursor=0
  const put=(tile,x,z,y,turn=0,pose=0,meta=null)=>{
    const b=pool[cursor++]
    if(b)setMatchTile(b,tile,x,z,y,turn,pose,meta)
    return b
  }
  const positions=[
    (i,n)=>({x:(i-(n-1)/2)*.034+(n===14&&i===n-1?.012:0),z:.39,y:.0233,turn:0,pose:0}),
    (i,n)=>({x:.39,z:-(i-(n-1)/2)*.034,y:.0118,turn:1,pose:1}),
    (i,n)=>({x:-(i-(n-1)/2)*.034,z:-.39,y:.0118,turn:2,pose:1}),
    (i,n)=>({x:-.39,z:(i-(n-1)/2)*.034,y:.0118,turn:3,pose:1})
  ]
  for(const player of g.players){
    const pos=positions[player.seat]
    player.hand.forEach((tile,i)=>{const p=pos(i,player.hand.length);put(tile,p.x,p.z,p.y,p.turn,p.pose,{zone:'hand',seat:player.seat,tile})})
  }
  for(const player of g.players){
    const seat=player.seat, turn=seat
    player.discards.forEach((tile,i)=>{
      const row=Math.floor(i/6),col=i%6;let x,z
      if(seat===0){x=(col-2.5)*.034;z=.12+row*.034}
      else if(seat===2){x=(2.5-col)*.034;z=-.12-row*.034}
      else if(seat===1){x=.12+row*.034;z=(2.5-col)*.034}
      else{x=-.12-row*.034;z=(col-2.5)*.034}
      put(tile,x,z,.0233,turn,0,{zone:'discard',seat,tile})
    })
  }
  for(const player of g.players){
    player.melds.forEach((meld,meldIndex)=>{
      const count=meld.type==='pong'?3:4
      for(let i=0;i<count;i++){
        let x,z,turn=player.seat
        if(player.seat===0){x=-.30+meldIndex*.14+i*.034;z=.33}
        else if(player.seat===2){x=.30-meldIndex*.14-i*.034;z=-.33}
        else if(player.seat===1){x=.33;z=.30-meldIndex*.14-i*.034}
        else{x=-.33;z=-.30+meldIndex*.14+i*.034}
        put(meld.tile,x,z,.0233,turn,0,{zone:'meld',seat:player.seat,tile:meld.tile})
      }
    })
  }
  for(const player of g.players){
    player.flowers.forEach((tile,i)=>{
      let x,z
      if(player.seat===0){x=.31;z=.37-i*.024}
      else if(player.seat===2){x=-.31;z=-.37+i*.024}
      else if(player.seat===1){x=.37-i*.024;z=-.31}
      else{x=-.37+i*.024;z=.31}
      put(tile,x,z,.0233,player.seat,0,{zone:'flower',seat:player.seat,tile})
    })
  }
  const goldTiles=[]
  g.goldIndicators.forEach((tile,i)=>{const b=put(tile,(i-(g.goldIndicators.length-1)/2)*.036,0,.047,0,0,{zone:'gold',tile});if(b)goldTiles.push(b)})
  if(g.pendingKong)put(g.pendingKong.tile,.055,0,.0233,0,0,{zone:'pending-kong',tile:g.pendingKong.tile})
  const wall=g.wall,perSide=Math.ceil(wall.length/4),slots=Math.ceil(perSide/2)
  wall.forEach((tile,i)=>{
    const side=Math.min(3,Math.floor(i/Math.max(1,perSide)))
    const local=i-side*perSide,slot=Math.floor(local/2),layer=local%2
    const offset=(slot-(slots-1)/2)*.034;let x,z,turn
    if(side===0){x=offset;z=-.272;turn=2}
    else if(side===1){x=.272;z=-offset;turn=1}
    else if(side===2){x=-offset;z=.272;turn=0}
    else{x=-.272;z=offset;turn=3}
    put(tile,x,z,.0118+layer*.022,turn,1,{zone:'wall',tile})
  })
  game.grips.clear();game.tracks=[];game.selected=goldTiles
  game.four=false;game.note='';game.sound='';game.idle=true
  if(cursor!==144)console.warn('龙岩麻将牌面映射数量异常',cursor,'/ 144')
}
function refreshMatchUI(){
  if(!match)return
  const s=match.snapshot(),names=['东','南','西','北']
  $('mahjong-score').textContent='第'+s.round+'局　'+s.totalScores.map((score,i)=>names[i]+(i===s.dealer?'庄':'家')+' '+score).join('　')+'　牌墙 '+s.wallCount+'　金 '+(s.goldFaces||[]).map(tileName).join('/')
  let message=s.message||''
  if(s.phase==='discard'&&s.turn===s.humanSeat)message+=' · 点击面前的牌打出'
  else if(s.phase==='draw'&&s.turn===s.humanSeat)message+=' · 请摸牌'
  else if(s.phase==='finished')message+=(s.winner==null?' · 流局':' · '+names[s.winner]+'家获胜 '+(s.winSettlement?.multiplier??'')+'倍')
  $('mahjong-message').textContent=message
  $('mahjong-start').hidden=!!matchMode
  $('mode-half').hidden=!!matchMode;$('mode-full').hidden=!!matchMode
  $('mahjong-draw').hidden=!(s.phase==='draw'&&s.turn===s.humanSeat)
  $('mahjong-win').hidden=!(s.humanWin||['opening-claim','rob-kong'].includes(s.pendingPrompt))
  $('mahjong-win').textContent=s.pendingPrompt==='opening-claim'?'抢金 / 胡牌':s.pendingPrompt==='rob-kong'?'抢杠胡':'自摸'
  $('mahjong-pong').hidden=!(s.pendingPrompt==='claim'&&s.humanClaim?.pong)
  $('mahjong-kong').hidden=!(s.pendingPrompt==='claim'&&s.humanClaim?.kong)&&!s.humanKongs.length
  $('mahjong-pass').hidden=!['opening-claim','claim','rob-kong'].includes(s.pendingPrompt)
  $('mahjong-next').hidden=s.phase!=='finished'
  const menu=$('mahjong-kong-menu');menu.replaceChildren();menu.hidden=true
  $('mahjong-help').textContent=match.mode==='half'
    ?'半自摸：可碰杠、可抢杠胡；抢杠胡暂按2倍，杠/花分待确认。'
    :'全自摸：两张不同金，只能暗杠和自摸；4/5/6金倒暂按4/8/16倍，杠/花分待确认。'
}
function scheduleMatchAI(delay=360){
  if(matchTimer)clearTimeout(matchTimer)
  if(!ready||start.open||$('guide').open||!matchMode||!match||match.game.phase==='finished'||match.pendingPrompt)return
  if(['draw','discard'].includes(match.game.phase)&&match.game.turn===match.humanSeat)return
  matchTimer=setTimeout(()=>{
    matchTimer=null
    if(!ready||start.open||$('guide').open||!matchMode||!match)return
    const action=match.stepAI()
    syncMatchToTable();refreshMatchUI()
    if(action!=='human-input'&&match.game.phase!=='finished'&&!match.pendingPrompt)scheduleMatchAI(action==='ai-draw'?520:360)
  },delay)
}
function startLongyanMatch(){
  if(!ready){$('mahjong-message').textContent='请先完成实景定位，或选择触屏练习模式。';return}
  if(matchTimer)clearTimeout(matchTimer)
  matchMode=true;match=new LongyanMatch({mode:matchModeChoice,humanSeat:0});match.start()
  stop();began=now;document.body.classList.add('mahjong-playing')
  syncMatchToTable();refreshMatchUI();scheduleMatchAI(420)
}
function exitLongyanMatch(){
  if(matchTimer)clearTimeout(matchTimer)
  matchTimer=null;match=null;matchMode=false;matchTiles.clear()
  document.body.classList.remove('mahjong-playing');$('mahjong-panel').hidden=true
  $('mahjong-start').hidden=false;$('mode-half').hidden=false;$('mode-full').hidden=false
  for(const id of ['mahjong-draw','mahjong-win','mahjong-pong','mahjong-kong','mahjong-pass','mahjong-next'])$(id).hidden=true
  $('mahjong-kong-menu').hidden=true
  game.sit();game.idle=false;$('deal').textContent='洗牌';began=now;gripUI()
}
function handleMatchTap(r){
  const picked=game.pick(r,0)
  if(!picked)return
  const meta=matchTiles.get(picked.n)
  if(meta?.zone==='hand'&&meta.seat===match.humanSeat){
    if(match.humanDiscard(meta.tile)){syncMatchToTable();refreshMatchUI();scheduleMatchAI(420)}
    else $('mahjong-message').textContent=match.game.isWild(meta.tile)?'金牌或白板不能直接打出。':'现在不能打出这张牌。'
  }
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
  if(matchMode&&match){
    document.body.classList.add('mahjong-playing')
    const g=match.game
    $('lock').hidden=true;$('out').disabled=true;$('one').disabled=true;$('four').disabled=true
    $('tip').textContent=g.phase==='discard'&&g.turn===match.humanSeat?'点击面前的麻将牌打出':g.phase==='draw'&&g.turn===match.humanSeat?'点击「摸牌」':match.message||phaseLabel()
    $('state').textContent='龙岩麻将 · '+phaseLabel()+' · 牌墙 '+g.wall.length
    document.body.classList.toggle('playing',ready&&!paused)
    return
  }
  document.body.classList.remove('mahjong-playing')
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
  hint()
  if(matchMode&&match&&ready&&!matchTimer&&!match.pendingPrompt&&match.game.phase!=='finished'&&
     (!['draw','discard'].includes(match.game.phase)||match.game.turn!==match.humanSeat))scheduleMatchAI(260)
  requestAnimationFrame(frame)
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
  const key='tap'+e.pointerId,r=ray(p.x,p.y)
  if(matchMode){handleMatchTap(r);return}
  const q=at(r,.012)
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
$('guide').addEventListener('close',()=>scheduleMatchAI(260))
$('start').addEventListener('close',()=>scheduleMatchAI(260))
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
$('mahjong').onclick=()=>{$('mahjong-panel').hidden=!$('mahjong-panel').hidden}
$('mahjong-hide').onclick=()=>$('mahjong-panel').hidden=true
$('mode-half').onclick=()=>{matchModeChoice='half';$('mode-half').setAttribute('aria-pressed','true');$('mode-full').setAttribute('aria-pressed','false')}
$('mode-full').onclick=()=>{matchModeChoice='full';$('mode-full').setAttribute('aria-pressed','true');$('mode-half').setAttribute('aria-pressed','false')}
$('mahjong-start').onclick=startLongyanMatch
$('mahjong-exit').onclick=exitLongyanMatch
$('mahjong-draw').onclick=()=>{
  if(match)match.humanDraw()
  syncMatchToTable();refreshMatchUI()
}
$('mahjong-win').onclick=()=>{
  if(!match)return
  if(match.pendingPrompt==='opening-claim')match.humanOpeningWin()
  else if(match.pendingPrompt==='rob-kong')match.humanRobKong()
  else match.humanSelfDraw()
  syncMatchToTable();refreshMatchUI()
}
$('mahjong-pong').onclick=()=>{
  if(match?.humanPong()){syncMatchToTable();refreshMatchUI()}
}
$('mahjong-pass').onclick=()=>{
  if(match?.humanPass()){syncMatchToTable();refreshMatchUI();scheduleMatchAI(280)}
}
$('mahjong-kong').onclick=()=>{
  if(!match)return
  if(match.pendingPrompt==='claim'){
    if(match.humanKongFromDiscard()){syncMatchToTable();refreshMatchUI()}
    return
  }
  const options=match.humanKongOptions()
  if(options.length===1){
    const option=options[0]
    if(option.type==='concealed')match.humanConcealedKong(option.tile)
    else match.humanAddedKong(option.tile)
    syncMatchToTable();refreshMatchUI();scheduleMatchAI(320)
  }else if(options.length>1){
    const menu=$('mahjong-kong-menu');menu.replaceChildren();menu.hidden=false
    for(const option of options){
      const button=document.createElement('button')
      button.textContent=(option.type==='concealed'?'暗杠 ':'补杠 ')+option.tile
      button.onclick=()=>{
        if(option.type==='concealed')match.humanConcealedKong(option.tile)
        else match.humanAddedKong(option.tile)
        menu.hidden=true;syncMatchToTable();refreshMatchUI();scheduleMatchAI(320)
      }
      menu.append(button)
    }
  }
}
$('mahjong-next').onclick=()=>{
  if(match?.nextRound()){syncMatchToTable();refreshMatchUI();scheduleMatchAI(420)}
}
function gripUI(){
  $('one').setAttribute('aria-pressed',String(!game.four))
  $('four').setAttribute('aria-pressed',String(game.four))
}
$('one').onclick=()=>{game.choose(false);gripUI()}
$('four').onclick=()=>{game.choose(true);gripUI()}
for(const id of ['flip','stand','out'])$(id).onclick=()=>{if(ready)game.action(id)}
$('audio').onclick=()=>{$('audio').textContent=sound.toggle()?'音效开':'音效关'}
$('deal').onclick=()=>{
  if(matchMode||!ready||now-began<.8)return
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
