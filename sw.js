// keeps the hall and the building game on the device from the start; the puzzle game (big) is kept piece by piece while it loads
const V='cabane-dca7c89712',P='phenix-ea05fda5e2',FILES=["./", "helene/", "lili/", "manifest.webmanifest", "fonts/zh.woff", "fonts/latin.woff", "img/icon-192.png", "img/castle-1600.webp", "img/meadow-1600.webp", "img/alpine-1600.webp", "img/phoenix-1600.webp"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(async c=>{for(const f of FILES)await c.add(new Request(f,{cache:'no-cache'}))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>/^(cabane|phenix)-/.test(n)&&n!==V&&n!==P).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The family hall and first two games retain their original cache behavior.
async function openSwiss(request){
 const c=await caches.open(V);
 const entry=new URL('./swiss/',self.registration.scope).href;
 try{
  const response=await fetch(request,{cache:'no-store'});
  if(response.ok && response.status===200)await c.put(entry,response.clone()).catch(()=>{});
  return response;
 }catch(error){const saved=await c.match(entry);if(saved)return saved;throw error}
}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;if(u.pathname==='/swiss/'||u.pathname==='/swiss/index.html'){e.respondWith(openSwiss(e.request));return}if(u.pathname.startsWith('/italiano/audio/'))return;
if(u.pathname.startsWith('/italiano/asr/'))return;
if(u.pathname==='/'||u.pathname==='/index.html'||u.pathname==='/italiano/'||u.pathname==='/italiano/index.html'){
const entry=new URL(u.pathname.startsWith('/italiano/')?'./italiano/':'./',self.registration.scope).href;
e.respondWith((async()=>{const c=await caches.open(V);try{const r=await fetch(e.request,{cache:'no-store'});if(r.ok&&r.status===200)await c.put(entry,r.clone()).catch(()=>{});return r}catch(err){const saved=await c.match(entry);if(saved)return saved;throw err}})());return}
const ph=u.pathname.includes('/phenix/');e.respondWith(caches.open(ph?P:V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});if(h)return h;const r=await fetch(ph?new Request(e.request.url,{cache:'no-cache'}):e.request);if(r.ok&&r.status===200)await c.put(e.request,r.clone()).catch(()=>{});return r}))});
