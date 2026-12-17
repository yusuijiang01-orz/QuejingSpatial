import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// Metres, Y up, the seated player's edge faces +Z.
const PI=Math.PI, tau=PI*2;
export const TOP=.747, BASE=.596;
function paint(w,h,fn){
  let c=document.createElement('canvas'); c.width=w;c.height=h;
  fn(c.getContext('2d'),w,h);
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
function surface(name,color,roughness=.52,metalness=0,map=null){
  const m=new T.MeshStandardMaterial({color,roughness,metalness,map});m.name=name;return m;
}
function group(parent,name,x=0,y=0,z=0,ry=0){
  const g=new T.Group();g.name=name;g.position.set(x,y,z);g.rotation.y=ry;parent.add(g);return g;
}
function mesh(parent,geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const o=new T.Mesh(geo,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);
  o.castShadow=!m.transparent;o.receiveShadow=true;parent.add(o);return o;
}
const cache=new Map();
function box(g,m,w,h,d,r,x,y,z,rx=0,ry=0,rz=0){
  const key=[w,h,d,r].join('/');
  if(!cache.has(key))cache.set(key,r?mergeVertices(new RoundedBoxGeometry(w,h,d,1,r)):new T.BoxGeometry(w,h,d));
  return mesh(g,cache.get(key),m,x,y,z,rx,ry,rz);
}
const tileGeometryCache=new Map();
function tileBox(g,m,w,h,d,r,x,y,z){
  const key=[w,h,d,r].join('/');
  if(!tileGeometryCache.has(key))
    tileGeometryCache.set(key,mergeVertices(new RoundedBoxGeometry(w,h,d,4,r)));
  return mesh(g,tileGeometryCache.get(key),m,x,y,z);
}
function cyl(g,m,r,h,y,x=0,z=0,n=64){
  return mesh(g,new T.CylinderGeometry(r,r,h,n),m,x,y,z);
}
function torus(g,m,r,t,y){
  return mesh(g,new T.TorusGeometry(r,t,8,72),m,0,y,0,PI/2);
}
// Profiles allow the skirt and rounded rails to taper independently.
function shell(g,m,sections,close=false){
  const vs=[],uv=[],idx=[],N=36;
  for(let j=0;j<sections.length;j++){
    const [s,r,h]=sections[j];
    for(let k=0;k<N;k++){
      const q=Math.floor(k/9),a=(q+(k%9)/8)*PI/2;
      const x=(q===0||q===3?1:-1)*(s-r)+Math.cos(a)*r;
      const z=(q<2?1:-1)*(s-r)+Math.sin(a)*r;
      vs.push(x,h,z);uv.push(x+.5,.5-z);
      if(j){let i=(j-1)*N+k,b=(j-1)*N+(k+1)%N;idx.push(i,i+N,b,b,i+N,b+N)}
    }
  }
  if(close){
    let end=(sections.length-1)*N;
    for(let i=1;i<N-1;i++)idx.push(0,i,i+1,end,end+i+1,end+i);
  }
  let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(vs,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();mesh(g,geo,m);
}
function batch(g){
  // Batch only the rigid parts inside this assembly. Animated parts retain pivots.
  const groups=new Map();g.updateWorldMatrix(true,true);
  let inverse=g.matrixWorld.clone().invert();
  g.traverse(o=>{
    if(!o.isMesh)return;
    const a=o.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld));
    if(!groups.has(o.material))groups.set(o.material,[]);
    groups.get(o.material).push(a.index?a.toNonIndexed():a);
  });
  g.clear();
  for(const [m,list] of groups){
    const geo=mergeVertices(mergeGeometries(list),1e-6);
    const o=mesh(g,geo,m);o.name=m.name;
  }
}
function fabric(c,w,h,scene="lake"){
  let seed=11;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  let data=c.createImageData(w,h);
  for(let i=0;i<data.data.length;i+=4){
    const u=(i/4%w)/w-.5,t=Math.floor(i/4/w)/h-.5;
    const v=(rand()+rand()-1)*23-39*(u*u+t*t)+5;const rgb=({lake:[26,87,121],bamboo:[12,116,76],amber:[111,57,61]})[scene]||[44,95,147];
    data.data.set([rgb[0]+v,rgb[1]+v,rgb[2]+v,255],i);
  }
  c.putImageData(data,0,0);
  c.translate(w/2,h/2);c.scale(w,h);
  for(let i=0;i<4;i++){
    let grad=c.createLinearGradient(0,.41,0,.494);
    grad.addColorStop(0,'#00204100');grad.addColorStop(1,'#00122d9a');c.fillStyle=grad;c.fillRect(-.5,.41,1,.09);
    c.rotate(PI/2);
  }
}
function consoleFace(c,n){
  c.translate(n/2,n/2);c.scale(n/2,n/2);
  const disk=(r,f)=>{c.beginPath();c.arc(0,0,r,0,tau);c.fillStyle=f;c.fill()};
  disk(1,'#10141a');disk(.975,'#998367');disk(.965,'#202732');disk(.94,'#10151b');
  for(let i=0;i<4;i++){
    c.save();c.translate(0,.706);
    c.fillStyle='#eacb98';c.textAlign='center';c.textBaseline='middle';c.font='bold 100px KaiTi,serif';
    c.save();c.scale(.002,.002);c.fillText('東南西北'[i],0,0);c.restore();
    for(let k=-3;k<4;k++){c.fillStyle=k===0?'#ffe6ae':'#b29971';c.fillRect(.036*k-.006,.154,.012,k===0?.05:.024)}
    c.restore();c.rotate(PI/2);
  }
}
function makeFaces(){
  const atlas=paint(1024,1152,(c,w,h)=>{
    c.fillStyle='#fffdf1';c.fillRect(0,0,w,h);
    for(let id=1;id<=42;id++){
      c.save();c.translate(((id-1)%8+.5)*128,(Math.floor((id-1)/8)+.5)*192);
      c.scale(122,140);Q.drawFace(c,id);c.restore();
    }
  });
  return surface('FaceInk',0xffffff,.4,0,atlas);
}
function faceGeometry(id){
  const geo=new T.PlaneGeometry(.029,.0405),uv=geo.attributes.uv;
  for(let k=0;k<4;k++)uv.setXY(k,((id-1)%8+uv.getX(k))/8,1-(Math.floor((id-1)/8)+1-uv.getY(k))/6);
  return geo;
}
function makeDie(parent,name,x,z,ink,red,ivory){
  let g=group(parent,name,x,.015,z);
  box(g,ivory,.021,.021,.021,.003,0,0,0);
  const sides=[[0,0],[-PI/2,0],[0,PI/2],[0,-PI/2],[PI/2,0],[0,PI]];
  const patterns=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
  patterns.forEach((pat,i)=>{
    const f=group(g,'side');f.rotation.set(...sides[i],0);
    for(let dot of pat)mesh(f,new T.CircleGeometry(i===0?.003:.00152,12),i===0||i===3?red:ink,
      (dot%3-1)*.0055,(Math.floor(dot/3)-1)*.0055,.01052);
  });
  batch(g);return g;
}
export function machine(live=false,scene="lake"){
  const root=new T.Group();root.name='Quejing';
  const base=group(root,'Legs'),body=group(root,'Body'),panel=group(root,'Console',0,TOP,0);
  const rim=surface('Graphite',0x21242a,.32,.15),black=surface('Rubber',0x0d131c,.67),
    bone=surface('Champagne',0xe5d4bf,.39,.12),satin=surface('Satin',0xf3e7d9,.36,.14),
    brass=surface('Brass',0xd9ad6d,.29,.5),gold=surface('Bronze',0x997246,.41,.3),
    graphite=surface('Recess',0x0d2341),blue=surface('BlueBack',0x2b60bc,.24),
    porcelain=surface('Porcelain',0xfffbeb,.3),ink=surface('Indigo',0x14213b),
    red=surface('Vermilion',0xce3428,.26),felt=surface('Wool',0xffffff,.98,0,paint(1024,1024,(c,w,h)=>fabric(c,w,h,scene))),
    face=makeFaces(),lens=surface('Lens',0xb3e6ff,.12,.05);
  felt.bumpMap=felt.map;felt.bumpScale=.00012;felt.roughness=.97;
  lens.transparent=true;lens.opacity=.19;lens.depthWrite=false;
  // Four actual apertures through the playing surface, with recessed sidewalls.
  const deck=new T.Shape();
  deck.moveTo(-.421,-.421);deck.lineTo(.421,-.421);deck.lineTo(.421,.421);deck.lineTo(-.421,.421);deck.closePath();
  for(let i=0;i<4;i++){
    const op=new T.Path(),a=i*PI/2;
    [[-.380,-.298],[.2459,-.298],[.2459,-.246],[-.380,-.246]].forEach(([u,v],j)=>{
      op[j?'lineTo':'moveTo'](u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a));
    });
    op.closePath();deck.holes.push(op);
    const channel=group(body,'Channel',0,TOP,0,a);
    for(let dir of [-1,1]){
      box(channel,black,.626,.065,.002,0,-.067,-.0328,.272+dir*.027);
      box(channel,black,.002,.065,.052,0,-.067+dir*.314,-.0328,.272);
    }
    box(channel,black,.626,.002,.052,0,-.067,-.065,.272);
  }
  const deckGeo=new T.ShapeGeometry(deck);
  const uv=deckGeo.attributes.uv;
  for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/.842+.5,uv.getY(i)/.842+.5);
  mesh(body,deckGeo,felt,0,TOP,0,-PI/2);
  shell(body,black,[[.422,.047,.596],[.448,.057,.604],[.448,.057,.614]],true);
  shell(body,bone,[[.442,.054,.605],[.453,.059,.61],[.458,.059,.619],[.479,.063,.736],[.48,.064,.743],[.411,.016,.742]]);
  shell(body,black,[[.479,.064,.739],[.481,.064,.742],[.481,.064,.747],[.416,.018,.747],[.416,.018,.739],[.479,.064,.739]]);
  shell(body,rim,[[.48,.064,.745],[.482,.065,.75],[.482,.065,.759],[.48,.064,.764],[.475,.06,.767],[.422,.02,.767],[.417,.017,.764],[.415,.016,.76],[.415,.016,.746],[.48,.064,.745]]);
  const walls=[],hands=[],slots=[],dice=[];
  let tileIndex=0;
  const visible=[1,2,3,4,5,6,10,11,13,19,21,28,32,9,12,15,17,18,22,24,25,26,29,30,31,33,34,35,36,37,38,39,40,41,42,7,8,14,16,20,23,27];
  function tile(g,x,y,z,side,id=1,angle=0){
    const a=group(g,'Tile',x,y,z,angle);
    // Local +Z points to the face. The polished back layer is separate.
    a.rotation.order='YXZ';a.rotation.x=side==='down'?PI/2:side==='up'?-PI/2:0;
    tileBox(a,porcelain,.033,.045,.016,.0024,0,0,.003);
    tileBox(a,blue,.03296,.04496,.0076,.0017,0,0,-.0072);
    if(side!=='down')mesh(a,faceGeometry(id),face,0,0,.01104);
    tileIndex++;
  }
  for(let i=0;i<4;i++){
    let angle=i*PI/2;
    const leg=group(base,'Leg',0,0,0,angle),side=group(body,'Side',0,0,0,angle);
    const beam=(m,w,d,r,x,y,z,rx,rz)=>box(leg,m,w,.589,d,r,x,y,z,rx,0,rz);
    beam(bone,.083,.083,.012,.347,.317,.347,.08,-.08);
    beam(gold,.045,.004,.0014,.348,.317,.389,.08,-.08);
    beam(gold,.004,.045,.0014,.389,.317,.348,.08,-.08);
    box(leg,rim,.085,.026,.085,.006,.324,.013,.324);
    box(leg,brass,.084,.005,.084,.002,.324,.027,.324);
    box(leg,black,.095,.011,.095,.003,.371,.593,.371);
    for(let k of [-1,1]){
      box(side,gold,.00125,.13,.001,.0003,k*.258,.675,.469,.177);
      box(side,brass,.018,.0007,.007,.0003,k*.174,TOP+.00036,.19);
    }
    const slot=group(root,'Slot'+i,0,TOP,0,angle);
    box(slot,graphite,.625,.003,.0517,.0002,-.067,-.0014,.272);
    box(slot,surface('Tray',({bamboo:0x0b6645,amber:0x643237,lake:0x174c6b})[scene]??0x174c6b,.93),.623,.0006,.049,.0002,-.067,.00038,.272);
    slots.push(slot);batch(slot);
    const wall=group(root,'Wall'+i,0,TOP,0,angle);
    const hand=group(root,'Hand'+i,0,TOP,0,angle);
    for(let j=0;j<11;j++)for(let level=0;level<2;level++)
      tile(wall,(j-5)*.034-.064,.012+.0222*level,.272,'down');
    for(let j=0;j<13;j++)
      tile(hand,(j-6)*.034,.0225,.37,'standing',visible[(i*13+j)%visible.length]);
    tile(hand,.029,.011,.126,'up',[8,16,13,25][i],i*.09-.13);
    batch(wall);batch(hand);walls.push(wall);hands.push(hand);
    const remote=group(panel,'Switch',0,0,0,angle+PI/4);
    box(remote,red,.021,.004,.014,.0019,0,.004,.055);
    for(let k=-1;k<=1;k++)box(remote,satin,.009,.0004,.0008,.00018,0,.0061,.055+k*.002);
  }
  batch(base);batch(body);
  cyl(panel,black,.079,.004,.0006);cyl(panel,brass,.077,.002,.002);
  const dial=surface('Compass',0xffffff,.42,0,paint(512,512,consoleFace));
  mesh(panel,new T.CircleGeometry(.076,96),dial,0,.0031,0,-PI/2);
  cyl(panel,black,.0375,.004,.003);torus(panel,brass,.037,.002,.006);
  cyl(panel,graphite,.035,.001,.005);
  torus(panel,satin,.033,.0009,.026);
  cyl(panel,lens,.034,.023,.016);
  batch(panel);
  for(let i=0;i<2;i++){
    let d=makeDie(root,'Die'+i,i?.014:-.014,i?-.004:.004,ink,red,porcelain);
    d.position.y+=TOP+.001;d.rotation.set(i?PI/2:0,i?.32:-.19,0,'YXZ');dice.push(d);
  }
  if(live){for(const g of [...walls,...hands])root.remove(g)}
  if(tileIndex!==144)throw Error('tile count');
  function fullWalls(){
    // Neighbouring 18-stack walls leave a small gap at their inside corners.
    return walls.map((wall,i)=>{
      const tray=group(root,'FullWall'+i,0,TOP,0,wall.rotation.y);
      for(let j=0;j<18;j++)for(let level=0;level<2;level++)
        tile(tray,(j-8.5)*.034-.067,.012+.0222*level,.272,'down');
      batch(tray);return tray;
    });
  }
  return {root,body,base,panel,walls,hands,dice,slots,blue,porcelain,fullWalls,face};
}



