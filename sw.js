// Always tries the network first, so a new version shows straight away. The saved copy is only for being offline.
const KEEP='goodies-1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.pathname.startsWith('/_vercel')||(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(KEEP).then(k=>k.put(e.request,c)))}return r})
    .catch(async()=>await caches.match(e.request)||Response.error()));
});