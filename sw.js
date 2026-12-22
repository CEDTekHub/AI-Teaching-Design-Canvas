/* Newest page when online, saved copy when offline or when the network is slow. */
const C='teaching-canvas-fef51dbf1a',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('teaching-canvas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{let r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 let home=r.mode==='navigate'&&[new URL('./',location).pathname,new URL('index.html',location).pathname].includes(u.pathname);
 if(home)e.respondWith((async()=>{let c=await caches.open(C),saved=await c.match('./'),net=fetch(r).then(a=>{if(a.ok&&!a.redirected)c.put('./',a.clone());return a});if(!saved)return net;net.catch(()=>{});return Promise.race([net.catch(()=>saved),new Promise(k=>setTimeout(()=>k(saved),4000))])})());
 else if(F.some(f=>f!=='./'&&new URL(f,location).pathname===u.pathname))e.respondWith(caches.match(r).then(a=>a||fetch(r)))});
