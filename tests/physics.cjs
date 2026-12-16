const {test}=require('node:test')
const assert=require('node:assert/strict')
const {Table}=require('../src/table.js')
const {overlapInfo}=require('../src/tile-physics.js')

function tile(n,x,y,z,extra={}){
  return {id:n+1,n,x,y,z,turn:0,face:-1,w:.0165,l:.0225,h:.011,
    vx:0,vy:0,vz:0,yaw:0,omega:0,owner:null,...extra}
}

test('a pushed tile transfers momentum to its neighbour instead of bouncing away',()=>{
  const table=new Table()
  const first=tile(0,0,.0118,.16,{vx:.42})
  const second=tile(1,.032,.0118,.16)
  table.tiles=[first,second];table.idle=false
  table.step(1/60)
  assert.ok(second.vx>.05,'the neighbouring tile should receive a forward impulse')
  assert.ok(first.x<second.x)
  assert.ok(first.x+first.w<=second.x+second.w+1e-6)
})

test('a falling tile settles on top of another tile and remains stacked',()=>{
  const table=new Table()
  const lower=tile(0,.16,.0118,.16)
  const upper=tile(1,.16,.12,.16)
  table.tiles=[lower,upper];table.idle=false
  for(let i=0;i<240;i++)table.step(1/60)
  assert.ok(Math.abs(upper.y-(lower.y+lower.h+upper.h))<.001)
  assert.equal(upper.vy,0)
  table.step(1/60)
  assert.equal(table.idle,true)
})

test('match racks stay fixed while loose discards can be swept into them',()=>{
  const table=new Table()
  const rack=tile(0,.16,.0118,.16,{static:true})
  const discard=tile(1,.125,.0118,.16)
  table.tiles=[rack,discard];table.idle=false
  table.push({x:.105,y:.026,z:.16},{x:.095,y:.026,z:.16},.03,b=>b.n===1)
  for(let i=0;i<30;i++)table.step(1/60)
  assert.equal(rack.x,.16)
  assert.ok(discard.x<.16)
  assert.ok(Math.abs(discard.x-rack.x)>=discard.w+rack.w-.001)
})

test('an off-centre hand sweep gives a tile a damped natural spin',()=>{
  const table=new Table()
  const b=tile(0,0,.0118,.16)
  table.tiles=[b];table.idle=false
  table.push({x:-.01,y:.026,z:.14},{x:-.02,y:.026,z:.14},.03)
  assert.ok(Math.abs(b.omega)>.5,'off-centre contact should create angular velocity')
  table.step(1/60)
  assert.ok(Math.abs(b.yaw)>.01,'the tile should visibly rotate while sliding')
  assert.ok(Math.abs(b.omega)<8,'angular velocity remains bounded')
  for(let i=0;i<240;i++)table.step(1/60)
  assert.ok(Math.abs(b.omega)<.015,'felt friction should eventually stop the spin')
})


test('rotated tiles use oriented-box contact rather than their old axis-aligned bounds',()=>{
  const a=tile(0,0,.0118,.16,{yaw:Math.PI/4})
  const b=tile(1,.035,.0118,.16)
  assert.equal(overlapInfo(a,b)?.depth>0,true,'45-degree tile corners should overlap')
  assert.equal(overlapInfo(tile(2,0,.0118,.16),b),null,'the same unrotated pair should remain separate')
})

test('a rotated tile can be selected through its real face, not its old AABB',()=>{
  const table=new Table()
  const b=tile(0,0,.0118,0,{yaw:Math.PI/4})
  table.tiles=[b]
  const ray={o:[.0255,.5,.0028],d:[0,-1,0]}
  assert.equal(table.pick(ray),b)
})

test('off-centre tile-to-tile impacts transfer angular momentum',()=>{
  const table=new Table()
  const first=tile(0,0,.0118,.16,{vx:.42})
  const second=tile(1,.032,.0118,.166)
  table.tiles=[first,second];table.idle=false
  table.step(1/60)
  assert.ok(Math.abs(first.omega)>.02||Math.abs(second.omega)>.02,
    'an offset collision should create spin on at least one tile')
  assert.equal(table.sound.kind,'hit')
  assert.ok(table.sound.intensity>0&&table.sound.intensity<=1)
})

test('rotated tile corners stay inside the physical table boundary',()=>{
  const table=new Table()
  const b=tile(0,.413,.0118,.2,{yaw:Math.PI/4,vx:.2})
  table.tiles=[b];table.idle=false
  table.step(1/60)
  const rx=Math.abs(Math.cos(b.yaw))*b.w+Math.abs(Math.sin(b.yaw))*b.l
  const rz=Math.abs(Math.sin(b.yaw))*b.w+Math.abs(Math.cos(b.yaw))*b.l
  assert.ok(Math.abs(b.x)<=.414-rx+1e-6)
  assert.ok(Math.abs(b.z)<=.414-rz+1e-6)
})
