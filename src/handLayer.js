import * as T from 'three'
import {buffers,makeMatte} from './matte.js'
export function handLayer(scene,camera){
  const image=document.createElement('canvas'),ctx=image.getContext('2d',{willReadFrequently:true,alpha:false})
  let scratch,last,background,nextBackground=0,skinTone=null
  const layers=[0,1].map(()=>{
    const depthCanvas=document.createElement('canvas'),depthCtx=depthCanvas.getContext('2d')
    const depthTexture=new T.CanvasTexture(depthCanvas);depthTexture.colorSpace=T.NoColorSpace
    depthTexture.magFilter=depthTexture.minFilter=T.LinearFilter
    const uniforms={photo:{value:null},depthMap:{value:depthTexture},hasDepth:{value:0},depth:{value:.3},contact:{value:new T.Vector2()},extent:{value:new T.Vector2(1,1)}}
    const material=new T.ShaderMaterial({
      transparent:true,depthWrite:false,depthTest:true,uniforms,
      vertexShader:`

        varying vec2 st;
        void main(){
          st=vec2(uv.x,1.-uv.y);
          gl_Position=vec4(position.xy,0.,1.);
        }`,
      fragmentShader:`
        uniform sampler2D photo,depthMap;
        uniform float depth,hasDepth;
        uniform vec2 contact,extent;
        uniform mat4 projectionMatrix;
        varying vec2 st;
        void main(){
          gl_FragColor=texture2D(photo,st);
          if(gl_FragColor.a<.005)discard;
          vec2 v=(st-contact)/extent;
          // Only the contact patch can go behind the held tile. Do not slice
          // the palm against the near rail with a single constant-depth plane.
          float fallback=mix(.065,depth-.025*clamp(v.y,-1.,1.),1.-smoothstep(.7,1.,length(v)));
          vec4 measured=texture2D(depthMap,st);
          float d=hasDepth>.5&&measured.a>.02?.05+measured.r*1.65:fallback;
          vec4 pos=projectionMatrix*vec4(0.,0.,-max(.045,d),1.);
          gl_FragDepth=.5+.5*pos.z/pos.w;
          #include <colorspace_fragment>
        }`
    })
    const mesh=new T.Mesh(new T.PlaneGeometry(2,2),material)
    mesh.frustumCulled=false;mesh.renderOrder=40;mesh.visible=false;scene.add(mesh)
    return {mesh,uniforms,depthCanvas,depthCtx,depthTexture}
  })
  function reset(){
    last=null;background=null;nextBackground=0;skinTone=null
    for(const l of layers)l.mesh.visible=false
  }
  function depthMap(layer,points,depths,span){
    const c=layer.depthCtx,w=layer.depthCanvas.width,h=layer.depthCanvas.height
    c.clearRect(0,0,w,h)
    if(!depths||depths.length!==21||depths.some(d=>!Number.isFinite(d)||d<.05||d>2.5))return false
    const code=d=>Math.round(Math.max(0,Math.min(1,(d-.05)/1.65))*255)
    const ink=d=>`rgb(${code(d)},0,0)`
    const palm=[0,5,9,13,17],mean=palm.reduce((sum,i)=>sum+depths[i],0)/palm.length
    c.beginPath();palm.forEach((i,n)=>n?c.lineTo(points[i].x,points[i].y):c.moveTo(points[i].x,points[i].y))
    c.closePath();c.fillStyle=ink(mean);c.fill()
    const links=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],
      [0,9],[9,10],[10,11],[11,12],[0,13],[13,14],[14,15],[15,16],
      [0,17],[17,18],[18,19],[19,20],[5,9],[9,13],[13,17]]
    c.lineCap='round';c.lineJoin='round'
    for(const [a,b] of links){
      const p=points[a],q=points[b],gradient=c.createLinearGradient(p.x,p.y,q.x,q.y)
      gradient.addColorStop(0,ink(depths[a]));gradient.addColorStop(1,ink(depths[b]))
      c.strokeStyle=gradient;c.lineWidth=Math.max(3,span*(a===0||b===0?.12:.085))
      c.beginPath();c.moveTo(p.x,p.y);c.lineTo(q.x,q.y);c.stroke()
    }
    for(let i=0;i<21;i++){
      c.beginPath();c.arc(points[i].x,points[i].y,Math.max(2,span*.055),0,Math.PI*2)
      c.fillStyle=ink(depths[i]);c.fill()
    }
    layer.depthTexture.needsUpdate=true
    return true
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
      const model=makeMatte(raw,w,h,pts,t.span*scale,fixed?background:null,l.tex.image.data,scratch)
      l.mesh.visible=!!model
      if(!model)continue
      l.tex.needsUpdate=true
      if(i===0||!skinTone){
        const sample=[model.r,model.g,model.b]
        skinTone=skinTone?skinTone.map((v,k)=>v*.84+sample[k]*.16):sample
      }
      u.hasDepth.value=depthMap(l,pts,t.depths,t.span*scale)?1:0
      const target=t.target
      // Compare the matte to held tile depth. An open hand stays in front of the felt.
      if(t.pinched&&target&&target.owner===t.key){
        const center=new T.Vector3(target.x,target.y,target.z).sub(camera.position).applyQuaternion(inverse)
        u.depth.value=Math.max(.07,-center.z-.013)
        const radius=.042*camera.userData.f/u.depth.value
        u.contact.value.set(t.cursor.x/width,t.cursor.y/height)
        u.extent.value.set(radius/width,radius/height)
      }else{
        const measured=t.depths?.filter(d=>Number.isFinite(d)&&d>.05&&d<2.5)||[]
        u.depth.value=measured.length?measured.reduce((sum,d)=>sum+d,0)/measured.length:.3
        u.contact.value.set(-5,-5)
      }
    }
  }
  function expire(tracks,now){
    for(const [i,l] of layers.entries())if(!tracks[i]||now-tracks[i].time>.14)l.mesh.visible=false
  }
  return {reset,capture,expire,skinTone:()=>skinTone}
}