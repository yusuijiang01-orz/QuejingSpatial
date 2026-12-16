import * as T from 'three'
import {buffers,makeMatte} from './matte.js'
export function handLayer(scene,camera){
  const image=document.createElement('canvas'),ctx=image.getContext('2d',{willReadFrequently:true,alpha:false})
  let scratch,last,background,nextBackground=0
  const layers=[0,1].map(()=>{
    const uniforms={photo:{value:null},depth:{value:.3},contact:{value:new T.Vector2()},extent:{value:new T.Vector2(1,1)}}
    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,depthTest:true,uniforms,
      vertexShader:`

        varying vec2 st;
        void main(){
          st=vec2(uv.x,1.-uv.y);
          gl_Position=vec4(position.xy,0.,1.);
        }`,
      fragmentShader:`
        uniform sampler2D photo;
        uniform float depth;
        uniform vec2 contact,extent;
        uniform mat4 projectionMatrix;
        varying vec2 st;
        void main(){
          gl_FragColor=texture2D(photo,st);
          if(gl_FragColor.a<.005)discard;
          vec2 v=(st-contact)/extent;
          // Only the contact patch can go behind the held tile. Do not slice
          // the palm against the near rail with a single constant-depth plane.
          float d=mix(.065,depth-.025*clamp(v.y,-1.,1.),1.-smoothstep(.7,1.,length(v)));
          vec4 pos=projectionMatrix*vec4(0.,0.,-max(.045,d),1.);
          gl_FragDepth=.5+.5*pos.z/pos.w;
          #include <colorspace_fragment>
        }`
    })
    const mesh=new T.Mesh(new T.PlaneGeometry(2,2),material)
    mesh.frustumCulled=false;mesh.renderOrder=40;mesh.visible=false;scene.add(mesh)
    return {mesh,uniforms}
  })
  function reset(){
    last=null;background=null;nextBackground=0
    for(const l of layers)l.mesh.visible=false
  }
  function capture(video,view,width,height,tracks,now,fixed){
    const scale=Math.min(1,896/Math.max(width,height))
    const w=Math.round(width*scale),h=Math.round(height*scale)
    if(image.width!==w||image.height!==h||!scratch){
      reset();image.width=w;image.height=h
      scratch=buffers(w*h)
      for(const l of layers){
        l.tex?.dispose()
        l.tex=new T.DataTexture(new Uint8Array(w*h*4),w,h)
        l.tex.colorSpace=T.SRGBColorSpace
        l.tex.magFilter=l.tex.minFilter=T.LinearFilter
        l.uniforms.photo.value=l.tex
      }
    }
    if(!tracks.length&&(!fixed||now<nextBackground))return
    ctx.setTransform(w/width,0,0,h/height,0,0);view.draw(ctx)
    const raw=ctx.getImageData(0,0,w,h).data
    if(!tracks.length){
      if(fixed){
        background=last;last=raw;nextBackground=now+.35
      }
      return
    }
    const inverse=camera.quaternion.clone().invert()
    for(const [i,t] of tracks.entries()){
      const l=layers[i],u=l.uniforms
      if(t.time!==now)continue
      const pts=t.p.map(p=>({x:p.x*w/width,y:p.y*h/height}))
      const valid=makeMatte(raw,w,h,pts,t.span*scale,fixed?background:null,l.tex.image.data,scratch)
      l.mesh.visible=valid
      if(!valid)continue
      l.tex.needsUpdate=true
      const target=t.target
      // Compare the matte to held tile depth. An open hand stays in front of the felt.
      if(t.pinched&&target&&target.owner===t.key){
        const center=new T.Vector3(target.x,target.y,target.z).sub(camera.position).applyQuaternion(inverse)
        u.depth.value=Math.max(.07,-center.z-.013)
        const radius=.042*camera.userData.f/u.depth.value
        u.contact.value.set(t.cursor.x/width,t.cursor.y/height)
        u.extent.value.set(radius/width,radius/height)
      }else{
        u.depth.value=.065
        u.contact.value.set(-5,-5)
      }
    }
  }
  function expire(tracks,now){
    for(const [i,l] of layers.entries())if(!tracks[i]||now-tracks[i].time>.14)l.mesh.visible=false
  }
  return {reset,capture,expire}
}