import {Table,at} from './table.js'
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
const midpoint=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2})
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
const rayMid=(a,b)=>({o:a.o,d:a.d.map((v,i)=>(v+b.d[i])/2)})
const angle=p=>Math.atan2(p[5].y-p[17].y,p[5].x-p[17].x)
function fit(t,h){
  const a=t.p[0],b=h.p[0]
  return Math.hypot(a.x+t.vx-b.x,a.y+t.vy-b.y)/Math.max(t.span,h.span)+(t.side&&h.side&&t.side!==h.side?1.25:0)
}
export class Hands extends Table {
  expire(now){
    this.tracks=this.tracks.filter(t=>{
      if(now-t.time<.31)return true
      this.release(t.key,false);return false
    })
  }
  observe(hands,now){
    this.expire(now)
    for(const h of hands)h.span=(gap(h.p[0],h.p[9])+gap(h.p[5],h.p[17]))/2
    const valid=hands.filter(h=>h.span>10&&h.p.length===21).slice(0,2)
    const pairs=[]
    for(const t of this.tracks)for(const h of valid)pairs.push({t,h,c:fit(t,h)})
    const matched=new Set(),used=new Set()
    for(const {t,h,c} of pairs.sort((a,b)=>a.c-b.c)){
      if(c>2.2||matched.has(t)||used.has(h))continue
      matched.add(t);used.add(h);this.update(t,h,now)
    }
    for(const h of valid)if(!used.has(h)&&this.tracks.length<2){
      const t={key:++this.serial,side:h.side,p:h.p,close:0,open:0,pinched:false,vx:0,vy:0}
      this.tracks.push(t);this.update(t,h,now)
    }
  }
  update(t,h,now){
    const {p,r,span}=h,k=t.key
    t.vx=p[0].x-t.p[0].x;t.vy=p[0].y-t.p[0].y
    t.sample=h;t.time=now;t.span=span;t.p=p;t.depths=h.depths||h.estimated
    const aim=rayMid(r[4],r[8]),ratio=gap(p[4],p[8])/span
    t.cursor=midpoint(p[4],p[8]);t.aim=aim
    t.close=ratio<.42?t.close+1:0;t.open=ratio>.58?t.open+1:0
    const fingerDepth=[p[4].depth,p[8].depth].filter(d=>d>.08&&d<3)
    const depth=fingerDepth.length?Math.min(...fingerDepth):0
    const y=depth?aim.o[1]+aim.d[1]*depth:null
    if(!t.pinched&&t.close>=2){
      t.pinched=true;t.startAngle=angle(p);t.startSpan=span;t.rotated=false
      const pick=this.pick(aim)
      if(y===null||Math.abs(y-(pick?.y||0))<.16)this.grab(k,aim)
    }
    if(t.pinched&&t.open>=2){
      this.release(k);t.pinched=false;t.blockPushUntil=now+.4
    }
    const g=this.grips.get(k)
    if(g&&t.open===0){
      const change=wrap(angle(p)-t.startAngle)
      if(Math.abs(change)<.35)t.rotated=false
      if(!t.rotated&&Math.abs(change)>1.02){
        this.action(change>0?'stand':'flip',k);t.rotated=true
      }
      const height=y===null?.064+.25*(span/t.startSpan-1):y-.012
      this.move(k,aim,height)
    }
    // A finger can nudge a tile when pointing. Disable contact during pinch preparation.
    const joint=(i,height)=>{
      const a=r[i],d=p[i].depth
      if(d>.08&&d<3)return {x:a.o[0]+a.d[0]*d,y:a.o[1]+a.d[1]*d,z:a.o[2]+a.d[2]*d}
      const q=at(a,height);return q&&{...q,y:height}
    }
    const contactIds=[4,8,12,16,20,9]
    const contacts=contactIds.map(i=>joint(i,i===9?.066:.027))
    if(h.estimated){
      contactIds.forEach((id,k)=>{
        const d=h.estimated[id],a=r[id],y=a.o[1]+a.d[1]*d
        if(y>-.012&&y<.085)contacts[k]={x:a.o[0]+a.d[0]*d,y,z:a.o[2]+a.d[2]*d,near:true}
      })
    }
    const pointing=gap(p[8],p[0])>1.5*span&&gap(p[12],p[0])<1.32*span
    const openPalm=[8,12,16,20].filter(i=>gap(p[i],p[0])>1.22*span).length>=3
    if(!t.pinched&&(pointing||openPalm)&&t.contacts&&now>(t.blockPushUntil||0)){
      contacts.forEach((q,i)=>{
        const previous=t.contacts[i]
        const tracked=!!p[contactIds[i]].depth||q?.near&&previous?.near
        if(q&&previous&&(tracked||openPalm&&i!==5))this.push(q,previous,i===5?.024:.013)
      })
    }
    t.contacts=contacts
    t.target=g?g.group[0]:this.pick(aim)
  }
}
export function snapshot(game,dt,now){
  game.expire(now);game.step(dt)
  const result={tiles:game.tiles.map(b=>{const a=game.visual(b,dt);return [a.x,a.y,a.z,a.face,a.turn,b.id]}),count:game.count,
    hands:game.tracks.length,held:[...game.grips.values()].reduce((n,g)=>n+g.group.length,0),note:game.note,sound:game.sound}
  game.sound='';return result
}
