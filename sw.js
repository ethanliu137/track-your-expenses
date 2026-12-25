/* 先用裝置裡的版本打開（離線也能用），頁面會來問有沒有新版，有就換上 */
const C='daily-ledger-v2',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','fonts/barlow-400.woff2','fonts/barlow-500.woff2','fonts/barlow-600.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('daily-ledger-')&&x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
 if(old.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{})})()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;const nav=q.mode==='navigate',key=nav?'./':q;
 e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(key);if(hit)return hit;const r=await fetch(nav?'./':q.url);if(r.ok)await c.put(key,r.clone());return r})())});
/* 頁面打開或回到前景時會來問有沒有新版 */
self.addEventListener('message',e=>{if(e.data==='check')e.waitUntil((async()=>{const c=await caches.open(C),had=await c.match('./'),r=await fetch('./',{cache:'no-cache'});if(!r.ok)return;const a=had&&await had.text(),b=await r.clone().text();if(a===b)return;await c.put('./',r);if(a)e.source.postMessage('new-version')})().catch(()=>{}))});
