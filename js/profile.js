export const scenes=[
  {id:'lake',name:'雾蓝水榭',description:'深蓝绒面 · 静谧夜景'},
  {id:'bamboo',name:'青竹茶室',description:'墨绿绒面 · 清雅茶席'},
  {id:'amber',name:'琥珀雅座',description:'酒红绒面 · 暖色灯影'}
]
const key='quejing.profile.v1',sceneKey='quejing.scene.v1'
export function readProfile(){
  try{
    const p=JSON.parse(localStorage.getItem(key)||'{}')
    return {points:Number.isFinite(p.points)?p.points:0,rounds:Number.isSafeInteger(p.rounds)&&p.rounds>=0?p.rounds:0,wins:Number.isSafeInteger(p.wins)&&p.wins>=0?p.wins:0}
  }catch{return {points:0,rounds:0,wins:0}}
}
export function recordRound(delta,win){
  if(!Number.isFinite(delta))return readProfile()
  const p=readProfile();p.points+=delta;p.rounds++;p.wins+=Number(!!win)
  try{localStorage.setItem(key,JSON.stringify(p))}catch{}
  return p
}
export function readScene(){
  try{return scenes.find(s=>s.id===localStorage.getItem(sceneKey))?.id||'bamboo'}catch{return 'bamboo'}
}
export function selectScene(id){
  if(!scenes.some(s=>s.id===id))return
  try{localStorage.setItem(sceneKey,id)}catch{}
}
export const signed=n=>n>0?'+'+n:String(n)
