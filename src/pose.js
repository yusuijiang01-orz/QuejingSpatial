import * as T from 'three'
// Square-plane pose from a calibrated pinhole camera. Corner order TL TR BR BL.
function solve(a){
  const n=a.length
  for(let i=0;i<n;i++){
    for(let j=i+1;j<n;j++)if(Math.abs(a[j][i])>Math.abs(a[i][i]))[a[i],a[j]]=[a[j],a[i]]
    const f=a[i][i];if(Math.abs(f)<1e-10)return null
    for(let j=i;j<=n;j++)a[i][j]/=f
    for(let k=0;k<n;k++)if(k!==i){
      const v=a[k][i];for(let j=i;j<=n;j++)a[k][j]-=v*a[i][j]
    }
  }
  return a.map(row=>row[n])
}
export function focal(w,h){return Math.max(w,h)*.79}
export function estimate(points,width,height,side,offset){
  const f=focal(width,height),a=[],src=[],dst=[]
  const corners=[[-1,-1],[1,-1],[1,1],[-1,1]]
  for(let i=0;i<4;i++){
    const [x,z]=corners[i].map(t=>t*side/2)
    const u=(points[i].x-width/2)/f,v=(height/2-points[i].y)/f
    src.push(new T.Vector3(x,0,z));dst.push(u,v)
    a.push([x,z,1,0,0,0,-u*x,-u*z,u],[0,0,0,x,z,1,-v*x,-v*z,v])
  }
  const h=solve(a);if(!h)return null
  const x=new T.Vector3(h[0],h[3],-h[6]),z=new T.Vector3(h[1],h[4],-h[7])
  const s=2/(x.length()+z.length())
  const y=z.clone().cross(x).normalize()
  z.crossVectors(x,y).normalize();x.normalize()
  const q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))
  const p=new T.Vector3(h[2]*s,h[5]*s,-s)
  function project(q,p){
    const out=[]
    for(const c of src){
      const b=c.clone().applyQuaternion(q).add(p)
      out.push(-b.x/b.z,-b.y/b.z)
    }
    return out
  }
  function delta(d){
    const rot=new T.Quaternion().setFromEuler(new T.Euler(...d.slice(3)))
    return [rot.multiply(q),p.clone().add(new T.Vector3(...d.slice(0,3)))]
  }
  // Refine against all four observed corners. No accumulated camera transforms.
  for(let k=0;k<6;k++){
    const uv=project(q,p),err=uv.map((v,i)=>dst[i]-v)
    const j=Array.from({length:6},(_,k)=>{
      const d=Array(6).fill(0);d[k]=1e-5
      return project(...delta(d)).map((v,i)=>(v-uv[i])*1e5)
    })
    const d=solve(j.map((row,i)=>[...j,err].map((r,k)=>row.reduce((sum,x,l)=>sum+x*r[l],i===k?.000001:0))))
    if(!d)return null
    const [qq,pp]=delta(d);q.copy(qq);p.copy(pp)
  }
  const error=Math.hypot(...project(q,p).map((v,i)=>v-dst[i]))*f/2
  q.invert();p.negate().applyQuaternion(q);p.y-=offset
  if(!(p.y>.065&&p.length()<5&&error<Math.max(5,width*.035)))return null
  return {p,q,error}
}