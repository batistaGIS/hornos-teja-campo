// Service worker de la app de campo. Cambiar VERSION en cada publicación (igual que APP_VERSION en index.html).
const VERSION="1.5.1";
const C="hornos-teja-"+VERSION;
const FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png","guia.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING") self.skipWaiting();});
// Primero la copia guardada (rápido y sin cobertura); las versiones nuevas llegan por el aviso de actualización.
self.addEventListener("fetch",e=>{ if(e.request.method!=="GET") return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))); });
