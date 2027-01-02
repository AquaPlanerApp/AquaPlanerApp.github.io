// Golem Master Service Worker: zuerst Netz, offline aus dem Speicher
const C="golemmaster-v84";
const CORE=["./","index.html","style.css","game.js","golem3d.js","fight3d.js","arena.js","arenaroom.js","mine3d.js","icons.js","theme.js","lib/three.module.min.js","manifest.json","icon-192.png","icon-512.png","fonts/lilita.woff","fonts/rubik.woff","datenschutz.html","impressum.html"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("golemmaster-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
e.respondWith(fetch(new Request(e.request.url,{cache:"no-cache",credentials:"same-origin"})).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))))});
