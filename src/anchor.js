import cv from 'jsfeat'
import * as T from 'three'
import {seated} from './seat.js'
import {estimate,focal} from './pose.js'

// All feature coordinates live on the uncropped sensor image. The first capture
// remains immutable. Predict from the last warp but refit to the first image.
const matrix=()=>new cv.matrix_t(3,3,cv.F64_t|cv.C1_t)
const identity=()=>{const a=matrix();a.data.set([1,0,0,0,1,0,0,0,1]);return a}
const mono=(w,h)=>new cv.matrix_t(w,h,cv.U8C1_t)
function pyramid(w,h){
  const p=new cv.pyramid_t(4);p.allocate(w,h,cv.U8C1_t);return p
}
function project(m,x,y){
  const a=m.data,d=a[6]*x+a[7]*y+a[8]
  return {x:(a[0]*x+a[1]*y+a[2])/d,y:(a[3]*x+a[4]*y+a[5])/d}
}
export function guide(w,h){
  const pose=seated(w,h),f=focal(w,h)
  const inverse=pose.q.clone().invert()
  return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,z])=>{
    const v=new T.Vector3(.34*x,0,.34*z).sub(pose.p).applyQuaternion(inverse)
    return {x:w/2-f*v.x/v.z,y:h/2+f*v.y/v.z}
  })
}
function inside(c,x,y){
  return c.every((p,i)=>{
    const q=c[(i+1)%4],dx=q.x-p.x,dy=q.y-p.y
    return dx*(y-p.y)-dy*(x-p.x)>6*Math.hypot(dx,dy)
  })
}
function candidates(img,corners){
  // Pick the strongest 2-directional gradient per cell. Straight edges
  // alone cannot constrain 2D motion. No features outside the support plane.
  const w=img.cols,h=img.rows,src=img.data,parts=new Map()
  for(let y=14;y<h-14;y+=2)for(let x=14;x<w-14;x+=2){
    const i=y*w+x
    if(Math.abs(src[i+1]-src[i-1])+Math.abs(src[i+w]-src[i-w])<18||!inside(corners,x,y))continue
    let xx=0,yy=0,xy=0
    for(let v=-2;v<=2;v++)for(let u=-2;u<=2;u++){
      const k=i+v*w+u,dx=src[k+1]-src[k-1],dy=src[k+w]-src[k-w]
      xx+=dx*dx;yy+=dy*dy;xy+=dx*dy
    }
    const score=(xx+yy-Math.hypot(xx-yy,2*xy))*.5
    const key=(x>>4)+128*(y>>4)
    if(score>2400&&score>(parts.get(key)?.score||0))parts.set(key,{x,y,score})
  }
  return [...parts.values()].sort((a,b)=>b.score-a.score).slice(0,180)
}
function spread(points){
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y)
  return [Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]
}
function validPatch(src,dst,x,y,u,v,w){
  let a=0,b=0,aa=0,bb=0,ab=0
  const start=y*w+x,other=Math.round(v)*w+Math.round(u)
  for(let j=-4;j<=4;j++)for(let i=-4;i<=4;i++){
    const d=j*w+i,s=src[start+d],t=dst[other+d]
    a+=s;b+=t;aa+=s*s;bb+=t*t;ab+=s*t
  }
  const cross=ab-a*b/81
  return cross>0&&cross*cross>.52*(aa-a*a/81)*(bb-b*b/81)
}
export class PlaneAnchor{
  constructor(image,corners,side){
    const {width:w,height:h}=image
    this.w=w;this.h=h;this.side=side;this.corners=corners
    this.home=estimate(corners,w,h,side,0)
    if(!this.home||!inside(corners,corners.reduce((a,b)=>a+b.x,0)/4,corners.reduce((a,b)=>a+b.y,0)/4))throw Error('请从左上开始，顺时针标出平整的正方形')
    this.src=pyramid(w,h);this.dst=pyramid(w,h);this.raw=mono(w,h)
    cv.imgproc.grayscale(image.data,w,h,this.src.data[0])
    this.src.build(this.src.data[0])
    const features=candidates(this.src.data[0],corners),n=features.length
    this.extent=spread(features)
    if(n<20||this.extent[0]<w*.19||this.extent[1]<h*.12)throw Error('桌面纹理不足，请换有细节的桌垫或使用定位卡')
    this.features=features
    this.xy=Float32Array.from(features.flatMap(p=>[p.x,p.y]))
    this.uv=new Float32Array(n*2);this.ok=new Uint8Array(n)
    this.inliers=mono(n,1);this.kernel=new cv.motion_model.homography2d()
    this.H=identity();this.missing=0
  }
  track(image){
    if(image.width!==this.w||image.height!==this.h)return null
    cv.imgproc.grayscale(image.data,this.w,this.h,this.raw)
    const fit=this.match(this.missing&&this.missing%3===0?identity():this.H)
    if(!fit)this.missing++
    else this.missing=0
    return fit
  }
  match(predicted){
    const {src,dst,w,h,features,xy,uv,ok}=this
    cv.imgproc.warp_perspective(this.raw,dst.data[0],predicted,0)
    dst.build(dst.data[0])
    cv.optical_flow_lk.track(src,dst,xy,uv,features.length,15,18,ok,.02,.0002)
    const a=[],b=[]
    for(let i=0;i<features.length;i++)if(ok[i]){
      const u=uv[2*i],v=uv[2*i+1],pt=features[i]
      if(!validPatch(src.data[0].data,dst.data[0].data,pt.x,pt.y,u,v,w))continue
      const mapped=project(predicted,u,v)
      if(mapped.x<6||mapped.y<6||mapped.x>w-6||mapped.y>h-6)continue
      a.push(pt);b.push(mapped)
    }
    if(a.length<8)return null
    const H=matrix()
    if(!cv.motion_estimator.ransac(new cv.ransac_params_t(4,2,.5,.995),this.kernel,a,b,a.length,H,this.inliers,160))return null
    const A=[],B=[]
    for(let i=0;i<a.length;i++)if(this.inliers.data[i]){A.push(a[i]);B.push(b[i])}
    if(A.length<Math.max(7,a.length*.42,features.length*.07))return null
    const range=spread(A)
    if(range.some((d,i)=>d<this.extent[i]*.2))return null
    if(!this.kernel.run(A,B,H,A.length))return null
    const corners=this.corners.map(({x,y})=>project(H,x,y))
    const pose=estimate(corners,w,h,this.side,0)
    if(!pose||pose.error>Math.max(5,this.home.error+3))return null
    // Pin the centre of the rendered plane to the measured homography.
    // A least squares rigid fit otherwise trades centre position for corner errors.
    const local=this.home.p.clone().negate().applyQuaternion(this.home.q.clone().invert())
    const f=focal(w,h)
    const goal=project(H,w/2-f*local.x/local.z,h/2+f*local.y/local.z)
    const at=pose.p.clone().negate().applyQuaternion(pose.q.clone().invert())
    const correction=new T.Vector3(at.x+(goal.x-w/2)*at.z/f,at.y-(goal.y-h/2)*at.z/f,0)
    pose.p.add(correction.applyQuaternion(pose.q))
    this.H=H
    return {...pose,count:A.length}
  }
}
