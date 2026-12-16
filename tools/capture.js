import {machine,BASE} from '../src/machine.js';
const {root,fullWalls}=machine();
function bytes(a){
 const b=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);
 let s=''; for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));
 return btoa(s)
}
const mats={};
function dump(o){
 o.updateMatrix();
 let dict={name:o.name,matrix:o.matrix.toArray(),children:o.children.map(dump)};
 if(o.isMesh){
  const m=o.material, g=o.geometry;
  if(!mats[m.name]) mats[m.name]={color:m.color.toArray(),rough:m.roughness,metal:m.metalness,opacity:m.opacity,png:m.map?.image.toDataURL().split(',')[1]};
  Object.assign(dict,{mat:m.name,points:bytes(g.attributes.position.array),normals:bytes(g.attributes.normal.array),uv:bytes(g.attributes.uv.array),indices:bytes(new Uint32Array(g.index.array))});
 }
 return dict;
}
const initial=dump(root);
window.result={root:initial,stacks:fullWalls().map(dump),mats,BASE};
