const esbuild=require('esbuild');
for(const [src,out] of [['src/live.js','js/live.js'],['src/native.js','ios/engine.js'],['src/studio.js','js/studio.js'],['tools/capture.js','tools/capture.bundle.js']]){
 esbuild.buildSync({entryPoints:[src],define:{__LAZULI__:src==='src/live.js'?'true':'false'},bundle:true,loader:{'.glb':'binary','.vrm':'binary'},format:'iife',target:'safari16',outfile:out,minify:true,legalComments:'inline'})
}

// 构建版本号：核心文件内容哈希（忽略 ?v= 查询串，避免自引用导致每次构建都变）。
// 版本号写入所有资源 URL 与 sw.js：既让 Service Worker 更新自动失效，
// 也绕过 CDN 边缘节点对旧 URL 的缓存（边缘曾把旧构建缓存数小时）。
const fs=require('node:fs'),crypto=require('node:crypto');
const core=[
  'index.html','live.html','play.html','studio.html',
  'style.css','studio.css','studio-view.css','live.css',
  'js/room.js','js/title.js','js/art.js','js/sandbox.js','js/sound.js','js/vision.js','js/lobby.js','js/profile.js',
  'js/engine.js','js/cup.js','js/mat.js','js/main.js','js/live.js','js/studio.js','js/routes.js',
  ...fs.readdirSync('assets/sound').filter(f=>f.endsWith('.mp3')).map(f=>'assets/sound/'+f)
];
// Generate route content before hashing so an unchanged rebuild is stable.
delete process.env.QJ_BUILD;
require('./routes.cjs');
delete require.cache[require.resolve('./routes.cjs')];
const hash=crypto.createHash('sha1').update(fs.readFileSync(__filename));
for(const f of core) hash.update(fs.readFileSync(f,'utf8').replace(/\?v=[\w-]+/g,''));
const build=hash.digest('hex').slice(0,12);
process.env.QJ_BUILD=build;
require('./routes.cjs');
for(const page of ['index.html','live.html','play.html','studio.html']){
  let html=fs.readFileSync(page,'utf8');
  html=html.replace(/(src|href)="(js\/[\w.-]+\.js|[\w-]+\.css)(\?v=[\w-]+)?"/g,`$1="$2?v=${build}"`);
  html=html.replace(/register\('sw\.js(\?v=[\w-]+)?'(?:,\{updateViaCache:'none'\})?\)/g,`register('sw.js?v=${build}',{updateViaCache:'none'})`);
  fs.writeFileSync(page,html);
}
const version='qj-'+build;
fs.writeFileSync('sw.js',`const VERSION='${version}';
const CORE=${JSON.stringify(core.map(f=>f+'?v='+build))};
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(path=>new Request(path,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('qj-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==location.origin)return;
  if(url.pathname==='/sw.js'||url.pathname.endsWith('.usdz'))return;
  e.respondWith(caches.open(VERSION).then(async cache=>{
    const path=url.pathname==='/'?'index.html':url.pathname.slice(1);
    const fallback=CORE.find(file=>file.split('?')[0]===path);
    // Only an exact versioned resource is immutable. Always revalidate
    // documents and unversioned module imports, even on an old installation.
    if(req.mode!=='navigate' && url.searchParams.has('v')){
      const hit=await cache.match(req);
      if(hit)return hit;
    }
    try{
      const res=await fetch(req,{cache:'no-store'});
      if(res.ok){
        if(req.mode!=='navigate' && url.searchParams.has('v') && res.type==='basic')
          e.waitUntil(cache.put(req,res.clone()).catch(()=>{}));
        return res;
      }
      if(res.status>=500 && fallback)return (await cache.match(fallback))||res;
      return res;
    }catch(error){
      const saved=fallback && await cache.match(fallback);
      if(saved)return saved;
      throw error;
    }
  }));
});
`);
console.log('sw.js '+version+' ('+core.length+' core files, urls ?v='+build+')');

