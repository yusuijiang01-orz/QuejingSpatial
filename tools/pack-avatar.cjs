const fs=require('node:fs'),{execFileSync}=require('node:child_process')
const src=fs.readFileSync('assets/Lazuli_VRM.vrm'),end=20+src.readUInt32LE(12)
const json=JSON.parse(src.subarray(20,end)),bin=src.subarray(end+8)
function trimExpressions(json){
 const master=json.extensions.VRM.blendShapeMaster
 master.blendShapeGroups=master.blendShapeGroups.filter(g=>['blink','fun','joy','lookdown','lookleft','lookright'].includes(g.presetName))
 json.meshes.forEach((mesh,i)=>{
  const bindings=master.blendShapeGroups.flatMap(g=>g.binds).filter(b=>b.mesh===i)
  const ids=[...new Set(bindings.map(b=>b.index))]
  for(const b of bindings)b.index=ids.indexOf(b.index)
  for(const p of mesh.primitives){
   if(ids.length)p.targets=ids.map(k=>p.targets[k])
   else delete p.targets
  }
  if(mesh.extras?.targetNames)mesh.extras.targetNames=ids.map(k=>mesh.extras.targetNames[k])
  delete mesh.weights
 })
}

trimExpressions(json)
const views=[],parts=[],acc=[],map=new Map()
let length=0
function copyView(index,image=false){
 const view=json.bufferViews[index],offset=view.byteOffset||0
 let data=bin.subarray(offset,offset+view.byteLength)
 if(image&&data.length>10000)data=execFileSync('ffmpeg',['-loglevel','error','-i','pipe:0','-vf',"scale=w='min(1024,iw)':h=-1",'-f','image2pipe','-vcodec','png','pipe:1'],{input:data,maxBuffer:16000000,windowsHide:true})
 const id=views.push({...view,byteOffset:length,byteLength:data.length})-1
 const pad=(-data.length)&3
 parts.push(data,Buffer.alloc(pad));length+=data.length+pad
 return id
}
function accessor(i){
 if(!map.has(i)){
 const a=json.accessors[i]
 if(a.sparse)throw Error('sparse')
 map.set(i,acc.push({...a,bufferView:copyView(a.bufferView)})-1)
 }
 return map.get(i)
}
for(const mesh of json.meshes)for(const p of mesh.primitives){
 if(p.indices!=null)p.indices=accessor(p.indices)
 for(const group of [p.attributes,...p.targets||[]])for(const k in group)group[k]=accessor(group[k])
}
for(const skin of json.skins)skin.inverseBindMatrices=accessor(skin.inverseBindMatrices)
for(const image of json.images)image.bufferView=copyView(image.bufferView,true)
json.accessors=acc;json.bufferViews=views;json.buffers[0].byteLength=length
let meta=Buffer.from(JSON.stringify(json))
meta=Buffer.concat([meta,Buffer.alloc((-meta.length)&3,32)])
const header=Buffer.from(src.subarray(0,20)),bh=Buffer.from(src.subarray(end,end+8))
header.writeUInt32LE(28+meta.length+length,8);header.writeUInt32LE(meta.length,12);bh.writeUInt32LE(length)
const out=Buffer.concat([header,meta,bh,...parts])
console.log(out.length);fs.writeFileSync('js/lazuli-model.js',out)
