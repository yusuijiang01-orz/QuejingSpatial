const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
const p=await b.newPage({viewport:{width:1320,height:880},isMobile:true,hasTouch:true})
p.on('pageerror',e=>console.log(e));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,310))})
await p.goto(process.argv[2]||'http://127.0.0.1:8765/')
const snap=async n=>{await p.waitForTimeout(700);await p.screenshot({path:'../quejing-work/'+n+'.png'})}
await snap('studio');console.log(await p.locator('body').innerText())
await p.setViewportSize({width:393,height:852});await snap('iphone')
await p.tap('#desk');await snap('desk3')
await p.setViewportSize({width:844,height:390});await snap('ls3')
await p.tap('#lift');await p.waitForTimeout(3000);await snap('raised')
await p.tap('#roll');await p.waitForTimeout(1500);console.log(await p.locator('#hint').innerText())
}finally{await b.close()}
})()
