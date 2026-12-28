// Kartu logo tetap muncul saat ikon diklik tanpa internet. Selama ada internet selalu memakai halaman terbaru,
// simpanan hanya dipakai kalau gagal. Yang disimpan hanya halaman /masuk/, bukan aplikasi atau data
const SIMPANAN="eform-masuk",HALAMAN="/masuk/";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(SIMPANAN).then(c=>c.add(new Request(HALAMAN,{cache:"reload"}))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  if(e.request.mode!=="navigate")return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&new URL(e.request.url).pathname===HALAMAN){const s=r.clone();e.waitUntil(caches.open(SIMPANAN).then(c=>c.put(HALAMAN,s)))}
    return r;
  }).catch(()=>caches.match(HALAMAN).then(s=>s||Response.error())));
});
