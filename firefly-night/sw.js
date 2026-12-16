/* 萤火守夜人 · offline cache.
   The page itself comes fresh from the network whenever it can, so a new version shows up at once;
   when there is no network the last copy is served, so the installed game still opens. */
const V='firefly-night-v5-2';
const CORE=['./','manifest.webmanifest','manifest-zh.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('firefly-night-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('./',cp))}return res})
      .catch(()=>caches.match('./').then(m=>m||Response.error())));
    return;
  }
  const mine=u.origin===location.origin,font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
  if(!mine&&!font)return;
  /* icons and fonts: answer from the cache, refresh it in the background */
  e.respondWith(caches.open(V).then(c=>c.match(r).then(hit=>{
    const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit||Response.error());
    return hit||net;
  })));
});
