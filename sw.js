// PHELONIC offline support. HTML is network-first, so every update you upload shows up right away;
// icons and the 3D library are cached so the game also opens offline after the first visit.
const V='phelonic-v1',THREE='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','favicon-64.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);await Promise.allSettled(FILES.map(u=>c.add(new Request(u,{cache:'reload'}))));try{await c.put(THREE,await fetch(THREE,{mode:'no-cors'}))}catch(_){}self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),page=u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'));
if(page){e.respondWith(fetch(r).then(x=>{const cp=x.clone();caches.open(V).then(c=>c.put(r,cp));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))}
else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x&&(x.ok||x.type==='opaque')){const cp=x.clone();caches.open(V).then(c=>c.put(r,cp))}return x})))});
