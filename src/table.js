// Shared by Safari and JavaScriptCore. Metres in felt space, Y up, +Z toward East.
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)), edge=.414, eps=.00001
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
export function at(r,y){
  const t=(y-r.o[1])/r.d[1]
  return t>0 && t<8 ? {x:r.o[0]+t*r.d[0],z:r.o[2]+t*r.d[2]} : null
}
function size(b){
  b.h=b.face===0?.0225:.011
  b.w=b.turn%2?(b.face===0?.011:.0225):.0165
  b.l=b.turn%2?.0165:(b.face===0?.011:.0225)
}
const over=(a,b)=>Math.abs(a.x-b.x)<a.w+b.w-eps && Math.abs(a.z-b.z)<a.l+b.l-eps
const contact=(a,b)=>over(a,b)&&Math.abs(a.y-b.y)<a.h+b.h-eps
const limit=b=>{
  b.x=clamp(b.x,b.w-edge,edge-b.w)
  b.z=clamp(b.z,b.l-edge,edge-b.l)
}
export function floorHeight(b){
  const r=Math.hypot(Math.max(0,Math.abs(b.x)-b.w),Math.max(0,Math.abs(b.z)-b.l))
  return r<.039?.028:r<.08?.006:.0008
}
export function supportHeight(b,tiles,maxGap=Infinity){
  let height=floorHeight(b)
  for(const c of tiles){
    if(c===b||b.n!=null&&c.n===b.n||c.owner!==null||c.y>=b.y||!over(b,c))continue
    const top=c.y+c.h,gap=b.y-b.h-top
    if(gap>=-.04&&gap<=maxGap)height=Math.max(height,top)
  }
  return height
}
function rayBox(b,r,pad){
  let lo=0,hi=8
  for(let i=0;i<3;i++){
    const x=[b.x,b.y,b.z][i]-r.o[i], h=[b.w,b.h,b.l][i]+pad, v=r.d[i]
    if(Math.abs(v)<1e-7){if(Math.abs(x)>h)return Infinity;continue}
    const a=(x-h)/v,c=(x+h)/v
    lo=Math.max(lo,Math.min(a,c));hi=Math.min(hi,Math.max(a,c))
    if(lo>hi)return Infinity
  }
  return lo
}
export class Table {
  constructor(){this.reset()}
  reset(){
    this.tiles=[]; this.grips=new Map();this.selected=[];this.tracks=[];this.four=false
    this.note='';this.sound='';this.count=0;this.serial=0;this.idle=true
    const ids=Array.from({length:144},(_,i)=>i<136?1+i%34:i-101)
    for(let i=143;i;i--){
      const j=Math.floor(Math.random()*(i+1));[ids[i],ids[j]]=[ids[j],ids[i]]
    }
    for(let s=0;s<4;s++)for(let j=0;j<18;j++)for(let k=0;k<2;k++){
      const x=(j-8.5)*.034-.067,z=.272
      const b={id:ids.pop(),n:this.tiles.length,turn:s,face:1,
        x:[x,z,-x,-z][s],z:[z,-x,-z,x][s],y:.0118+k*.022,
        vx:0,vy:0,vz:0,yaw:0,omega:0,owner:null}
      size(b);this.tiles.push(b)
    }
  }
  // Free-play opening: 4 x (22 wall tiles + 13 standing + 1 discard).
  sit(){
    this.reset()
    for(let s=0;s<4;s++){
      const set=this.tiles.slice(36*s,36*s+36)
      const place=(b,x,z,y,face)=>{
        b.x=[x,z,-x,-z][s];b.z=[z,-x,-z,x][s]
        b.y=y;b.face=face;size(b)
      }
      for(let j=0;j<22;j++)place(set[j],(Math.floor(j/2)-5)*.034-.064,.272,.0118+(j%2)*.022,1)
      const row=set.slice(22,35).sort((a,b)=>a.id-b.id)
      row.forEach((b,j)=>place(b,(j-6)*.034,.37,.0233,0))
      place(set[35],.029,.126,.0118,-1)
    }
  }
  pick(r,pad=.007){
    if(!r||r.d[1]>=-.001)return null
    for(const gap of [0,pad]){
      let d=Infinity,out=null
      for(const b of this.tiles){
        const t=rayBox(b,r,gap)
        if(t<d){d=t;out=b}
      }
      if(out)return out.owner===null?out:null
    }
    return null
  }
  // Only whole adjacent two-high stacks are valid. Never pull tiles through another player's grip.
  quartet(a){
    const along=a.turn%2?'z':'x',across=along==='z'?'x':'z'
    const row=this.tiles.filter(b=>b.owner===null&&b.turn===a.turn&&b.face===a.face&&a.face!==0&&Math.abs(a[across]-b[across])<.004)
    const stack=x=>row.filter(b=>Math.abs(b[along]-x)<.003).sort((u,v)=>v.y-u.y).slice(0,2)
    const one=stack(a[along])
    for(const sign of [1,-1]){
      const two=stack(a[along]+sign*.034)
      if(one.length===2 && two.length===2 && Math.abs(one[0].y-two[0].y)<.003 && [one,two].every(pair=>Math.abs(pair[0].y-pair[1].y-.022)<.003))return one.concat(two)
    }
    return []
  }
  choose(four){
    if(this.grips.size){this.note='请先放下手里的牌';return false}
    this.four=four
    this.note=four?'四张 · 只抓两墩完整的牌':'单张 · 每次只抓一张'
    return true
  }
  grab(key,r,four=this.four){
    if(this.grips.has(key))return false
    let b=this.pick(r)
    if(!b){if(!this.grips.size)this.selected=[];return false}
    for(const c of this.tiles)if(c.owner===null&&over(b,c)&&Math.abs(c.x-b.x)<.006&&Math.abs(c.z-b.z)<.006&&c.y>b.y)b=c
    const group=four?this.quartet(b):[b]
    if(!group.length){if(!this.grips.size)this.selected=[];this.note='四张需要相邻的两墩完整牌';return false}
    const x=group.reduce((s,b)=>s+b.x,0)/group.length,z=group.reduce((s,b)=>s+b.z,0)/group.length
    const plane=b.y,p=at(r,plane)
    if(!p)return false
    for(const a of group){a.transition=null;a.owner=key;a.vx=a.vy=a.vz=0;a.omega=0}
    const g={order:++this.serial,group,x,z,initial:at(r,.0233),dx:x-p.x,dz:z-p.z,plane,vx:0,vz:0,tx:x,tz:z,height:.061}
    this.grips.set(key,g);this.selected=group;this.count++;this.sound='grab'
    this.note=group.length===4?'已抓四张':'已抓一张'
    this.layout(g,false)
    this.idle=false
    return true
  }
  layout(g,spread){
    const a=g.group,turn=a[0].turn
    g.offsets=a.map((b,i)=>{
      const u=spread?(i-(a.length-1)/2)*.034:(a.length===4?(i<2?-.017:.017):0)
      return {x:turn%2?0:u,z:turn%2?u:0,y:!spread&&a.length===4&&i%2===0?.022:0}
    })
    if(!spread&&a.length===4&&a[0][turn%2?'z':'x']>a[2][turn%2?'z':'x']){
      for(const off of g.offsets){off.x*=-1;off.z*=-1}
    }
  }
  move(key,r,height){
    const g=this.grips.get(key)
    if(!g)return
    // Placement intent uses the unlifted ray. Lift height and wrist velocity
    // cannot change a placement into a discard.
    const onRack=at(r,.0233)
    const moved=onRack&&g.initial&&Math.hypot(onRack.x-g.initial.x,onRack.z-g.initial.z)>.026
    g.dock=!!(moved&&onRack.z>(g.dock ? .303 : .323)&&onRack.z<.56&&Math.abs(onRack.x)<.43)
    if(g.dock)g.rackX=onRack.x
    if(!Number.isFinite(height)){
      const p=at(r,g.plane)
      if(p){g.tx=p.x+g.dx;g.tz=p.z+g.dz}
      return
    }
    const b=g.group[0], h=b.h+g.offsets[0].y
    g.height=clamp(height,.048,.21)
    let p=at(r,g.height+h)
    if(!p)return
    // At seated eye height, lifting the tile can project the pinch beyond the
    // near rail. Solve on the rail instead, keeping the tile under the fingers.
    if(p.z>edge-b.l&&r.d[2]<-.05){
      const t=(edge-b.l-r.o[2])/r.d[2]
      if(t>0){
        g.height=clamp(r.o[1]+r.d[1]*t-h,.016,.21)
        p={x:r.o[0]+r.d[0]*t,z:edge-b.l}
      }
    }
    g.tx=p.x-g.offsets[0].x;g.tz=p.z-g.offsets[0].z
  }
  // Sweep the group above obstructing surfaces, then let gravity take over on release.
  carry(g,dt,snap=false){
    let xMax=edge,zMax=edge
    g.group.forEach((b,i)=>{
      xMax=Math.min(xMax,edge-b.w-Math.abs(g.offsets[i].x))
      zMax=Math.min(zMax,edge-b.l-Math.abs(g.offsets[i].z))
    })
    const dx=clamp(g.tx,-xMax,xMax)-g.x,dz=clamp(g.tz,-zMax,zMax)-g.z
    const f=snap?1:Math.min(1-Math.exp(-dt*35),dt*2.8/(Math.hypot(dx,dz)||1))
    g.x=clamp(g.x+f*dx,-xMax,xMax);g.z=clamp(g.z+f*dz,-zMax,zMax)
    if(!snap){g.vx=.8*g.vx+.2*f*dx/dt;g.vz=.8*g.vz+.2*f*dz/dt}
    let bottom=g.height
    g.group.forEach((b,i)=>{
      const o=g.offsets[i]
      b.x=g.x+o.x;b.z=g.z+o.z
      for(const c of this.tiles)if(c.owner!==b.owner&&over(b,c)&&(c.owner===null||this.grips.get(c.owner)?.order<g.order||!g.order))bottom=Math.max(bottom,c.y+c.h+.001-o.y)
    })
    g.group.forEach((b,i)=>{b.y=bottom+g.offsets[i].y+b.h})
  }
  rackSpace(cards,x){
    // A 34mm grid leaves a 1mm gap between neighbouring standing tiles.
    const slots=[]
    for(const z of [.37,.337]){
      for(let j=-11;j<=12-cards.length;j++){
        const center=(j+(cards.length-1)/2)*.034
        if(this.tiles.some(b=>!cards.includes(b)&&Math.abs(b.z-z)<b.l+.011&&Math.abs(b.x-center)<.017*cards.length+b.w-.00045))continue
        slots.push({x:center,z,cost:Math.abs(center-x)+(z===.37?0:1)})
      }
    }
    return slots.sort((a,b)=>a.cost-b.cost)[0]
  }
  action(what,key){
    if(key===undefined&&this.grips.size>1){this.note='请先放下一手牌';return false}
    if(!['stand','flip','out'].includes(what))return false
    const held=key!==undefined?this.grips.get(key):[...this.grips.values()].at(-1)
    const a=held?.group||this.selected
    if(!a.length||(!held&&a.some(b=>b.owner!==null))){this.note='先点选或抓起麻将';return false}
    if(what==='out'&&a.length!==1){this.note='出牌请单独选一张';return false}
    const dock=what==='stand'&&key===undefined
    const spot=dock&&this.rackSpace(a,held?.rackX??held?.x??a[0].x)
    if(dock&&!spot){this.note='面前空间不足，请先理牌';return false}
    const g=held||{group:a,x:0,z:0,height:.05}
    if(!held){
      for(const b of a){g.x+=b.x/a.length;g.z+=b.z/a.length;b.owner='action'}
      g.tx=g.x;g.tz=g.z
    }
    for(const b of a){
      b.transition={x:b.x,y:b.y,z:b.z,face:b.face,turn:b.turn,time:0,duration:held&&what!=='out'?.145:.24}
      b.face=what==='stand'?0:what==='flip'?(b.face===-1?1:-1):-1
      b.turn=0;size(b)
    }
    this.layout(g,true)
    if(dock){g.tx=spot.x;g.tz=spot.z;g.height=.05}
    if(what==='out'){
      g.tx=0;g.tz=.137;g.height=.078
      for(let slot=0;slot<12;slot++){
        const x=Math.ceil(slot/2)*.035*(slot%2?-1:1)
        if(!this.tiles.some(b=>!a.includes(b)&&Math.abs(b.z-g.tz)<.023+b.l&&Math.abs(b.x-x)<a.length*.017+b.w)){
          g.tx=x;break
        }
      }
    }
    this.carry(g,.016,true)
    if(!held||what==='out'||dock){
      if(held)this.grips.delete(a[0].owner)
      for(const b of a){b.owner=null;b.vx=b.vy=b.vz=0;b.omega=0}
    }
    if(what==='out')this.selected=[]
    this.note={stand:'已立牌',flip:'已翻牌',out:'已出牌'}[what]
    this.idle=false;return true
  }
  release(key,place=true){
    const g=this.grips.get(key)
    if(!g)return
    this.selected=g.group
    if(place&&g.dock){
      const spot=this.rackSpace(g.group,g.rackX)
      if(spot){
        for(const b of g.group){
          b.transition={x:b.x,y:b.y,z:b.z,turn:b.turn,face:b.face,time:0,duration:.17}
          b.face=0;b.turn=0;size(b)
        }
        this.layout(g,true)
        g.tx=spot.x;g.tz=spot.z;g.height=.045
        this.note='已摆到面前'
      }else this.note='面前空间不足，点立牌重试'
    }else{
      // A release has no lateral impulse. Stacking remains available outside the rack.
      const base=g.group[0]
      let best=.017,dx=0,dz=0
      for(const c of this.tiles)if(c.owner===null&&c.face!==0&&base.face!==0){
        const d=Math.hypot(c.x-base.x,c.z-base.z)
        if(d<best){best=d;dx=c.x-base.x;dz=c.z-base.z}
      }
      g.tx=g.x+dx;g.tz=g.z+dz
    }
    this.carry(g,.01,true)
    for(const b of g.group){b.owner=null;b.vx=b.vz=b.vy=0;b.omega=0}
    this.grips.delete(key);this.idle=false
  }
  // A moving fingertip or palm transfers momentum instead of teleporting tiles.
  push(p,q,r,filter=null){
    if(!q||!p||p.y<-.015||p.y>.1)return
    const dx=p.x-q.x,dz=p.z-q.z,v=Math.hypot(dx,dz)
    if(v<.0015||v>.085)return
    const speed=Math.min(.48,v*13)
    let touched=false
    for(const b of this.tiles){
      if(b.owner!==null||b.static||filter&&!filter(b)||Math.abs(b.y-p.y)>b.h+r)continue
      const x=b.x-p.x,z=b.z-p.z
      if(Math.hypot(Math.max(0,Math.abs(x)-b.w),Math.max(0,Math.abs(z)-b.l))>r||x*dx+z*dz<0)continue
      const influence=clamp(1-Math.hypot(x,z)/(r+Math.max(b.w,b.l)),.12,1)
      const impulseX=dx/v*speed*influence,impulseZ=dz/v*speed*influence
      b.vx=clamp(b.vx+impulseX,-.62,.62)
      b.vz=clamp(b.vz+impulseZ,-.62,.62)
      // An off-centre fingertip sweep gives the tile a small, damped spin.
      const leverX=p.x-b.x,leverZ=p.z-b.z
      b.omega=clamp((b.omega||0)+(leverZ*impulseX-leverX*impulseZ)*1600,-8,8)
      touched=true
    }
    if(touched)this.idle=false
  }
  visual(b,dt){
    const a=b.transition
    if(!a)return b
    a.time+=dt
    if(a.time>=a.duration){b.transition=null;return b}
    const u=a.time/a.duration,v=u*u*(3-2*u),lift=Math.sin(Math.PI*u)
    return {x:a.x+(b.x-a.x)*v,y:a.y+(b.y-a.y)*v+.057*lift,z:a.z+(b.z-a.z)*v,
      face:a.face+(b.face-a.face)*v,turn:b.turn+(((a.turn-b.turn+6)%4)-2)*(1-v)}
  }
  step(seconds){
    if(this.idle&&!this.grips.size)return
    const count=Math.max(1,Math.ceil(Math.min(.07,seconds)*100)),dt=Math.max(.0001,Math.min(.07,seconds)/count)
    for(let s=0;s<count;s++){
      for(const g of this.grips.values())this.carry(g,dt)
      const sorted=this.tiles.slice().sort((a,b)=>a.y-b.y)
      for(const b of sorted){
        if(b.owner!==null||b.static)continue
        b.yaw??=0;b.omega??=0
        const lastY=b.y
        b.x+=b.vx*dt;b.z+=b.vz*dt;limit(b)
        let support=floorHeight(b)
        for(const c of sorted){
          if(c===b||!over(b,c))continue
          if(c.y+c.h<=lastY-b.h+.001){
            support=Math.max(support,c.y+c.h)
          }else if(contact(b,c)){
            const dx=b.x-c.x,dz=b.z-c.z
            const sx=b.w+c.w-Math.abs(dx),sz=b.l+c.l-Math.abs(dz)
            const fixed=c.owner!==null||c.static
            if(sx<sz){
              const nx=Math.sign(dx||1)
              b.x+=nx*sx
              const relative=(b.vx-c.vx)*nx
              if(relative<0){
                const impulse=-(1+.16)*relative/(fixed?1:2)
                b.vx+=impulse*nx
                if(!fixed)c.vx-=impulse*nx
                const friction=clamp(-(b.vz-c.vz)*.08,-Math.abs(impulse)*.22,Math.abs(impulse)*.22)
                b.vz+=friction;if(!fixed)c.vz-=friction
              }else b.vx*=-.13
            }else{
              const nz=Math.sign(dz||1)
              b.z+=nz*sz
              const relative=(b.vz-c.vz)*nz
              if(relative<0){
                const impulse=-(1+.16)*relative/(fixed?1:2)
                b.vz+=impulse*nz
                if(!fixed)c.vz-=impulse*nz
                const friction=clamp(-(b.vx-c.vx)*.08,-Math.abs(impulse)*.22,Math.abs(impulse)*.22)
                b.vx+=friction;if(!fixed)c.vx-=friction
              }else b.vz*=-.13
            }
            limit(b);this.sound='hit'
          }
        }
        b.vy=Math.max(-2,b.vy-9.81*dt);b.y+=b.vy*dt
        if(b.y<=support+b.h){
          if(b.vy<-.32)this.sound=support>.01?'hit':'drop'
          b.y=support+b.h;b.vy=0
          const damp=Math.exp(-dt*16)
          b.vx*=damp;b.vz*=damp
          if(Math.hypot(b.vx,b.vz)<.007)b.vx=b.vz=0
          b.omega*=Math.exp(-dt*12)
        }else b.omega*=Math.exp(-dt*1.6)
        b.yaw+=b.omega*dt
        if(b.yaw>Math.PI)b.yaw-=Math.PI*2
        else if(b.yaw< -Math.PI)b.yaw+=Math.PI*2
        if(Math.abs(b.omega)<.015)b.omega=0
      }
      const moving=sorted.some(b=>b.owner===null&&!b.static&&
        (Math.abs(b.vx)+Math.abs(b.vy)+Math.abs(b.vz)>.001||Math.abs(b.omega)>.015))
      this.idle=!moving&&!this.grips.size
    }
  }
}
