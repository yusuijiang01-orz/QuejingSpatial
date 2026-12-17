import {at} from './table.js'

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
const mix=(a,b,t)=>a+(b-a)*t
const smooth=t=>t*t*(3-2*t)
const yaw=(a,b,t)=>a+(((b-a+10)%4)-2)*t

// Keep the rule engine's head and tail in fixed physical stacks.
export function wallPose(slot,end){
  const side=Math.floor(slot/24),offset=(Math.floor(slot%24/2)-5.5)*.034
  return {x:[offset,.272,-offset,-.272][side],z:[.272,-offset,-.272,offset][side],
    y:.0118+(slot%2===0&&slot+1<end?.022:0),turn:side}
}

export function takeGrip(b,key,r,draw){
  const origin=at(r,b.y)
  if(!origin)return
  const pose={x:b.x,y:b.y,z:b.z,face:b.face,turn:b.turn}
  b.motionPose=pose
  return {b,key,draw,origin,pose,x:b.x,z:b.z,valid:false,age:0}
}

export function moveGrip(grip,r){
  const {b,origin,draw}=grip
  const p=at(r,b.y)
  grip.valid=false;grip.aimed=!!p
  if(!p)return
  grip.x=clamp(b.x+p.x-origin.x,-.41,.41)
  grip.z=clamp(b.z+p.z-origin.z,-.41,.42)
  grip.valid=draw?grip.z>=.333&&Math.abs(grip.x)<.32:
    inRiver(grip.x,grip.z)
}

export function followGrip(g,dt){
  const {pose:p,b,draw}=g
  g.age+=dt
  const age=Math.max(0,g.age-(g.reachTime||0))
  if(!age)return
  const k=1-Math.exp(-32*dt),lift=smooth(Math.min(1,age/.12))
  p.x=mix(p.x,g.x,k);p.z=mix(p.z,g.z,k)
  p.y=mix(b.y,.082,lift)
  const roll=draw?Math.max(clamp((age-.15)/.17,0,1),clamp((p.z-.29)/.10,0,1)):clamp((.33-p.z)/.17,0,1)
  p.face=mix(b.face,draw?0:-.85,smooth(roll))
  p.turn=yaw(b.turn,0,roll)
  if(draw&&roll>.86)g.revealed=true
}

export function animateTile(b,from,duration,arc,impact){
  b.flight={from,duration,arc,impact,elapsed:0}
  b.motionPose=from
}

export function advanceTile(b,dt){
  const f=b.flight
  if(!f)return
  f.elapsed+=dt
  if(f.elapsed<0)return
  const u=Math.min(1,f.elapsed/f.duration),a=f.from
  if(u===1){
    // Short rebound of a hard tile on felt, with one impact per landing.
    const impact=f.impact
    f.impact=null
    const t=f.elapsed-f.duration
    if(impact)f.rebound=Math.min(.21,(2*(a.y-b.y)+4*f.arc)/f.duration*.18)
    const height=(f.rebound||0)*t-4.905*t*t
    if(height>0||impact)b.motionPose={x:b.x,y:b.y+Math.max(0,height),z:b.z,turn:b.turn,face:b.face}
    else {b.flight=null;b.motionPose=null}
    return impact
  }
  const t=smooth(u),roll=smooth(clamp((u-.12)/.81,0,1))
  // Lift clears two-high stacks. Gravity accelerates the last part of the drop.
  const fall=u*u
  b.motionPose={x:mix(a.x,b.x,t),z:mix(a.z,b.z,t),
    y:mix(a.y,b.y,fall)+4*u*(1-u)*f.arc,
    face:mix(a.face,b.face,roll),turn:yaw(a.turn,b.turn,roll)}
}

// Reserve stationary copies first, including identical faces in other hands.
// Only the unmatched copy travels between zones.
export function animateChanges(old,tiles,meta,held,insertion=-1){
  const waiting=[]
  for(const b of tiles){
    const m=meta.get(b.n)
    if(m.zone==='hand'&&m.seat===0&&m.index===insertion){waiting.push(b);continue}
    const i=old.findIndex(o=>o.n!==held&&o.id===b.id&&o.zone===m.zone&&o.seat===m.seat&&o.slot===m.slot)
    if(i<0){waiting.push(b);continue}
    const [o]=old.splice(i,1)
    b.yaw=o.yaw||0;b.omega=o.omega||0
    if(o.x===b.x&&o.z===b.z&&o.y===b.y){
      b.vx=o.vx||0;b.vy=o.vy||0;b.vz=o.vz||0
      const from=o.pose||{x:o.x,y:o.y,z:o.z,face:o.face??b.face,turn:o.turn??b.turn}
      if(from.face!==b.face||from.turn!==b.turn)animateTile(b,from,.28,.004,null)
      else if(o.flight){b.flight=o.flight;b.motionPose=o.pose}
    }else animateTile(b,o.pose||{x:o.x,y:o.y,z:o.z,face:o.face??b.face,turn:o.turn??b.turn},.17,0,null)
  }
  const delays=[0,0,0,0]
  for(const b of waiting){
    const i=old.findIndex(o=>o.id===b.id)
    if(i<0)continue
    const [o]=old.splice(i,1)
    const {seat,zone}=meta.get(b.n),discard=zone==='discard'
    const sameZone=zone===o.zone&&seat===o.seat
    b.yaw=sameZone?(o.yaw||0):0;b.omega=sameZone?(o.omega||0):0
    // Tiles sliding within one rack move together, like a real player nudging
    // the row or sweeping the whole hand open. Only genuine zone changes
    // (draw, discard, claim) queue up one action at a time.
    if(sameZone&&zone==='hand'&&o.n!==held){
      animateTile(b,o.pose,.2,0,null)
      continue
    }
    animateTile(b,o.pose,o.n===held?.23:discard?.31:.39,o.n===held?.024:discard?.028:.042,'drop')
    if(o.n===held){
      b.flight.seat=0
      delays[0]=.38
    }else if(seat!=null){
      const f=b.flight
      f.seat=seat
      f.duration=discard?.38:.46
      f.elapsed=-.24-delays[seat]
      delays[seat]+=.24+f.duration+.16
    }
  }
}

export function insertionIndex(grip,row){
  if(grip.draw||grip.z<.307||Math.abs(grip.x-grip.b.x)<.018)return -1
  let best=0
  for(let i=1;i<row.length;i++){
    if(Math.abs(row[i].x-grip.x)<Math.abs(row[best].x-grip.x))best=i
  }
  return best
}

export function reorderHand(hand,from,to){
  if(!Number.isInteger(from)||!Number.isInteger(to)||from===to||from<0||to<0||from>=hand.length||to>=hand.length)return false
  hand.splice(to,0,hand.splice(from,1)[0])
  return true
}

export function meldFaces(meld){
  return meld.type==='pong'?[-1,-1,-1]:[-1,-1,-1,meld.concealed?1:-1]
}

// Use the final live tiles as physical supports. Never duplicate them.
export function wallLayout(head,length,golds){
  const supports=Math.min(golds,length),end=head+length-supports
  const stack=i=>wallPose(Math.ceil(end/2)*2+i*2,0)
  const wall=Array.from({length},(_,i)=>head+i<end?wallPose(head+i,end):stack(head+i-end))
  const indicators=Array.from({length:golds},(_,i)=>({...stack(i),y:i<supports?.0338:.0118}))
  return {wall,indicators}
}

export function rackSlot(x,n){
  return clamp(Math.round(x/.034+n/2),0,n)
}
export function inRiver(x,z){
  return Math.abs(x)<.245&&Math.abs(z)<.235
}
export function canThrowDraw(g){
  return g.draw&&g.revealed&&g.aimed&&inRiver(g.x,g.z)&&Math.hypot(g.x-g.b.x,g.z-g.b.z)>.038
}

// Keep each discard stable when another player draws or claims a tile.
export function riverSpot(seat,occupied,aim,rng=Math.random){
  const across=(rng()-.5)*.3,depth=.09+rng()*.09
  const x=aim?.x??[across,depth,-across,-depth][seat]
  const z=aim?.z??[depth,-across,-depth,across][seat]
  const turn=rng()*4
  let best,clearance=-1
  for(let i=0;i<520;i++){
    const r=.012*Math.sqrt(i),angle=i*2.39996
    const a=clamp(x+r*Math.cos(angle),-.213,.213)
    const b=clamp(z+r*Math.sin(angle),-.213,.213)
    if(Math.hypot(a,b)<.099)continue
    let gap=Infinity
    for(const other of occupied)gap=Math.min(gap,(a-other.x)**2+(b-other.z)**2)
    if(gap>clearance){clearance=gap;best={x:a,z:b,turn}}
    if(gap>.056**2)break
  }
  return best
}

export function finishDraw(match,g,to){
  const hand=match.game.players[match.humanSeat].hand
  const tile=match.humanDraw()
  if(tile===false)return 'empty'
  // Flowers go to the flower area. A replacement must be seen before discarding.
  if(canThrowDraw(g)&&tile===g.b.id){
    const before=hand.slice()
    hand.unshift(hand.pop())
    if(match.humanDiscard(tile))return 'discard'
    hand.splice(0,hand.length,...before)
    return 'blocked'
  }
  if(to>=0)reorderHand(hand,hand.length-1,to)
  return tile===g.b.id?'take':'flower'
}

export function rackLayout(melds,n,flowerCount=0){
  const flowerWidths=Array.from({length:flowerCount},()=>.034+.008)
  const widths=flowerWidths.concat(melds.map(m=>meldFaces(m).length*.034+.008))
  const span=widths.reduce((s,v)=>s+v,0)
  let start=-(span+n*.034)/2
  const groups=widths.map(width=>{
    const first=start+.017
    start+=width
    return first
  })
  return {center:span/2,groups,flowerGroups:groups.slice(0,flowerCount),meldGroups:groups.slice(flowerCount)}
}
