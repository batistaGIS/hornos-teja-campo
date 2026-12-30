// Service worker de la app de campo. Cambiar VERSION en cada publicación (igual que APP_VERSION en index.html).
const VERSION="1.7.1";
const C="hornos-teja-"+VERSION;
const TILES="teselas";   // ortofoto guardada para usar sin cobertura (no se borra al actualizar)
const FILES=["./","index.html","manifest.json","icon-192.png","icon-512.png","guia.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!==TILES).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener("message",e=>{if(e.data==="SKIP_WAITING") self.skipWaiting();});
self.addEventListener("fetch",e=>{ if(e.request.method!=="GET") return;
  const u=e.request.url;
  if(u.startsWith("https://www.ign.es/wmts/")){             // teselas PNOA: primero la guardada; si no, se descarga y se guarda
    e.respondWith(caches.open(TILES).then(c=>c.match(u).then(r=>r||fetch(e.request).then(n=>{ if(n.ok&&n.type!=="opaque") c.put(u,n.clone()); return n; }))));
    return; }
  if(u.includes("catastro")||u.includes("grafcan")) return;  // servicios en línea: siempre a la red
  // App: primero la copia guardada (rápido y sin cobertura); las versiones nuevas llegan por el aviso de actualización.
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))); });
