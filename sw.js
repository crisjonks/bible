const V="bible-v3",SHELL=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","data/kjv.json"];
const IDX=new URL("index.html",self.registration.scope).href;
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))));self.clients.claim()});
const swr=(key,req)=>caches.match(key).then(m=>{
 const f=fetch(req).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(ch=>ch.put(key,c))}return x}).catch(()=>m);
 return m||f});
self.addEventListener("fetch",e=>{
 const r=e.request;
 if(r.method!="GET"||new URL(r.url).origin!=location.origin)return;
 // every page address (/mark/1/15 etc.) is served by the app itself
 if(r.mode=="navigate")return e.respondWith(swr(IDX,IDX));
 e.respondWith(swr(r,r))});
