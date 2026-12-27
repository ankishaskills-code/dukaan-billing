const C='dukaan-billing-7',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('dukaan-billing-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first; fall back to the saved copy when offline or after 3 seconds
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true}),net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
  if(!hit)return net;e.waitUntil(net.catch(()=>{}));return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),3000))])}))});
