// Önce ağdan al, internet yoksa son kopyayı göster
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open('kb-v1').then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r)));
});
