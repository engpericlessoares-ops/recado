// Air Transfer: guarda o app no aparelho. Com internet busca a versão nova; sem internet (ou lenta) abre a guardada.
const C='air-transfer-3',F=['./','index.html','lib-qr.js','manifest.json','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const k=r.mode==='navigate'?'index.html':r;
 e.respondWith((async()=>{const c=await caches.open(C),h=await c.match(k,{ignoreSearch:true}),rede=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(k,x.clone());return x});if(!h)return rede;return Promise.race([rede.catch(()=>h),new Promise(ok=>setTimeout(()=>ok(h),2500))])})())});
