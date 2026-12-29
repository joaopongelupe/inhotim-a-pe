// guarda o aplicativo inteiro no aparelho; dados da familia e fotos nunca passam por aqui
const C='bicho-6',F='fotos-1',H=['thumb.wikimedia.org','live.staticflickr.com'],L=['./','fontes5.css','manifest.webmanifest','icone-192.png','fontes/abril.woff2','fontes/as400.woff2','fontes/as400i.woff2','fontes/as500.woff2','fontes/as700.woff2','fontes/literata.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(L.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==F).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;
 if(q.method==='GET'&&H.includes(new URL(q.url).hostname)){ // fotos das obras: guarda na primeira vez e depois serve sem sinal
  e.respondWith(caches.match(q.url).then(g=>g||fetch(q.url,{mode:'cors',credentials:'omit'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(F).then(c=>c.put(q.url,k)))}return r}).catch(()=>fetch(q))));return}
 if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(q.mode==='navigate'){ // com sinal fraco, espera no maximo 3 segundos e abre o que esta guardado
  const rede=fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put('./',k))}return r});e.waitUntil(rede.catch(()=>{}));
  e.respondWith(caches.match('./').then(g=>g?Promise.race([rede.catch(()=>g),new Promise(r=>setTimeout(()=>r(g),3000))]):rede));return}
 e.respondWith(caches.match(q).then(g=>g||fetch(q)))});
