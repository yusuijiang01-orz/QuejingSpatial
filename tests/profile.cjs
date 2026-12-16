const test=require('node:test')
const assert=require('node:assert/strict')
test('local profile records signed rounds and validates scene selection',async()=>{
 const data=new Map()
 global.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}
 const p=await import('../js/profile.js')
 assert.deepEqual(p.readProfile(),{points:0,rounds:0,wins:0})
 p.recordRound(4,true);p.recordRound(-2,false);p.recordRound(0,false)
 assert.deepEqual(p.readProfile(),{points:2,rounds:3,wins:1})
 p.selectScene('bamboo');p.selectScene('invalid')
 assert.equal(p.readScene(),'bamboo')
 assert.equal(p.signed(2),'+2');assert.equal(p.signed(-2),'-2')
 delete global.localStorage
})
