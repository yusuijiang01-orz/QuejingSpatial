const VERSION='qj-bba41989e718';
const CORE=["index.html?v=bba41989e718","live.html?v=bba41989e718","play.html?v=bba41989e718","studio.html?v=bba41989e718","style.css?v=bba41989e718","studio.css?v=bba41989e718","studio-view.css?v=bba41989e718","live.css?v=bba41989e718","js/room.js?v=bba41989e718","js/title.js?v=bba41989e718","js/art.js?v=bba41989e718","js/sandbox.js?v=bba41989e718","js/sound.js?v=bba41989e718","js/vision.js?v=bba41989e718","js/lobby.js?v=bba41989e718","js/profile.js?v=bba41989e718","js/engine.js?v=bba41989e718","js/cup.js?v=bba41989e718","js/mat.js?v=bba41989e718","js/main.js?v=bba41989e718","js/live.js?v=bba41989e718","js/studio.js?v=bba41989e718","js/routes.js?v=bba41989e718","assets/sound/a_Go_stone.mp3?v=bba41989e718","assets/sound/drop_Shogi_piece1.mp3?v=bba41989e718","assets/sound/drop_Shogi_piece2.mp3?v=bba41989e718","assets/sound/Shogi1.mp3?v=bba41989e718","assets/sound/Shogi2.mp3?v=bba41989e718","assets/sound/Shogi3.mp3?v=bba41989e718","assets/sound/Shogi4.mp3?v=bba41989e718","assets/sound/Shogi5.mp3?v=bba41989e718"];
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
