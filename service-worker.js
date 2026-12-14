const CACHE='study-season-pwa-v1';
const BASE=new URL('./',self.location.href);
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png','./apple-touch-icon.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('study-season-pwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(new URL('./index.html',BASE).href,res.clone());return res;}return (await caches.match(new URL('./index.html',BASE).href))||res;}).catch(()=>caches.match(new URL('./index.html',BASE).href)));return;}
if(SHELL.includes(u.href))e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));});
