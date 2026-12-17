import {readProfile,recordRound,readScene,scenes,signed} from '../js/profile.js'
import {PlaneAnchor,guide} from './anchor.js'
import {Seat} from './seat.js'
import * as T from 'three'
import {AR} from 'js-aruco2'
import {Hands} from './hands.js'
import {insertionIndex,reorderHand,wallLayout,rackLayout,meldFaces,riverSpot,rackSlot,canThrowDraw,finishDraw,takeGrip,moveGrip,followGrip,animateTile,advanceTile,animateChanges} from './match-motion.js'
import {at} from './table.js'
import {estimate,focal} from './pose.js'
import {sceneFor} from './render.js'
import {LongyanMatch} from './longyan-match.js'
import {tileName} from './longyan-rules.js'
import {speechForEvent,winningHandDescription} from './mahjong-voice.js'
const $=id=>document.getElementById(id)
const video=$('cam'),canvas=$('view'),ctx=$('ui').getContext('2d'),start=$('start')
const game=new Hands(),sound=Q.createSound(),detector=new AR.Detector()
const downsample=document.createElement('canvas'),scan=downsample.getContext('2d',{willReadFrequently:true})
const touch=new Map()
game.sit()
let seat,showingHand=true,controls=true
let recorded=new WeakSet(),lastTotal=0,lastDelta=0
let match=null,matchMode=false,matchTimer=null,matchTiles=new Map(),matchModeChoice='half'
let rivers=[],throwAim=null
let grip=null,boardGame=null,wallHead=null,handSeen=0
let matchPins=new Map(),matchPanelManual=false,spokenEvents=0,touchPush=null
let anchor=null,lastFrame=-1,failed=false
let rig,mode='practice',vision,loading,status='',points=[],ready=false,prev=0,lastMark=-1,lastScan=-1,seen=0
let now=0,w,h,view,green=false,began=-2,nextTip=0,tip='',pending=false,wasReady=false,trackingLostAt=0,runtimeError=''
function reportRuntimeError(error){
  runtimeError=String(error?.message||error||'未知错误').slice(0,110)
  console.error('雀境牌桌运行异常',error)
  const state=$('state'),tipNode=$('tip')
  if(state)state.textContent='牌桌运行异常'
  if(tipNode)tipNode.textContent=runtimeError+' · 请刷新页面'
}
addEventListener('error',e=>reportRuntimeError(e.error||e.message))
addEventListener('unhandledrejection',e=>reportRuntimeError(e.reason))
function say(s,sec=2){tip=s;nextTip=performance.now()/1000+sec}
function stop(){
  if(grip)releaseMatch(grip.key,false)
  matchPins.clear();touchPush=null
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
  if(mode==='practice'&&matchMode){
    const portrait=w<h
    pose.f=Math.min(w*(portrait?1.12:.87),h*1.43)*Math.min(seat.zoom,portrait?1.025:1.09)
    if(portrait){pose.p.y=.43;pose.f=w*1.15*Math.min(seat.zoom,1.035)}
    const pitch=Math.atan((pose.p.y-.022)/.559)-Math.atan((portrait?.30:.282)*h/pose.f)
    pose.q.setFromAxisAngle(new T.Vector3(1,0,0),-pitch)
    const rail=h*.5+pose.f*Math.tan(Math.atan(pose.p.y/1.43)-pitch)
    document.body.style.setProperty('--rail',Math.round(rail)+'px')
  }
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
    const depths=depthFit(p,v.world,rig.camera.userData.f)
    return {p,r:p.map(pt=>ray(pt.x,pt.y)),side:v.side,estimated:depths,depths}
  }),now)
  else {
    const seen=new Set()
    game.tracks=values.slice(0,2).map(v=>{
      const p=v.points.map(pt=>({...view.point(pt),z:pt.z*view.width}))
      const span=(Math.hypot(p[0].x-p[9].x,p[0].y-p[9].y)+Math.hypot(p[5].x-p[17].x,p[5].y-p[17].y))/2
      const cursor={x:(p[4].x+p[8].x)/2,y:(p[4].y+p[8].y)/2}
      const key='hand'+(v.side||seen.size);seen.add(key)
      const pin=matchPins.get(key)||{close:0,open:0,held:false}
      const ratio=Math.hypot(p[4].x-p[8].x,p[4].y-p[8].y)/span
      pin.close=ratio<.42?pin.close+1:0;pin.open=ratio>.58?pin.open+1:0
      const depths=depthFit(p,v.world,rig.camera.userData.f)
      const joints=depths?.map((depth,i)=>{
        const r=ray(p[i].x,p[i].y)
        return {x:r.o[0]+r.d[0]*depth,y:r.o[1]+r.d[1]*depth,z:r.o[2]+r.d[2]*depth}
      })
      const openPalm=ratio>.72&&Math.hypot(p[12].x-p[0].x,p[12].y-p[0].y)>span*1.35&&
        Math.hypot(p[16].x-p[0].x,p[16].y-p[0].y)>span*1.2
      if(!pin.held&&openPalm&&joints&&pin.lastTips){
        for(const i of [4,8,12,16,20])game.push(joints[i],pin.lastTips[i],.013,b=>matchTiles.get(b.n)?.zone==='discard')
        game.push(joints[9],pin.lastTips[9],.024,b=>matchTiles.get(b.n)?.zone==='discard')
      }
      pin.lastTips=joints
      const aim=ray(cursor.x,cursor.y)
      if(!pin.held&&pin.close>=2){pin.held=true;beginMatch(key,aim)}
      if(grip?.key===key){
        handSeen=now
        if(!pin.open)moveGrip(grip,aim)
        if(pin.open>=2)releaseMatch(key,true)
      }
      if(pin.open>=2)pin.held=false
      matchPins.set(key,pin)
      return {p,side:v.side,span,time:now,pinched:pin.held,target:null,cursor,depths}
    })
    for(const key of matchPins.keys())if(!seen.has(key))matchPins.delete(key)
  }
  if(showingHand){
    rig.hand.capture(video,view,w,h,game.tracks,now,false)
    game.skinTone=rig.hand.skinTone?.()||game.skinTone
  }
}
function closeCamera(){
  video.srcObject?.getTracks().forEach(t=>t.stop())
  video.srcObject=null;video.style.visibility='hidden';view=null
}
function phaseLabel(){
  if(!match)return ''
  const g=match.game
  if(g.phase==='opening-claim')return '开局判定'
  if(g.phase==='draw')return g.turn===match.humanSeat?'等待摸牌':['东家','下家','对家','上家'][g.turn]+'摸牌'
  if(g.phase==='discard')return g.turn===match.humanSeat?'你的回合':['东家','下家','对家','上家'][g.turn]+'出牌'
  if(g.phase==='claim')return '碰杠判定'
  if(g.phase==='rob-kong')return '抢杠判定'
  if(g.phase==='finished')return g.winner==null?'流局':'本局结束'
  return g.phase
}
function setMatchTile(b,tile,x,z,y,turn=0,pose=0,meta=null){
  b.concealed=meta?.zone==='hand'&&meta.seat!==0&&!(match?.game.phase==='finished'&&match.game.winner===meta.seat)
  b.wild=meta?.zone==='hand'&&match.game.isWild(tile)
  b.id=tile;b.x=x;b.z=z;b.y=y;b.turn=turn;b.face=pose;b.static=meta?.zone!=='discard'
  b.h=pose===0?.0225:.011
  b.w=turn%2?(pose===0?.011:.0225):.0165
  b.l=turn%2?.0165:(pose===0?.011:.0225)
  b.vx=b.vy=b.vz=0;b.yaw=0;b.omega=0;b.owner=null;b.transition=null
  if(meta)matchTiles.set(b.n,meta)
}
function syncMatchToTable(held=null,insertion=-1){
  if(!match?.game)return
  const g=match.game, pool=game.tiles.slice().sort((a,b)=>a.n-b.n)
  const old=boardGame===g?pool.map(b=>({...matchTiles.get(b.n),n:b.n,id:b.id,x:b.x,y:b.y,z:b.z,vx:b.vx,vy:b.vy,vz:b.vz,yaw:b.yaw,omega:b.omega,
    pose:b.motionPose||{x:b.x,y:b.y,z:b.z,face:b.face,turn:b.turn,yaw:b.yaw||0},flight:b.flight})):[]
  if(boardGame!==g){rivers=[[],[],[],[]];throwAim=null}
  boardGame=g;grip=null
  for(const b of pool){b.motionPose=null;b.flight=null}
  matchTiles.clear();let cursor=0
  const put=(tile,x,z,y,turn=0,pose=0,meta=null)=>{
    const b=pool[cursor++]
    if(b)setMatchTile(b,tile,x,z,y,turn,pose,meta)
    return b
  }
  const racks=g.players.map(p=>rackLayout(p.melds,p.hand.length))
  const positions=[
    (i,n)=>({x:(i-(n-1)/2)*.034+(n===14&&i===n-1?.012:0),z:.37,y:.0233,turn:0,pose:0}),
    (i,n)=>({x:.39,z:-(i-(n-1)/2)*.034,y:.0233,turn:1,pose:0}),
    (i,n)=>({x:-(i-(n-1)/2)*.034,z:-.39,y:.0233,turn:2,pose:0}),
    (i,n)=>({x:-.39,z:(i-(n-1)/2)*.034,y:.0233,turn:3,pose:0})
  ]
  for(const player of g.players){
    const pos=positions[player.seat]
    const seat=player.seat,offset=racks[seat].center
    const reveal=g.phase==='finished'&&g.winner===seat
    player.hand.forEach((tile,i)=>{
      const p=pos(i,player.hand.length)
      put(tile,p.x+[offset,0,-offset,0][seat],p.z+[0,-offset,0,offset][seat],
        p.y,p.turn,reveal?-1:p.pose,{zone:'hand',seat,tile,index:i,slot:i})
    })
  }
  for(const p of g.players)rivers[p.seat].length=Math.min(rivers[p.seat].length,p.discards.length)
  for(const player of g.players){
    const seat=player.seat
    player.discards.forEach((tile,i)=>{
      const spot=rivers[seat][i]??=riverSpot(seat,rivers.flat(),seat===0?throwAim:null)
      put(tile,spot.x,spot.z,.0118,spot.turn,-1,{zone:'discard',seat,tile,slot:i})
    })
    player.melds.forEach((meld,meldIndex)=>{
      meldFaces(meld).forEach((face,i)=>{
        const offset=racks[seat].groups[meldIndex]+i*.034
        put(meld.tile,[offset,.31,-offset,-.31][seat],[.31,-offset,-.31,offset][seat],
          .0118,seat,face,{zone:'meld',seat,tile:meld.tile,slot:meldIndex*4+i})
      })
    })
  }
  throwAim=null
  for(const player of g.players){
    const seat=player.seat,flowers=rackLayout([],0,player.flowers.length)
    player.flowers.forEach((tile,i)=>{
      const offset=flowers.groups[i]
      // .345 sits between the meld row (.31) and the standing hand (.37/.39);
      // the old .265 depth buried the flower row inside the wall ring (.272).
      const x=[offset,.345,-offset,-.345][seat]
      const z=[.345,-offset,-.345,offset][seat]
      put(tile,x,z,.0118,seat,-1,{zone:'flower',seat,tile,slot:i})
    })
  }


  if(g.pendingKong)put(g.pendingKong.tile,.091,0,.0118,0,-1,{zone:'pending-kong',tile:g.pendingKong.tile})
  const head=g.events.filter(e=>e.type==='draw'&&e.source==='head').length
  const layout=wallLayout(head,g.wall.length,g.goldIndicators.length)
  g.goldIndicators.forEach((tile,i)=>{
    const {x,y,z,turn}=layout.indicators[i]
    put(tile,x,z,y,turn,-1,{zone:'gold',tile})
  })
  wallHead=null
  g.wall.forEach((tile,i)=>{
    const slot=head+i,{x,y,z,turn}=layout.wall[i]
    const b=put(tile,x,z,y,turn,1,{zone:'wall',slot,tile})
    if(!i)wallHead=b
  })
  if(old.length)animateChanges(old,pool,matchTiles,held,insertion)
  game.grips.clear();game.tracks=[];game.selected=g.phase==='draw'&&g.turn===match.humanSeat&&wallHead?[wallHead]:[]
  game.four=false;game.note='';game.sound='';game.idle=true
  if(cursor!==144)console.warn('龙岩麻将牌面映射数量异常',cursor,'/ 144')
}
function updateScore(){
  const p=readProfile(),g=match?.game
  $('score-total').textContent=signed(p.points)
  $('score-session').textContent=g?g.players.map((v,i)=>['东','南','西','北'][i]+'家 '+signed(v.score)).join('　'):'尚未开始对局'
  $('score-detail').textContent=g?(match.mode==='half'?'半自摸':'全自摸')+'　金牌 '+g.goldFaces.map(tileName).join(' / ')+(g.phase==='finished'?'　本局 '+signed(lastDelta):''):'完成一局后更新本机战绩'
  $('score-badge').textContent=g?'积分 '+signed(g.players[0].score):'积分'
}
$('table-settings').onclick=()=>{
  $('menu-voice').textContent=$('voice').textContent
  $('menu-audio').textContent=$('audio').textContent
  $('table-menu').showModal()
}
for(const [button,target] of [['menu-camera','setup'],['menu-seat','perspective'],['menu-audio','audio'],['menu-rules','help'],['menu-exit','mahjong-exit']]){
  $(button).onclick=()=>{
    $('table-menu').close()
    if(target==='mahjong-exit'){location.assign('./')}
    else $(target).click()
  }
}
$('score-badge').onclick=()=>{updateScore();$('score-board').showModal()}
function speakMatchEvents(){
  if(!match?.game)return
  const events=match.game.events
  if(spokenEvents>events.length)spokenEvents=0
  while(spokenEvents<events.length){
    const phrase=speechForEvent(events[spokenEvents++])
    if(phrase)sound.speak(phrase)
  }
}
function refreshMatchUI(){
  if(!match)return
  speakMatchEvents()
  if(match.phase==='draw'&&match.turn===match.humanSeat&&!match.game.wall.length)match.humanDraw()
  if(match.phase==='finished'&&!recorded.has(match.game)){
    recorded.add(match.game)
    const total=match.game.players[0].score
    lastDelta=total-lastTotal;lastTotal=total
    recordRound(lastDelta,match.game.winner===0)
  }
  updateScore()
  const s=match.snapshot(),names=['东','南','西','北']
  $('mahjong-score').textContent='第'+s.round+'局　'+s.totalScores.map((score,i)=>names[i]+(i===s.dealer?'庄':'家')+' '+score).join('　')+'　牌墙 '+s.wallCount+'　金 '+(s.goldFaces||[]).map(tileName).join('/')
  let message=s.message||''
  if(s.phase==='discard'&&s.turn===s.humanSeat)message+=' · 把手牌推到桌内松开'
  else if(s.phase==='draw'&&s.turn===s.humanSeat)message='抓住金框牌，直接打出或插入手牌'
  else if(s.phase==='finished')message+=(s.winner==null?' · 流局':' · '+names[s.winner]+'家获胜 '+(s.winSettlement?.multiplier??'')+'倍')
  if(s.pendingPrompt==='claim')message=names[s.lastDiscard.player]+'家打出 '+tileName(s.lastDiscard.tile)+(s.humanClaim?.kong?' · 可碰杠':' · 可碰')
  else if(s.humanKongs.length)message=s.humanKongs.map(o=>(o.type==='concealed'?'可暗杠 ':'可补杠 ')+tileName(o.tile)).join(' · ')
  $('mahjong-message').textContent=message
  const winDetails=$('mahjong-win-details')
  const reveal=s.phase==='finished'&&s.winner!=null
  winDetails.hidden=!reveal
  winDetails.textContent=reveal?winningHandDescription(s):''
  $('mahjong-start').hidden=!!matchMode
  $('mode-half').hidden=!!matchMode;$('mode-full').hidden=!!matchMode
  $('mahjong-win').hidden=!(s.humanWin||['opening-claim','rob-kong'].includes(s.pendingPrompt))
  $('mahjong-win').textContent=s.pendingPrompt==='opening-claim'?'抢金 / 胡牌':s.pendingPrompt==='rob-kong'?'抢杠胡':'自摸'
  $('mahjong-pong').hidden=!(s.pendingPrompt==='claim'&&s.humanClaim?.pong)
  $('mahjong-kong').hidden=!(s.pendingPrompt==='claim'&&s.humanClaim?.kong)&&!s.humanKongs.length
  $('mahjong-pass').hidden=!['opening-claim','claim','rob-kong'].includes(s.pendingPrompt)
  $('mahjong-next').hidden=s.phase!=='finished'
  const menu=$('mahjong-kong-menu');menu.replaceChildren();menu.hidden=true
  $('mahjong-help').textContent=match.mode==='half'
    ?'半自摸：可碰杠、可抢杠胡；花牌在手牌前；滑动可推弃牌。'
    :'全自摸：两张不同金，只能暗杠和自摸；花牌在手牌前；滑动可推弃牌。'
  $('play-rules').textContent=$('mahjong-help').textContent+' 金牌不能打出。'
  const finished=s.phase==='finished'
  $('mahjong-panel').classList.toggle('finished',finished)
  $('result').hidden=!finished
  if(finished){
    matchPanelManual=false
    for(const id of ['mahjong-pass','mahjong-win','mahjong-pong','mahjong-kong'])$(id).hidden=true
    const title=s.winner==null?'流局':s.winner===0?'你胡了':names[s.winner]+'家胡牌'
    $('result').innerHTML='<small>龙岩麻将　/　第 '+s.round+' 局</small><h2>'+title+'　<strong>'+signed(lastDelta)+' 分</strong></h2><div>'+
      s.totalScores.map((v,i)=>'<span>'+names[i]+(i===s.dealer?'庄':'家')+(i===0?' · 我':'')+'<b>'+signed(v)+'</b></span>').join('')+'</div><p>本场积分　·　累计积分 '+signed(readProfile().points)+'</p><a href="./">返回大厅</a>'
  }
  const prompt=!!s.pendingPrompt||!!s.humanWin||s.phase==='finished'||(s.phase==='discard'&&s.turn===s.humanSeat&&s.humanKongs.length>0)
  if(s.pendingPrompt||s.humanKongs.length||s.humanWin)matchPanelManual=false
  const compact=!!matchMode&&!matchPanelManual
  $('mahjong-panel').classList.toggle('match-prompt',compact)
  if(compact)$('mahjong-panel').hidden=!prompt
}
function scheduleMatchAI(delay=360){
  if(matchTimer)clearTimeout(matchTimer)
  if(!ready||start.open||$('guide').open||!matchMode||!match||match.game.phase==='finished'||match.pendingPrompt)return
  if(['draw','discard'].includes(match.game.phase)&&match.game.turn===match.humanSeat)return
  matchTimer=setTimeout(()=>{
    matchTimer=null
    if(!ready||start.open||$('guide').open||!matchMode||!match)return
    if(grip||game.tiles.some(b=>b.flight?.seat!=null&&b.flight.elapsed<b.flight.duration)){
      scheduleMatchAI(90);return
    }
    const action=match.stepAI()
    syncMatchToTable();refreshMatchUI()
    if(action!=='human-input'&&match.game.phase!=='finished'&&!match.pendingPrompt)scheduleMatchAI(action==='ai-draw'?520:360)
  },delay)
}
function startLongyanMatch(){
  if(!ready&&mode==='practice'){applyView();ready=true}
  if(!ready){
    $('mahjong-message').textContent='牌桌尚未就绪。可先直接进入触屏练习，也可以完成实景定位后再开始。'
    $('mahjong-practice').hidden=false
    return
  }
  $('mahjong-practice').hidden=true
  sound.unlock()
  if(matchTimer)clearTimeout(matchTimer)
  lastTotal=0;lastDelta=0;spokenEvents=0
  matchMode=true;if(mode==='practice')applyView();match=new LongyanMatch({mode:matchModeChoice,humanSeat:0});match.start()
  matchPanelManual=false;matchPins.clear();$('mahjong-panel').hidden=true
  stop();began=now;document.body.classList.add('mahjong-playing')
  syncMatchToTable();refreshMatchUI();scheduleMatchAI(420)
}
function exitLongyanMatch(){
  if(matchTimer)clearTimeout(matchTimer)
  grip=null;boardGame=null;wallHead=null;matchTimer=null;match=null;matchMode=false;matchTiles.clear();spokenEvents=0;touchPush=null
  matchPins.clear();matchPanelManual=false;$('mahjong-panel').classList.remove('match-prompt')
  document.body.classList.remove('mahjong-playing');$('mahjong-panel').hidden=true
  $('mahjong-start').hidden=false;$('mode-half').hidden=false;$('mode-full').hidden=false
  for(const id of ['mahjong-win','mahjong-pong','mahjong-kong','mahjong-pass','mahjong-next'])$(id).hidden=true
  $('mahjong-kong-menu').hidden=true
  if(mode==='practice')applyView();game.sit();game.idle=false;$('deal').textContent='洗牌';began=now;gripUI()
}
function beginMatch(key,r){
  if(game.tiles.some(b=>b.flight?.seat===0&&b.flight.elapsed<b.flight.duration))return
  if(grip||!ready||match.phase==='finished'||match.pendingPrompt)return
  let b=game.pick(r,.006)
  const m=matchTiles.get(b?.n)
  const own=m?.zone==='hand'&&m.seat===match.humanSeat
  const draw=!own&&match.phase==='draw'&&match.turn===match.humanSeat
  if(draw){
    if(!wallHead)return
    // The lower tile may be almost hidden behind a standing hand.
    const v=new T.Vector3(wallHead.x,wallHead.y,wallHead.z).project(rig.camera)
    const d=new T.Vector3(...r.d).applyQuaternion(rig.camera.quaternion.clone().invert())
    const distance=Math.hypot(v.x*w/2-d.x*rig.camera.userData.f,v.y*h/2-d.y*rig.camera.userData.f)
    if(b!==wallHead&&distance>23)return
    b=wallHead
  }else if(m?.zone!=='hand'||m.seat!==match.humanSeat)return
  if(b.flight)return
  grip=takeGrip(b,key,r,draw)
  if(grip&&draw&&m?.slot!==matchTiles.get(b.n).slot)grip.origin={x:b.x,z:b.z}
  if(grip){
    grip.reachTime=mode==='practice'?.16:0
    grip.canDiscard=match.phase==='discard'&&match.turn===match.humanSeat
    grip.row=game.tiles.filter(t=>{const a=matchTiles.get(t.n);return a?.zone==='hand'&&a.seat===match.humanSeat})
    grip.center=rackLayout(match.game.players[0].melds,grip.row.length).center
    grip.index=m?.index
    nextTip=0;game.selected=[]
  }
}
function releaseMatch(key,commit){
  if(grip?.key!==key)return
  const {b,pose,valid,draw,age,canDiscard,index,row}=grip
  const held=grip
  const to=draw&&valid?rackSlot(grip.x-grip.center,row.length):insertionIndex(grip,row)
  grip=null
  const hand=match.game.players[match.humanSeat].hand
  if(draw&&commit&&age>=.09&&(valid||canThrowDraw(held))){
    const result=finishDraw(match,held,to)
    if(result==='discard')throwAim=held
    if(result==='blocked')say('这张牌不能直接打出，已收入手牌')
    if(result==='flower')say('已补花，请查看补牌')
    matchPanelManual=false
    syncMatchToTable(b.n,to);refreshMatchUI();scheduleMatchAI(440)
    return
  }
  if(!draw&&commit&&age>=.09&&reorderHand(hand,index,to)){
    syncMatchToTable(b.n,to)
    return
  }
  if(!draw&&commit&&valid&&age>=.09&&canDiscard){
    // The rules remove the first matching face. Keep the other copies in place.
    const before=hand.slice()
    if(!draw&&hand.indexOf(b.id)!==index)hand.unshift(hand.splice(index,1)[0])
    const ok=match.humanDiscard(b.id)
    if(ok)throwAim=held
    if(ok||match.phase==='finished'){
      matchPanelManual=false
      syncMatchToTable(b.n);refreshMatchUI();scheduleMatchAI(440)
      return
    }
    hand.splice(0,hand.length,...before)
    say('这张牌暂时不能打出')
  }
  animateTile(b,pose,.24,.026,'drop')
  if(age>.09)b.flight.seat=0
  if(match.phase==='draw'&&match.turn===match.humanSeat)game.selected=[wallHead]
}
function matchTip(g){
  if(grip?.draw){
    if(canThrowDraw(grip))return grip.b.id>=35?'松手补花':'松手打出 '+tileName(grip.b.id)
    if(grip.valid)return '松手插入手牌'
    return grip.revealed?tileName(grip.b.id)+' · 放到桌内打出，拉回插牌':'提起看牌'
  }
  if(grip&&!grip.draw){
    if(insertionIndex(grip,grip.row)>=0)return '松手插入'
    if(!grip.canDiscard)return '左右拖动理牌'
  }
  if(grip)return grip.valid?(grip.draw?'松手收牌':'松手出牌'):(grip.draw?'拉到手牌处':'推过牌墙，放到桌内')
  if(now<nextTip)return tip
  if(g.turn===match.humanSeat){
    if(g.phase==='discard')return '左右理牌 · 向桌心推送出牌'
    if(g.phase==='draw')return '抓住金框牌 · 可直接打出或插入手牌'
  }
  return (match.message||'').replace(/AI ?([1-4])/g,(_,n)=>['你','下家','对家','上家'][n-1])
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
  if(runtimeError)return
  $('mahjong-practice').hidden=ready||matchMode
  document.body.classList.toggle('calibrating',!ready&&mode==='manual')
  const paused=start.open||$('guide').open
  if(matchMode&&match){
    document.body.classList.add('mahjong-playing')
    const g=match.game
    $('lock').hidden=true;$('out').disabled=true;$('one').disabled=true;$('four').disabled=true
    $('tip').textContent=matchTip(g)
    if(ready&&!paused&&wallHead&&!grip&&g.phase==='draw'&&g.turn===match.humanSeat){
      const v=new T.Vector3(wallHead.x,wallHead.y+.012,wallHead.z).project(rig.camera)
      const x=(1+v.x)*w/2,y=(1-v.y)*h/2-8+2*Math.sin(now*4)
      ctx.save();ctx.beginPath();ctx.moveTo(x-6,y-5);ctx.lineTo(x,y);ctx.lineTo(x+6,y-5)
      ctx.lineWidth=3;ctx.strokeStyle='#ffda79';ctx.shadowColor='#392300';ctx.shadowBlur=3;ctx.stroke();ctx.restore()
    }
    $('state').textContent='第'+match.round+'局  ·  '+phaseLabel()+'  ·  余 '+g.wall.length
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
  game.practice=mode==='practice';game.inMatch=matchMode
  game.handTargets=[]
  if(matchMode){
    if(grip?.key.startsWith('hand')&&now-handSeen>.28)releaseMatch(grip.key,false)
    if(grip){
      followGrip(grip,dt)
      if(mode==='practice')game.handTargets[0]={pose:grip.pose,reach:Math.min(1,grip.age/.16)}
    }
    const inserting=grip?.draw&&grip.valid
    const to=inserting?rackSlot(grip.x-grip.center,grip.row.length):grip?insertionIndex(grip,grip.row):-1
    for(const b of game.tiles){
      const active=b.flight
      const impact=advanceTile(b,dt)
      if(impact&&active.seat!=null)game.handTargets[active.seat]={pose:b,reach:1}
      if(impact)sound.play(impact)
      const f=b.flight
      if(f?.seat!=null&&f.elapsed>=-.24&&f.elapsed<f.duration&&(f.seat!==0||mode==='practice')){
        game.handTargets[f.seat]={pose:b.motionPose,reach:Math.min(1,1+f.elapsed/.24)}
      }
      const i=grip?.row.indexOf(b)??-1
      if(i>=0&&b!==grip.b&&!b.flight){
        const shift=to<0?0:grip.index<i&&i<=to?-1:to<=i&&i<grip.index?1:0
        if(inserting||shift||b.motionPose){
          const pos=inserting?grip.center+(i+(i>=to?1:0)-grip.row.length/2)*.034:grip.row[i+shift].x
          const x=T.MathUtils.lerp(b.motionPose?.x??b.x,pos,1-Math.exp(-24*dt))
          b.motionPose={x,y:b.y,z:b.z,turn:b.turn,face:b.face}
        }
      }else if(!grip&&!b.flight&&b.motionPose)animateTile(b,b.motionPose,.13,0,null)
    }
  }
  game.expire(now);game.step(dt)
  if(matchMode)for(const b of game.tiles){
    const meta=matchTiles.get(b.n),spot=meta?.zone==='discard'?rivers[meta.seat]?.[meta.slot]:null
    if(spot){spot.x=b.x;spot.z=b.z;spot.turn=b.turn}
  }
  if(!matchMode&&mode==='practice'){
    const held=game.grips.values().next().value?.group[0]
    if(held)game.handTargets[0]={pose:held}
  }
  if(game.sound){
    const event=typeof game.sound==='string'?{kind:game.sound}:game.sound
    sound.play(event.kind,event.intensity??1,event.pan??0)
    game.sound=''
  }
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
  if(matchMode){
    beginMatch(key,r)
    if(grip?.key===key)canvas.setPointerCapture(e.pointerId)
    else {const p=at(r,.026);if(p){touchPush={id:e.pointerId,last:{x:p.x,y:.026,z:p.z}};canvas.setPointerCapture(e.pointerId)}}
    return
  }
  const q=at(r,.012)
  if(q&&Math.hypot(q.x,q.z)<.078){rig.roll();sound.play('hit');return}
  if(game.grab(key,r)){
    canvas.setPointerCapture(e.pointerId);touch.set(e.pointerId,{key,...p})
  }else if(!game.note&&!game.pick(r)){
    controls=!controls;document.body.classList.toggle('minimal',!controls)
  }
}
canvas.onpointermove=e=>{
  if(matchMode&&touchPush?.id===e.pointerId){
    const p=at(ray(e.clientX,e.clientY),.026)
    if(p){const current={x:p.x,y:.026,z:p.z};game.push(current,touchPush.last,.035,b=>matchTiles.get(b.n)?.zone==='discard');touchPush.last=current}
    return
  }
  if(grip?.key==='tap'+e.pointerId)moveGrip(grip,ray(e.clientX,e.clientY))
  const t=touch.get(e.pointerId)
  if(t)game.move(t.key,ray(e.clientX,e.clientY))
}
function release(e){
  if(touchPush?.id===e.pointerId){touchPush=null;return}
  if(grip?.key==='tap'+e.pointerId){
    if(e.type==='pointerup')moveGrip(grip,ray(e.clientX,e.clientY))
    releaseMatch(grip.key,e.type==='pointerup')
    return
  }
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
$('mahjong').onclick=()=>{
  matchPanelManual=$('mahjong-panel').hidden||$('mahjong-panel').classList.contains('match-prompt')
  $('mahjong-panel').classList.remove('match-prompt');$('mahjong-panel').hidden=!matchPanelManual
}
$('mahjong-hide').onclick=()=>{
  matchPanelManual=false;$('mahjong-panel').hidden=true
  if(match)refreshMatchUI()
}
$('mode-half').onclick=()=>{matchModeChoice='half';$('mode-half').setAttribute('aria-pressed','true');$('mode-full').setAttribute('aria-pressed','false')}
$('mode-full').onclick=()=>{matchModeChoice='full';$('mode-full').setAttribute('aria-pressed','true');$('mode-half').setAttribute('aria-pressed','false')}
$('mahjong-start').onclick=startLongyanMatch
$('mahjong-practice').onclick=()=>enter('practice').then(()=>startLongyanMatch())
$('mahjong-exit').onclick=exitLongyanMatch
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
      button.textContent=(option.type==='concealed'?'暗杠 ':'补杠 ')+tileName(option.tile)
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
  if(match?.nextRound()){spokenEvents=0;syncMatchToTable();refreshMatchUI();scheduleMatchAI(420)}
}
function gripUI(){
  $('one').setAttribute('aria-pressed',String(!game.four))
  $('four').setAttribute('aria-pressed',String(game.four))
}
$('one').onclick=()=>{game.choose(false);gripUI()}
$('four').onclick=()=>{game.choose(true);gripUI()}
for(const id of ['flip','stand','out'])$(id).onclick=()=>{if(ready)game.action(id)}
$('audio').onclick=()=>{$('audio').textContent=sound.toggle()?'音效开':'音效关'}
$('voice').onclick=()=>{$('voice').textContent=sound.toggleVoice()?'语音开':'语音关'}
$('menu-voice').onclick=()=>{$('table-menu').close();$('voice').textContent=sound.toggleVoice()?'语音开':'语音关'}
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
  const theme=readScene()
  document.body.dataset.scene=theme
  $('state').dataset.room=scenes.find(s=>s.id===theme).name
  $('room-name').textContent=scenes.find(s=>s.id===theme).name
  rig=sceneFor(canvas,theme);size();requestAnimationFrame(frame);updateScore()
  const launch=new URLSearchParams(location.search).get('play')
  if(launch==='1'){
    matchModeChoice=new URLSearchParams(location.search).get('mode')==='full'?'full':'half'
    start.close();enter('practice').then(()=>startLongyanMatch())
  }else start.showModal()
}catch(e){$('state').textContent='无法启动 3D，请启用 WebGL';console.error(e)}
