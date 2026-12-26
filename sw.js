// Dorso funziona anche senza rete: pagina dalla rete se c'è, altrimenti dalla copia.
const C='dorso-2',F=['./','index.html','zxing.min.js','manifest.webmanifest','icona-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('dorso-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;const mio=u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!mio&&!font)return;
 const met=r=>{if(r.ok||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r};
 e.respondWith(font?caches.match(q).then(r=>r||fetch(q).then(met)):fetch(q).then(met).catch(()=>caches.match(q).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):Response.error()))))});
