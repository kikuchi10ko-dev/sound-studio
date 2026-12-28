// SOUND STUDIO PWA サービスワーカー
// 新しい版を配置するときは、下の V の文字列を必ず書き換えてください(例: ss-r1.2-pwa-2)。
const V='ss-r1.2.1-pwa-1';
const FILES=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith('ss-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error()))});
