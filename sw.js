/* 先用手機裡的版本打開（離線也能用），同時在背景抓新版，下次打開就會更新 */
const C='daily-ledger-v1',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/barlow-400.woff2','fonts/barlow-500.woff2','fonts/barlow-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('daily-ledger-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 const key=q.mode==='navigate'?'./':q,net=caches.open(C).then(async c=>{const r=await fetch(q.mode==='navigate'?'./':q.url,{cache:'no-cache'});if(r.ok)await c.put(key,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net))});
