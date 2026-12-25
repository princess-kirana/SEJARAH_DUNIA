const C='kirana-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.hostname=='api.github.com')return;const k=u.origin==location.origin?u.origin+u.pathname:e.request.url;
e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const s=r.clone();caches.open(C).then(c=>c.put(k,s))}return r}).catch(()=>caches.match(k)))});
