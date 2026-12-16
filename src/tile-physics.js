// 2D rigid-body contact for rectangular mahjong tiles on the felt plane.
// Tile yaw follows Three.js' positive Y rotation. Half-extents are already
// adjusted for the discrete quarter-turn stored in tile.turn.
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const angle=b=>Number.isFinite(b.yaw)?b.yaw:0
function trig(b){
  const a=angle(b)
  if(b._contactAngle!==a){
    b._contactAngle=a;b._contactCos=Math.cos(a);b._contactSin=Math.sin(a)
  }
  return [b._contactCos,b._contactSin]
}

function axes(b){
  const [c,s]=trig(b)
  return [[c,-s],[s,c]]
}

export function projectedRadius(b,nx,nz){
  const [c,s]=trig(b)
  return b.w*Math.abs(c*nx-s*nz)+b.l*Math.abs(s*nx+c*nz)
}

export function overlapInfo(a,b){
  const dx=a.x-b.x,dz=a.z-b.z
  // Cheap rotated-AABB rejection keeps the 144-tile broad phase inexpensive.
  const ax=projectedRadius(a,1,0),az=projectedRadius(a,0,1)
  const bx=projectedRadius(b,1,0),bz=projectedRadius(b,0,1)
  if(Math.abs(dx)>=ax+bx-.00001||Math.abs(dz)>=az+bz-.00001)return null
  let depth=Infinity,nx=0,nz=0
  for(const axis of [...axes(a),...axes(b)]){
    const d=dx*axis[0]+dz*axis[1]
    const overlap=projectedRadius(a,...axis)+projectedRadius(b,...axis)-Math.abs(d)
    if(overlap<=.00001)return null
    if(overlap<depth){
      depth=overlap
      const sign=d<0?-1:1
      nx=axis[0]*sign;nz=axis[1]*sign
    }
  }

  // Approximate the shared contact patch by the midpoint of the overlapping
  // support intervals. This gives off-centre impacts a real lever arm.
  const tx=-nz,tz=nx
  const an=a.x*nx+a.z*nz, bn=b.x*nx+b.z*nz
  const at=a.x*tx+a.z*tz, bt=b.x*tx+b.z*tz
  const tangentLo=Math.max(at-projectedRadius(a,tx,tz),bt-projectedRadius(b,tx,tz))
  const tangentHi=Math.min(at+projectedRadius(a,tx,tz),bt+projectedRadius(b,tx,tz))
  const tangent=(tangentLo+tangentHi)*.5
  const normal=(an-projectedRadius(a,nx,nz)+bn+projectedRadius(b,nx,nz))*.5
  return {depth,nx,nz,contactX:nx*normal+tx*tangent,contactZ:nz*normal+tz*tangent}
}

export function rayBox(b,r,pad=0){
  const [c,s]=trig(b)
  const dx=r.o[0]-b.x,dz=r.o[2]-b.z
  const origin=[c*dx-s*dz,r.o[1]-b.y,s*dx+c*dz]
  const direction=[c*r.d[0]-s*r.d[2],r.d[1],s*r.d[0]+c*r.d[2]]
  const half=[b.w+pad,b.h+pad,b.l+pad]
  let lo=0,hi=8
  for(let i=0;i<3;i++){
    if(Math.abs(direction[i])<1e-7){
      if(Math.abs(origin[i])>half[i])return Infinity
      continue
    }
    const a=(-half[i]-origin[i])/direction[i]
    const z=(half[i]-origin[i])/direction[i]
    lo=Math.max(lo,Math.min(a,z));hi=Math.min(hi,Math.max(a,z))
    if(lo>hi)return Infinity
  }
  return lo
}

export function closestPoint(b,x,z){
  const [c,s]=trig(b)
  const dx=x-b.x,dz=z-b.z
  const localX=clamp(c*dx-s*dz,-b.w,b.w)
  const localZ=clamp(s*dx+c*dz,-b.l,b.l)
  return {x:b.x+c*localX+s*localZ,z:b.z-s*localX+c*localZ}
}

function inertia(b){
  return Math.max((b.w*b.w+b.l*b.l)/3,1e-7)
}
function crossY(rx,rz,x,z){return rz*x-rx*z}
function contactVelocity(b,rx,rz,fixed){
  if(fixed)return {x:0,z:0}
  const omega=b.omega||0
  return {x:(b.vx||0)+omega*rz,z:(b.vz||0)-omega*rx}
}
function applyImpulse(b,rx,rz,x,z,sign,invMass,invInertia){
  if(!invMass)return
  b.vx=(b.vx||0)+x*sign*invMass
  b.vz=(b.vz||0)+z*sign*invMass
  b.omega=(b.omega||0)+crossY(rx,rz,x*sign,z*sign)*invInertia
}

export function resolveContact(a,b,hit,restitution=.14,friction=.3){
  const fixed=b.owner!==null||b.static
  const invA=1,invB=fixed?0:1,invIA=1/inertia(a),invIB=fixed?0:1/inertia(b)
  const ax=hit.contactX-a.x,az=hit.contactZ-a.z
  const bx=hit.contactX-b.x,bz=hit.contactZ-b.z
  const va=contactVelocity(a,ax,az,false),vb=contactVelocity(b,bx,bz,fixed)
  const rvx=va.x-vb.x,rvz=va.z-vb.z
  const vn=rvx*hit.nx+rvz*hit.nz
  const raN=crossY(ax,az,hit.nx,hit.nz),rbN=crossY(bx,bz,hit.nx,hit.nz)
  const denomN=invA+invB+raN*raN*invIA+rbN*rbN*invIB
  let impulse=0
  if(vn<-.0005){
    impulse=-(1+restitution)*vn/denomN
    const jx=hit.nx*impulse,jz=hit.nz*impulse
    applyImpulse(a,ax,az,jx,jz,1,invA,invIA)
    applyImpulse(b,bx,bz,jx,jz,-1,invB,invIB)

    // Coulomb friction at the same contact patch transfers spin as well as
    // lateral momentum; the impulse is capped by the normal impact.
    const tx=-hit.nz,tz=hit.nx
    const va2=contactVelocity(a,ax,az,false),vb2=contactVelocity(b,bx,bz,fixed)
    const vt=(va2.x-vb2.x)*tx+(va2.z-vb2.z)*tz
    const raT=crossY(ax,az,tx,tz),rbT=crossY(bx,bz,tx,tz)
    const denomT=invA+invB+raT*raT*invIA+rbT*rbT*invIB
    const jt=clamp(-vt/denomT,-friction*impulse,friction*impulse)
    applyImpulse(a,ax,az,tx*jt,tz*jt,1,invA,invIA)
    applyImpulse(b,bx,bz,tx*jt,tz*jt,-1,invB,invIB)
  }

  // Split positional correction prevents persistent overlap without adding
  // artificial kinetic energy. Held tiles behave as immovable colliders.
  const correction=Math.max(0,hit.depth-.00002)*.88/(invA+invB)
  a.x+=hit.nx*correction*invA;a.z+=hit.nz*correction*invA
  if(invB){b.x-=hit.nx*correction*invB;b.z-=hit.nz*correction*invB}
  return {impulse,closingSpeed:Math.max(0,-vn)}
}
