/* 감귤라이더: 인터넷이 되면 항상 최신 버전, 안 되면 마지막으로 받은 버전으로 실행 */
const C='idong-app';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 if(r.mode=='navigate')e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
   const net=fetch(r.url,{cache:'no-cache'}).then(async x=>{if(x.ok){await c.put('./',x.clone());return x}throw 0});
   if(!old)return net;net.catch(()=>{});
   return Promise.race([net.catch(()=>old.clone()),new Promise(ok=>setTimeout(()=>ok(old.clone()),8000))])})());
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)||u.origin==location.origin&&/\.(png|webmanifest)$/.test(u.pathname))e.respondWith(caches.open(C).then(async c=>await c.match(r)||fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x})))});
