/* City Boi offline cache. Big Plans lives at the same web address and has its own caches:
   only caches whose names start with "cityboi-" are ever touched here. */
const V='cityboi-v7.3';
const CORE=['./','./index.html','./js/i18n.js','./js/core.js','./js/drive.js','./js/cloud.js','./js/content.js','./js/looks.js','./js/cityboi.js','./js/art.js','./js/agencies.js','./js/ai.js','./js/stats.js','./js/shop.js','./js/camtips.js','./js/camera2.js','./js/capwriter.js','./js/capbank.js','./js/capprompt.js','./js/radar.js','./js/igoff.js','./img/rc/rc1.jpg','./img/rc/rc2.jpg','./img/rc/rc3.jpg','./img/rc/rc4.jpg','./img/rc/rc5.jpg','./img/rc/rc6.jpg','./img/rc/rc7.jpg','./img/rc/rc8.jpg','./img/rc/rc8b.jpg','./manifest.webmanifest',
 './glass/dist/glass.js','./glass/dist/glass.css',
 './fonts/inter.woff2','./fonts/instrument-serif.woff2','./fonts/instrument-serif-italic.woff2','./fonts/plex-arabic-400.woff2','./fonts/plex-arabic-600.woff2',
 './icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cityboi-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==self.location.origin)return; // never cache Google sign-in, Drive or AI calls
  if(!u.pathname.startsWith(new URL(self.registration.scope).pathname))return; // leave Big Plans alone
  // Network first so updates arrive, cache when offline.
  e.respondWith(fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})
   .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):undefined))));
});
