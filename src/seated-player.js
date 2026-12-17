import * as T from 'three'
// Original anime-style seated character.
export function player(scene){
 const body=new T.Group();scene.add(body)
 const head=new T.Group();body.add(head);head.position.set(0,.235,0)
 const mat=c=>new T.MeshStandardMaterial({color:c,roughness:.74})
 const skin=mat(0xffd7c8),hair=mat(0xd9cedf),shade=mat(0xb4a2c6),pink=mat(0xe9a8bc),cloth=mat(0x594674),white=mat(0xffeee3),gold=mat(0xe3bd83),ink=mat(0x55374e)
 const ball=new T.SphereGeometry(1,36,24)
 function oval(p,m,x,y,z,a,b,c){
  const o=new T.Mesh(ball,m);p.add(o);o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=true;return o
 }
 function curve(p,m,r,pts){
  const o=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),20,r,8,false),m)
  p.add(o);return o
 }
 oval(body,cloth,0,.025,-.016,.163,.16,.08)
 oval(body,cloth,0,.106,-.01,.178,.049,.07)
 oval(body,skin,0,.155,0,.037,.057,.035)
 oval(body,white,0,.12,.045,.078,.033,.025)
 oval(body,pink,0,.105,.07,.023,.019,.012)
 for(const s of [-1,1]){
  const bow=oval(body,pink,s*.029,.104,.073,.024,.014,.012);bow.rotation.z=s*.35
  curve(body,gold,.0015,[[s*.045,.14,.053],[s*.067,.11,.055],[s*.092,.08,.056]])
 }
 oval(head,skin,0,0,0,.101,.106,.083)
 oval(head,hair,0,.028,-.034,.113,.112,.085)
 const eyes=[]
 for(const s of [-1,1]){
  oval(head,hair,s*.091,-.031,-.018,.029,.095,.053)
  const ear=oval(head,hair,s*.065,.115,-.014,.034,.066,.029)
  ear.rotation.z=-s*.32
  ear.geometry=ball.clone()
  const ep=ear.geometry.attributes.position
  for(let i=0;i<ep.count;i++){
   const y=ep.getY(i),k=1-.69*Math.max(0,y)
   ep.setX(i,ep.getX(i)*k);ep.setZ(i,ep.getZ(i)*k)
  }
  ear.geometry.computeVertexNormals()
  const inner=oval(head,pink,s*.067,.125,.009,.018,.041,.012);inner.rotation.z=-s*.32
  oval(head,hair,s*.096,-.092,-.018,.028,.061,.042)
  oval(head,gold,s*.096,-.064,.026,.012,.008,.012)
  const eye=new T.Group();head.add(eye);eye.position.set(s*.039,-.011,.074);eye.rotation.y=s*.32;eyes.push(eye)
  oval(eye,white,0,0,0,.031,.028,.01)
  oval(eye,shade,0,-.001,.009,.022,.026,.008)
  oval(eye,ink,0,.004,.015,.012,.021,.006)
  oval(eye,white,-.007,.015,.021,.006,.007,.003)
  curve(eye,ink,.0025,[[-.03,0,0],[-.015,.024,.009],[.014,.026,.008],[.032,.009,0]])
  oval(head,pink,s*.065,-.044,.062,.022,.009,.008)
  const strand=oval(head,hair,s*.036,.067,.057,.043,.051,.027)
  strand.rotation.z=s*.58
 }
 const bang=oval(head,hair,0,.07,.065,.023,.049,.022);bang.rotation.z=-.31
 curve(head,ink,.0018,[[-.014,-.061,.066],[0,-.064,.072],[.014,-.061,.066]])
 let t=0,yaw=0,lean=0
 return (targets,dt,enabled)=>{
  body.visible=enabled;if(!enabled)return false
  t+=dt
  const p=targets[2]?.pose
  lean=T.MathUtils.damp(lean,targets[2]?.reach||0,8,dt)
  yaw=T.MathUtils.damp(yaw,p?T.MathUtils.clamp(p.x*2,-.5,.5):.1*Math.sin(t*1.4),5,dt)
  body.position.set(0,-.007*lean+.002*Math.sin(t*2),-.64+.065*lean)
  body.rotation.x=.12*lean
  head.rotation.set(.12+.13*lean,yaw,.035*Math.sin(t*1.2))
  const blink=Math.max(0,1-Math.abs(t%3.7-1.8)/.12)
  for(const e of eyes)e.scale.y=1-.97*blink
  return true
 }
}
