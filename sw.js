/* City Boi offline cache. Big Plans lives at the same web address and has its own caches:
   only caches whose names start with "cityboi-" are ever touched here. */
const V='cityboi-v8.4';
const CORE=['./','./index.html','./js/net.js','./js/motion.js','./js/i18n.js','./js/core.js','./js/drive.js','./js/cloud.js','./js/content.js','./js/looks.js','./js/tryon.js','./js/cityboi.js','./js/art.js','./js/agencies.js','./js/ai.js','./js/stats.js','./js/shop.js','./js/camtips.js','./js/camera2.js','./js/capwriter.js','./js/capbank.js','./js/capprompt.js','./js/radar.js','./js/igoff.js','./js/ipad.js','./img/rc/rc1.jpg','./img/rc/rc2.jpg','./img/rc/rc3.jpg','./img/rc/rc4.jpg','./img/rc/rc5.jpg','./img/rc/rc6.jpg','./img/rc/rc7.jpg','./img/rc/rc8.jpg','./img/rc/rc8b.jpg','./manifest.webmanifest',
 './glass/dist/glass.js','./glass/dist/glass.css',
 './fonts/inter.woff2','./fonts/instrument-serif.woff2','./fonts/instrument-serif-italic.woff2','./fonts/plex-arabic-400.woff2','./fonts/plex-arabic-600.woff2',
 './icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png'];
const PRE='cityboi-',KEEP=[],SEEN=null,SEENRE=/\/(slides|picbank)\//;
/* OPENING RULE: the app always opens from the copy saved on this phone, straight away. It never waits for the
   internet. (Asking the internet first left a black screen when the phone showed signal but nothing got through.)
   Updates arrive through this file: when V changes, the whole new version is saved first, and only then used.
   Pictures and fonts already on the phone are reused, so give a changed picture a new file name. */
const PAGE='./index.html',CODE=/\.(html|js|css|webmanifest)$/;
self.addEventListener('install',e=>{e.waitUntil((async()=>{
  const c=await caches.open(V),list=CORE.filter(x=>x!=='./');let i=0;
  const one=async u=>{
    let r=CODE.test(u)?null:await caches.match(u);
    if(!r)r=await fetch(CODE.test(u)?new Request(u+'?v='+encodeURIComponent(V),{cache:'reload'}):u);
    if(!r||!r.ok)throw new Error('could not save '+u);
    await c.put(u,r)};
  await Promise.all(Array.from({length:6},async()=>{while(i<list.length)await one(list[i++])}));
  /* The phone keeps the app as one page with all its code inside. Opening then needs a single read, so it can not
     come up half loaded (on a dead signal one of the separate files once failed and the app stayed empty). */
  try{let h=await(await c.match(PAGE)).text();
    for(const[tag,src]of[...h.matchAll(/<script src="([\w./-]+\.js)"><\/script>/g)]){const r=await c.match('./'+src);if(!r)continue;
      const js=(await r.text()).replace(/<\/script/gi,'<\\/script');if(/<!--[\s\S]*<script/i.test(js))continue;h=h.replace(tag,()=>'<script>\n'+js+'\n</scr'+'ipt>')}
    await c.put(PAGE,new Response(h,{headers:{'content-type':'text/html; charset=utf-8'}}))}catch(x){}
  await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  for(const k of await caches.keys()){
    if(!k.startsWith(PRE)||k===V||KEEP.includes(k))continue;
    if(SEEN)try{const o=await caches.open(k),s=await caches.open(SEEN);for(const q of await o.keys())if(SEENRE.test(q.url)&&!(await s.match(q)))await s.put(q,await o.match(q))}catch(x){}
    await caches.delete(k)}
  await self.clients.claim()})())});
const NONET=()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:17px/1.5 -apple-system,sans-serif;margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;padding:24px;background:#151512;color:#f3f1ea"><h1 style="font-size:22px">No internet right now</h1><p>Your data is safe on this phone. Connect once and the app will open again.</p><button onclick="location.reload()" style="font:600 17px -apple-system,sans-serif;padding:14px 22px;border:0;border-radius:999px">Try again</button>',{status:200,headers:{'content-type':'text/html;charset=utf-8'}});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url),scope=new URL(self.registration.scope);
  if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return; // sign-ins, AI, cloud save and the other apps are left alone
  e.respondWith((async()=>{
    const c=await caches.open(V),home=r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===scope.pathname+'index.html');
    const m=home?await c.match(PAGE):(await c.match(r,{ignoreSearch:true})||await caches.match(r,{ignoreSearch:true}));
    if(m)return m;
    const net=fetch(r).then(res=>{if(SEEN&&res&&res.status===200&&SEENRE.test(u.pathname)){const cp=res.clone();caches.open(SEEN).then(s=>s.put(u.origin+u.pathname,cp)).catch(()=>{})}return res});
    if(r.mode!=='navigate')return net;
    return Promise.race([net.catch(NONET),new Promise(ok=>setTimeout(()=>ok(NONET()),20000))])})())});
