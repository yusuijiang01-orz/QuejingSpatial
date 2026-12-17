// Single-origin entry points for installations with only /, /js and /vendor exposed.
const fs=require('node:fs')
const V=process.env.QJ_BUILD?'?v='+process.env.QJ_BUILD:''
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
const live=read('live.html'),mark=read('mark.html')
const pages={
 live:{title:'雀境 · 龙岩麻将',style:read('live.css'),
       body:live.split('<body>')[1].split('</body>')[0].replace('href="mark.html"','href="./?mark"')},
 mark:{title:'雀境 · 定位卡',style:mark.split('<style>')[1].split('</style>')[0],
       body:mark.split('</style>')[1].split('</html>')[0].replace('<img src="models/mark.svg" alt="ArUco 23">',read('models/mark.svg')).replace('href="live.html"','href="./?live"')}
}
pages.mark.style=pages.mark.style.replaceAll('img{','svg{')+'svg{height:auto}'
fs.writeFileSync('js/routes.js',`(()=>{
 const V=${JSON.stringify(V)};
 const params=new URLSearchParams(location.search)
 function load(src){
   const tag=document.createElement('script');tag.src=src;tag.async=false
   tag.onerror=()=>{const target=document.querySelector('#state,#loading');if(target)target.textContent='加载失败，请刷新页面'}
   document.head.append(tag)
 }
 if(params.has('studio')){
   document.title='雀境 · 麻将机展览'
   document.querySelector('link[rel=stylesheet]')?.remove()
   const style=document.createElement('style');style.textContent=${JSON.stringify(read('studio-view.css'))};document.head.append(style)
   document.body.innerHTML=${JSON.stringify(read('studio.html').split('<body>')[1].split('</body>')[0])}
   load('js/studio.js'+V);return
 }
 if(!params.has('live')&&!params.has('mark')){return}
 const page=(${JSON.stringify(pages)})[params.has('mark')?'mark':'live']
 document.title=page.title
 document.querySelector('link[rel=stylesheet]')?.remove()
 const style=document.createElement('style');style.textContent=page.style;document.head.append(style)
 document.body.classList.remove('loading')
 document.body.innerHTML=page.body
 if(params.has('mark'))return
 document.querySelector('meta[name=theme-color]').content='#0b1a30'
 load('js/room.js'+V);load('js/vision.js'+V);load('js/live.js'+V)
})()`)
