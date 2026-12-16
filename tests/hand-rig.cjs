const test=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const path=require('node:path')

test('WebXR hand binds 25 weighted joints and bends without stretching phalanges',async()=>{
  const {loadHand,makeHand}=await import('../src/table-hands.js')
  const T=await import('three')
  const asset=await loadHand(fs.readFileSync(path.join(__dirname,'../models/webxr-hand.glb')))
  const {root,mesh,poseRig}=makeHand(new T.Scene(),0,asset)
  const bones=mesh.skeleton.bones
  assert.equal(bones.length,25)
  assert.equal(mesh.geometry.attributes.skinWeight.count,mesh.geometry.attributes.position.count)
  assert.equal(bones[9].parent,bones[8])
  const lengths=bones.map(b=>b.position.length())
  function pose(idle,tap=0){
    poseRig(idle,0,[0,tap,0,0,0],20)
    root.updateMatrixWorld(true)
    for(const [i,b] of bones.entries()){
      assert.ok(Number.isFinite(b.quaternion.w))
      assert.equal(b.position.length(),lengths[i])
    }
    return [4,9].map(i=>bones[i].getWorldPosition(new T.Vector3()))
  }
  const [thumb,index]=pose(0)
  assert.ok(Math.abs(thumb.distanceTo(index)-.04)<.001)
  const rest=pose(1),raised=pose(1,10)
  assert.ok(raised[1].y-rest[1].y>.009)
  assert.ok(raised[0].distanceTo(rest[0])<1e-6)
})
