const C="huella-v2";
const SHELL=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
function put(req,r){if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(C).then(c=>c.put(req,cp))}return r}
self.addEventListener("fetch",e=>{
  const q=e.request;
  if(q.method!=="GET")return;
  if(new URL(q.url).origin===location.origin){
    // Archivos de la app: primero internet (para recibir actualizaciones), sin internet usa lo guardado
    e.respondWith(fetch(q).then(r=>put(q,r)).catch(()=>caches.match(q).then(h=>h||caches.match("./index.html"))));
  }else{
    // Modelos y librerias: primero lo guardado (rapido y sin internet)
    e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>put(q,r))));
  }
});