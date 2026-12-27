/* Страницы берём из сети, без интернета из памяти. Звук, субтитры и переводчик храним после первой загрузки. */
const C='vsluh-3',SHELL=['./','style.css?v=3','js/data.js?v=3','js/app.js?v=3','img/icon-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vsluh-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin||r.headers.has('range'))return;
 const put=x=>{if(x.status==200){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)).catch(()=>{}))}return x};
 if(/\/(audio|subs|books|img|mt)\//.test(u.pathname))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
 else e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:r.mode=='navigate'}).then(m=>m||(r.mode=='navigate'?caches.match('./'):Response.error()))))});
