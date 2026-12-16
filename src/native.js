import {Hands,snapshot} from './hands.js'
const game=new Hands()
globalThis.deal=(seated)=>seated?game.sit():game.reset()
globalThis.frame=(dt,now)=>snapshot(game,dt,now)
globalThis.observe=(h,now)=>game.observe(h,now)
globalThis.command=op=>['one','four'].includes(op)?game.choose(op==='four'):game.action(op)
globalThis.touch=(type,id,ray)=>{
  if(type===0)return game.grab(id,ray)
  if(type===1)game.move(id,ray)
  else game.release(id,type===2)
}
globalThis.cancel=()=>{
  game.tracks=[];for(const id of game.grips.keys())game.release(id,false)
}