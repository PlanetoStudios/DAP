const CACHE='dungeons-planets-v1';
const FILES=['./','./index.html','./manifest.json','./yuri.webp','./icon-192.png','./icon-512.png','./londrina-400.woff2','./londrina-900.woff2','./barlow-500.woff2','./barlow-700.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dungeons-planets')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
