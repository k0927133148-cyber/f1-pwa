const C='f1-pwa-v2';
const SHELL=['./','./index.html','./style.css','./app.js','./drivers2026.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
if(e.request.url.includes('api.jolpi.ca')) return; // API 不經 SW，快取由 app.js 管，避免舊積分卡住
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
