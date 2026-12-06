const CACHE='tank-park-v535-auto';
const ASSETS=[
  './index.html',
  './styles.css?v=5.35-auto',
  './app.js?v=5.35-auto',
  './manifest.webmanifest?v=5.35-auto',
  './icon-192.png?v=5.35-auto',
  './icon-512.png?v=5.35-auto',
  './apple-touch-icon.png?v=5.35-auto'
];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'||u.pathname.endsWith('/index.html')||u.pathname.endsWith('/')){
    e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>caches.match('./index.html')));
    return;
  }
  if(u.origin===self.location.origin){
    e.respondWith(
      fetch(e.request,{cache:'no-store'})
        .then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r})
        .catch(()=>caches.match(e.request))
    );
  }
});
