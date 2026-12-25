const CACHE='atelier-auto-v2';
const base=self.registration.scope;
const urls=['./','index.html','app.js','vehicles.js','folders.js','style.css','car.svg','icon.svg','zip.js','manifest.webmanifest','192.png','512.png'].map(f=>new URL(f,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('atelier-auto-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&urls.includes(e.request.url))e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)))
});

