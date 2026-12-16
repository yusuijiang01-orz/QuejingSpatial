// Camera pixels are the only source of visibility. Landmarks constrain a search area,
// they never punch holes into the table. The matte and RGB are from the same frame.
const clamp=v=>Math.max(0,Math.min(1,v))
function median(a){return a.sort((x,y)=>x-y)[Math.floor(a.length/2)]}
function profile(rgb,w,h,p,span){
  const reds=[],blues=[],ys=[],rs=[],gs=[],bs=[]
  const radius=Math.max(1,Math.round(span*.038))
  const palm={x:(p[0].x+p[9].x)*.5,y:(p[0].y+p[9].y)*.5}
  for(const q of [palm,...[1,2,3,5,6,7,9,10,13,14,17,18].map(i=>p[i])]){
    for(let y=Math.round(q.y)-radius;y<=q.y+radius;y+=radius)
      for(let x=Math.round(q.x)-radius;x<=q.x+radius;x+=radius){
        if(x<0||x>=w||y<0||y>=h)continue
        const k=(y*w+x)*4,r=rgb[k],g=rgb[k+1],b=rgb[k+2],lum=(r+g+b)/3
        if(lum<16||lum>249)continue
        const gain=180/(lum+65)
        reds.push((r-g)*gain);blues.push((r-b)*gain);ys.push(lum);rs.push(r);gs.push(g);bs.push(b)
      }
  }
  if(reds.length<8)return null
  return {red:median(reds),blue:median(blues),lum:median(ys),r:median(rs),g:median(gs),b:median(bs)}
}
export function makeMatte(rgb,w,h,p,span,bg,output,space){
  const model=profile(rgb,w,h,p,span)
  output.fill(0)
  if(!model||span<8)return false
  const {prior,score,queue,seen}=space
  prior.fill(0);score.fill(0);seen.fill(0)
  let left=w,top=h,right=0,bottom=0
  function bone(a,b,r,s){
    const dx=b.x-a.x,dy=b.y-a.y,dd=dx*dx+dy*dy||1
    const extent=Math.max(r,s)*1.9
    const x0=Math.max(0,Math.floor(Math.min(a.x,b.x)-extent)),x1=Math.min(w-1,Math.ceil(Math.max(a.x,b.x)+extent))
    const y0=Math.max(0,Math.floor(Math.min(a.y,b.y)-extent)),y1=Math.min(h-1,Math.ceil(Math.max(a.y,b.y)+extent))
    left=Math.min(left,x0);right=Math.max(right,x1);top=Math.min(top,y0);bottom=Math.max(bottom,y1)
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const u=clamp(((x-a.x)*dx+(y-a.y)*dy)/dd)
      const ex=x-a.x-u*dx,ey=y-a.y-u*dy,rad=r+(s-r)*u
      const strength=1-(ex*ex+ey*ey)/(rad*rad*3.5)
      const j=y*w+x
      if(strength>prior[j])prior[j]=strength
    }
  }
  const wrist=p[0],palm={x:(wrist.x+p[9].x)*.5,y:(wrist.y+p[9].y)*.5}
  const ax=wrist.x-p[9].x,ay=wrist.y-p[9].y
  bone(wrist,{x:wrist.x+ax*3,y:wrist.y+ay*3},span*.32,span*.58)
  bone(wrist,palm,span*.34,span*.48)
  // The thenar pad remains visible when four fingers curl into the palm.
  bone(p[2],p[5],span*.205,span*.235)
  bone(p[2],palm,span*.24,span*.33)
  bone(p[1],p[17],span*.24,span*.19)
  for(let j=0;j<5;j++){
    const base=1+4*j
    bone(palm,p[base],span*.35,span*.18)
    const rad=span*[.15,.116,.116,.105,.097][j]
    for(let k=0;k<3;k++)bone(p[base+k],p[base+k+1],rad*(1.15-.08*k),rad*(1.04-.09*k))
  }
  let end=0
  const chroma=Math.hypot(model.red,model.blue)
  for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
    const j=y*w+x,k=j*4,s=prior[j]
    if(s<=0)continue
    const r=rgb[k],g=rgb[k+1],b=rgb[k+2],lum=(r+g+b)/3
    const gain=180/(lum+65),red=(r-g)*gain,blue=(r-b)*gain
    const dr=red-model.red,db=blue-model.blue
    // Shadows in a bent finger often double saturation while preserving hue.
    const across=Math.abs(red*model.blue-blue*model.red)/(chroma+.1)
    const shadow=clamp((31-across)/13)*clamp((model.lum+35-lum)/38)*clamp((128-Math.abs(red))/26)
    const color=Math.max(shadow,clamp((44+chroma*.22-Math.sqrt(dr*dr+db*db))/23))
    const alignment=(red*model.red+blue*model.blue)/(chroma+.1)
    const tone=chroma>11?clamp((alignment-Math.max(6,chroma*.27))/10):clamp(1-Math.abs(lum-model.lum)/47)
    const contrast=bg?Math.max(Math.abs(r-bg[k]),Math.abs(g-bg[k+1]),Math.abs(b-bg[k+2])):100
    const moved=clamp((contrast-7)/13)
    const confidence=color*tone*clamp((s-.035)*4)*moved
    score[j]=Math.round(confidence*255)
    if(s>.91&&confidence>.62){queue[end++]=j;seen[j]=1}
  }
  // Retain only foreground connected to a confident landmark seed.
  if(end<4)return false
  for(let i=0;i<end;i++){
    const j=queue[i]
    for(let k=0;k<4;k++){
      const next=j+(k===0?-w:k===1?w:k===2?-1:1)
      if(!seen[next]&&score[next]>54&&Math.abs(next%w-j%w)<2){seen[next]=1;queue[end++]=next}
    }
  }
  // Soft, one-pixel contour. Never copy a background-colour sample into a gap.
  for(let i=0;i<end;i++){
    const j=queue[i],k=j*4
    const n=(seen[j-1]||0)+(seen[j+1]||0)+(seen[j-w]||0)+(seen[j+w]||0)
    output[k]=rgb[k];output[k+1]=rgb[k+1];output[k+2]=rgb[k+2]
    output[k+3]=255*clamp((score[j]-48)/100)*(.15+n*.2125)
  }
  return model
}
export function buffers(n){
  return {prior:new Float32Array(n),score:new Uint8Array(n),queue:new Int32Array(n),seen:new Uint8Array(n)}
}