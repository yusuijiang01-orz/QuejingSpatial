const VERSION='qj-f43828443770';
const CORE=["index.html?v=f43828443770","live.html?v=f43828443770","play.html?v=f43828443770","studio.html?v=f43828443770","style.css?v=f43828443770","studio.css?v=f43828443770","studio-view.css?v=f43828443770","live.css?v=f43828443770","js/room.js?v=f43828443770","js/title.js?v=f43828443770","js/art.js?v=f43828443770","js/sandbox.js?v=f43828443770","js/sound.js?v=f43828443770","js/vision.js?v=f43828443770","js/lobby.js?v=f43828443770","js/profile.js?v=f43828443770","js/engine.js?v=f43828443770","js/cup.js?v=f43828443770","js/mat.js?v=f43828443770","js/main.js?v=f43828443770","js/live.js?v=f43828443770","js/studio.js?v=f43828443770","js/routes.js?v=f43828443770","assets/sound/a_Go_stone.mp3?v=f43828443770","assets/sound/drop_Shogi_piece1.mp3?v=f43828443770","assets/sound/drop_Shogi_piece2.mp3?v=f43828443770","assets/sound/Shogi1.mp3?v=f43828443770","assets/sound/Shogi2.mp3?v=f43828443770","assets/sound/Shogi3.mp3?v=f43828443770","assets/sound/Shogi4.mp3?v=f43828443770","assets/sound/Shogi5.mp3?v=f43828443770"];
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
