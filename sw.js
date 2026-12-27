// Homebase: works offline; always asks the network first (skipping the browser's short-term cache) so new versions arrive on the next open.
const C='homebase-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png','manifest-dark.json','icon-dark-180.png','icon-dark-192.png','icon-tab.png','icon-dark-tab.png','c8creative.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return; // AI calls and anything else go straight to the network
  // no-cache: check GitHub for a newer copy every time instead of reusing the browser's short-term copy
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
