const CACHE='atelier-auto-v11';
const base=self.registration.scope;
const urls=['./','index.html','app.js','theme.js','theme.css','order.js','ocr/fra.traineddata','dossier.js','faults.js','sport.css','occasion.js','design.css','scan.js','ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-lstm.wasm.js','ocr/eng.traineddata','vehicles.js','folders.js','style.css','conceptc.jpg','activesphere.jpg','grandsphere.jpg','gallery.js','catalog.zip','icon.svg','zip.js','manifest.webmanifest','192.png','512.png','logos/audi.png','logos/volkswagen.png','logos/seat.jpg','logos/skoda.png','logos/cupra.jpg','logos/volkswagen-commercial-vehicles.png','logos/porsche.jpg','logos/bentley.jpg','logos/automobili-lamborghini.png','logos/ducati.png','logos/odis.svg'].map(f=>new URL(f,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('atelier-auto-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&urls.includes(e.request.url))e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)))
});

