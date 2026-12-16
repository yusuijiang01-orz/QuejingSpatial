const {chromium}=require('playwright-core'),fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome'})
 try{
  const p=await browser.newPage()
  p.on('pageerror',e=>console.error(e))
  for(let path of ['js/art.js','js/sandbox.js','tools/capture.bundle.js'])await p.addScriptTag({path})
  const data=await p.evaluate(()=>JSON.stringify(window.result))
  fs.writeFileSync('tools/geometry.json',data)
 }finally{await browser.close()}
})()
