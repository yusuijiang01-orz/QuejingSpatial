const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const serve=require('../preview.cjs')
const root=path.resolve(__dirname,'..')
const avatar=path.join(root,'assets','Lazuli_VRM.vrm')
const port=34975
const bundle=()=>require('esbuild').buildSync({
  absWorkingDir:root,entryPoints:['src/live.js'],bundle:true,write:false,
  define:{__LAZULI__:'true'},
  loader:{'.glb':'binary'},target:'safari16',minify:true
}).outputFiles[0].contents
http.createServer((req,res)=>{
  if(req.headers.host!=='127.0.0.1:'+port)return res.writeHead(403).end()
  const url=req.url.split('?')[0]
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Cross-Origin-Resource-Policy','same-origin')
  if(url==='/sw.js')return res.writeHead(404).end()
  if(url==='/avatar.vrm'){
    res.writeHead(200,{'Content-Type':'application/octet-stream','Content-Length':fs.statSync(avatar).size})
    return fs.createReadStream(avatar).pipe(res)
  }
  if(url==='/js/live.js'){
    try{return res.writeHead(200,{'Content-Type':'text/javascript'}).end(bundle())}catch(e){console.error(e);return res.end()}
  }
  if(url==='/'||url==='/index.html'){
    const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace(/<script>if\('serviceWorker'.*?<\/script>/,'')
    return res.writeHead(200,{'Content-Type':'text/html;charset=utf-8'}).end(html)
  }
  serve(req,res)
}).listen(port,'127.0.0.1')
