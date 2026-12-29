// guarda o aplicativo para abrir mesmo sem sinal; dados do grupo e fotos nunca passam por aqui
const C='bicho-2',L=['./','icone-192.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),fonte=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(e.request.method!=='GET'||(u.origin!==location.origin&&!fonte))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:!fonte}).then(r=>r||Response.error())))});
