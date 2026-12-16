import * as T from 'three'

// Metres above the felt. Compose at a seated eye line with the closest
// 44.1 cm row filling about 54% of a landscape phone.
export function seated(w,h,zoom=1){
  const f=Math.min((w<h?1.12:.755)*w,1.67*h)*zoom
  const pitch=Math.atan(.262/.559)-Math.atan(.148*h/f)
  return {p:new T.Vector3(0,.284,.94),
    q:new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-pitch),f}
}
// A camera-backed view always uses a measured pose. The seated fallback
// is available only to the explicit, camera-free touch practice mode.
export class Seat {
  constructor(w,h){this.w=w;this.h=h;this.zoom=1}
  register(pose){this.raw=pose}
  camera(realF){
    if(this.raw)return {...this.raw,f:realF}
    if(realF>0)throw Error('Missing plane pose')
    return seated(this.w,this.h,this.zoom)
  }
}
