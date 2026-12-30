// Serves the saved copy first, so the site opens with no internet. A new build gets a new name and replaces the old copy.
const NAME='five-box-271b4de8d6', FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('five-box-')&&n!==NAME&&n!=='five-box-sound').map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.url.includes('/audio/'))return e.respondWith(caches.open('five-box-sound').then(c=>c.match(e.request.url)).then(r=>r||fetch(e.request)));
  e.respondWith(caches.open(NAME).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
