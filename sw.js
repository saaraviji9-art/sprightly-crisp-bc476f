const C='panchapuranam-v1';
const A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','img/natarajar.png','img/tsn-logo.png','audio/sunday.mp3','audio/monday.mp3','audio/tuesday.mp3','audio/wednesday.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
