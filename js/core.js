/* City Boi: state, saving, screens and settings.
   Everything is saved on this phone first (localStorage), then backed up to Google Drive by drive.js.
   City Boi is its own app. It happens to live on the same web address as Big Plans, so every key here starts with "cityboi_" to keep them apart. */
const APP_VERSION='8.3';          // keep in step with V in sw.js
const KEY='cityboi_v1';
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');

/* ---------- state ----------
   Lists hold objects with an id and a "mod" time, so two copies can be merged without losing anything.
   Deleting something records its id in S.del, so a merge doesn't bring it back. */
const DEF=()=>({v:1,lang:'en',theme:'auto',design:'glass',look:'cityboi',lookPair:{on:false,day:'cityboi',night:'sunset'},name:'Faisal',handle:'faisal.moh_',del:{},lastExport:0});
let S=DEF();
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o)S=Object.assign(DEF(),o)}catch(e){}
let tab='home';
try{const t=localStorage.getItem(KEY+'.tab');if(t)tab=t}catch(e){}

let SAVE_T=0;
function saveSoon(){clearTimeout(SAVE_T);SAVE_T=setTimeout(()=>{SAVE_T=0;save()},400)}
function save(){if(SAVE_T){clearTimeout(SAVE_T);SAVE_T=0}
 try{localStorage.setItem(KEY,JSON.stringify(S));if(SAFE.saveFailed)SAFE.saveFailed=0}catch(e){SAFE.onSaveError()}
 try{GD.sched()}catch(e){}try{CS.sched()}catch(e){}}
/* Remove a list item everywhere, and remember it was deleted. */
function forget(list,id){const i=list.findIndex(x=>x.id===id);if(i>=0)list.splice(i,1);S.del[id]=Date.now()}

/* ---------- screens ---------- */
const TABS=[
 ['home','<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>'],
 ['content','<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>'],
 ['looks','<path d="M12 6a2 2 0 1 1 2 2c-1 0-2 .8-2 2l8 6H4l8-6"/>'],
 ['cityboi','<path d="M3 9h18l-1.5 5.5a2.5 2.5 0 0 1-2.4 1.5H15a2 2 0 0 1-2-1.6L12 12l-1 2.4A2 2 0 0 1 9 16H6.9a2.5 2.5 0 0 1-2.4-1.5z"/>'],
 ['agencies','<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12h18"/>']];
if(!TABS.some(t=>t[0]===tab))tab='home';

const LINES=['Who is he ?!','Miu miu boi','+966 hot n fun','Our Uber is outside','Fresh of the runway','Prada but make it Miumiu','How much Loewe is too much Loewe','Too hot to handle','More mirror selfies',
 'City Boi checked in.','Different city, same shades.','Riyadh at night, City Boi at large.','He’s not lost, the city found him.','Our Uber is outside. Again.'];
let lineI=Math.floor(Date.now()/864e5)%LINES.length;

function greet(){const h=new Date().getHours();return h<12?T('morning'):h<17?T('afternoon'):T('evening')}
function today(){return new Date().toLocaleDateString(S.lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{weekday:'long',day:'numeric',month:'long'})}

const PARTS_DONE=5;
function vHome(){
 return `<section class="hero"><div class="kick">${esc(today())}</div><h2>${esc(greet())}, <i>${esc(S.lang==='ar'?'سيتي بوي':'City Boi')}</i>.</h2><div class="sub">${esc(T('tagline'))}</div></section>
 ${SAFE.banners()}
 <div class="card tile t-butter line"><div class="lbl">${esc(T('todayLine'))}</div><div class="big" lang="en" dir="ltr">${MO.text('line','“'+LINES[lineI]+'”')}</div>
  <div class="row"><button class="btn sm" data-act="copyLine">${esc(T('copy'))}</button><button class="btn sm alt" data-act="nextLine">${esc(T('anotherLine'))}</button></div></div>
 ${typeof homeExtra==='function'?homeExtra():''}`}

function vSoon(titleKey,listKey,part,tint){
 return `<section class="hero"><div class="kick">${esc(T('comingIn'))} ${part}</div><h2>${esc(T(titleKey))}</h2></section>
 <div class="card tile t-${tint}"><ul class="soon">${T(listKey).map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`}

const VIEWS={home:vHome};

function curLook(){const p=S.lookPair||{};if(p.on){const h=new Date().getHours();return(h>=19||h<5)?p.night:p.day}return S.look||'cityboi'}
function applyTheme(){const r=document.documentElement,lk=curLook();r.dataset.t=S.theme;r.dataset.design=S.design||'glass';r.dataset.look=lk;
 r.classList.toggle('dark',lk==='cityboi'?(S.theme==='dark'||(S.theme==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)):LOOK_DARK[lk]===1);
 r.lang=S.lang;r.dir=S.lang==='ar'?'rtl':'ltr';$('ttl').textContent=T('app');document.title=T('app')}
function renderNav(){const G=MO.light()?null:window.PlannerGlass,n=$('nav'),p=$('navp');
 if(G){p.hidden=true;n.hidden=false;G.nav(n,TABS.map(t=>({value:t[0],label:T(t[0]),icon:t[1]})),tab,v=>A.tab(v));return}
 n.hidden=true;p.hidden=false;MO.nav(p,TABS.map(t=>({v:t[0],label:T(t[0]),icon:t[1]})),tab,'data-act')}
function render(keep){const y=scrollY;applyTheme();renderNav();$('app').innerHTML=VIEWS[tab]();$('app').dataset.anim=keep?'0':(window.slideDir>0?'n':window.slideDir<0?'p':'1');window.slideDir=0;scrollTo(0,keep?y:0)}

/* ---------- settings ---------- */
const DESIGNS=['glass','clean','paper','glow','street'];
/* [id, background, card, accent, tile] for the little previews */
const LOOKS=[['cityboi','linear-gradient(170deg,#f6f4ed,#f3eab7)','rgba(255,255,255,.85)','#151512','#e1bbca'],
 ['indigo','linear-gradient(170deg,#f3f4fb,#dfe1f3)','rgba(255,255,255,.75)','#2f33c9','#d6d4f7'],
 ['sage','linear-gradient(175deg,#f2f6ef,#c9dbc5)','rgba(255,255,255,.7)','#2d4733','#bcd6b4'],
 ['desk','linear-gradient(90deg,#1d2945 0 22%,#f4f5f8 22%)','#fff','#1d2945','#dceafd'],
 ['becoming','linear-gradient(170deg,#f7e9e7,#e6c5c8)','rgba(255,249,247,.8)','#6c1a2e','#dfb8c0'],
 ['sunset','radial-gradient(90% 60% at 50% 110%,#f2785a,transparent 70%),linear-gradient(180deg,#0b090b,#2a1216)','linear-gradient(140deg,rgba(242,138,104,.5),rgba(120,80,200,.35))','#ffd1b3','#f28a68']];
const LOOK_DARK={sunset:1};
const lookName=id=>T('lk_'+id);
function lookSw(x,on,act){return`<button class="pal${on?' on':''}" data-act="${act}" data-v="${x[0]}" aria-pressed="${on}"><span class="psw" style="background:${x[1]}"><b style="background:${x[3]}"></b><i style="background:${x[2]}"></i><em style="background:${x[4]}"></em></span><span class="pnm">${esc(lookName(x[0]))}</span></button>`}
function looksBlock(){const p=S.lookPair||{on:false,day:'cityboi',night:'sunset'},opt=v=>LOOKS.map(x=>`<option value="${x[0]}"${v===x[0]?' selected':''}>${esc(lookName(x[0]))}</option>`).join('');
 return`<span class="lbl">${esc(T('colours'))}</span>${seg('lookMode',p.on?'pair':'one',[['one',T('oneLook')],['pair',T('dayNight')]])}<div style="height:10px"></div>
 ${p.on?`<div class="pairrow"><label class="help">${esc(T('dayLook'))}<select data-chg="lookDay">${opt(p.day)}</select></label><label class="help">${esc(T('nightLook'))}<select data-chg="lookNight">${opt(p.night)}</select></label></div><div class="help">${esc(T('pairHelp'))}</div>`
 :`<div class="pals">${LOOKS.map(x=>lookSw(x,(S.look||'cityboi')===x[0],'look')).join('')}</div><div class="help">${esc(T('lookHelp'))}</div>`}`}
function seg(act,cur,opts){return`<div class="seg">${opts.map(o=>`<button class="${cur===o[0]?'on':''}" data-act="${act}" data-v="${o[0]}">${esc(o[1])}</button>`).join('')}</div>`}
function settings(){try{if(GD.on()||GD.cid())GD.load().catch(()=>{})}catch(e){}
 const shared=!!GD.sharedCid();
 return`<div class="sheet" data-act="closeSheet"><div role="dialog" aria-modal="true" aria-label="${esc(T('settings'))}">
 <div class="row"><h2 class="sp">${esc(T('settings'))}</h2><button class="iconbtn" data-act="closeSheet" aria-label="${esc(T('close'))}">✕</button></div>
 <span class="lbl">${esc(T('language'))}</span>${seg('lang',S.lang,[['en','English'],['ar','العربية']])}
 ${looksBlock()}
 <span class="lbl">${esc(T('theme'))}</span>${seg('theme',S.theme,[['auto',T('auto')],['light',T('light')],['dark',T('dark')]])}
 <span class="lbl">${esc(T('design'))}</span><div class="dsg">${DESIGNS.map(d=>`<button class="d-${d} ${(S.design||'glass')===d?'on':''}" data-act="design" data-v="${d}" aria-label="${esc(T('d_'+d))}"><i></i>${esc(T('d_'+d))}</button>`).join('')}</div>
 <span class="lbl">${esc(T('motion'))}</span>${seg('motion',S.motion===false?'off':'on',[['on',T('mOn')],['off',T('mOff')]])}<div class="help">${esc(T('motionHelp'))}</div>
 <span class="lbl">${esc(T('bar'))}</span>${seg('bar',S.bar||'auto',[['auto',T('auto')],['glass',T('barG')],['light',T('barL')]])}<div class="help">${esc(T('barHelp'))}</div>
 ${CS.section()}
 <span class="lbl">${esc(T('driveTitle'))}</span>${CS.ok()?`<div class="help">${esc(S.lang==='ar'?'اختياري: مع الحفظ في السحابة، درايف ما يفتح نوافذ لحاله. يحفظ بس لما تضغط احفظ الحين.':'Optional now: with cloud save on, Drive no longer opens pop-ups by itself. It backs up only when you tap Back up now.')}</div>`:''}
 ${GD.on()?`<div class="help" id="gdmsg">${esc(GD.last||T('driveOn'))}</div><div class="row wrap"><button class="btn sm" data-act="gdBack">${esc(T('backupNow'))}</button><button class="btn alt sm" data-act="gdRestore">${esc(T('restore'))}</button><button class="btn alt sm" data-act="gdOff">${esc(T('disconnect'))}</button></div>`
 :`<div class="help">${esc(T('driveOff'))} ${esc(shared?T('driveShared'):T('driveNoId'))}</div>${shared?'':`<input type="text" id="gdcid" placeholder="${esc(T('clientId'))}" value="${esc(GD.cid())}" autocomplete="off" autocapitalize="off" spellcheck="false">`}<button class="btn" data-act="gdConnect">${esc(T('connect'))}</button><div class="help" id="gdmsg">${esc(GD.last||'')}</div>`}
 <span class="lbl">${esc(T('fileTitle'))}</span><div class="help">${esc(T('fileHelp'))}</div>
 <div class="row wrap"><button class="btn sm" data-act="safeExport">${esc(T('exportFile'))}</button><button class="btn alt sm" data-act="safeImport">${esc(T('importFile'))}</button></div>
 <input type="file" id="impf" accept="application/json,.json" hidden>
 ${SAFE.ls('undoAt')?`<span class="lbl">${esc(T('undoTitle'))}</span><div class="help">${esc(T('undoHelp'))}</div><button class="btn alt sm" data-act="safeUndo">${esc(T('undoBtn'))}</button>`:''}
 <span class="lbl">${esc(T('about'))}</span><div class="help">${esc(T('version'))} ${APP_VERSION} · ${esc(T('offlineOk'))}</div><button class="btn alt sm" data-act="update">${esc(T('update'))}</button>
 </div></div>`}

/* ---------- actions (buttons carry data-act and data-v) ---------- */
const A={
 tab(v){if(!VIEWS[v])return;tab=v;try{localStorage.setItem(KEY+'.tab',v)}catch(e){}render()},
 settings(){$('sheet').innerHTML=settings()},
 closeSheet(el,e){if(e&&el.classList.contains('sheet')&&e.target!==el)return;$('sheet').innerHTML='';render(1)},
 lang(v){S.lang=v;save();render(1);$('sheet').innerHTML=settings()},
 theme(v){S.theme=v;save();applyTheme();$('sheet').innerHTML=settings()},
 look(v){if(!LOOKS.some(x=>x[0]===v))return;S.look=v;save();applyTheme();$('sheet').innerHTML=settings()},
 lookMode(v){S.lookPair=Object.assign({on:false,day:S.look||'cityboi',night:'sunset'},S.lookPair||{});S.lookPair.on=v==='pair';save();applyTheme();$('sheet').innerHTML=settings()},
 bar(v){S.bar=v;save();renderNav();$('sheet').innerHTML=settings()},
 motion(v){S.motion=v!=='off';save();renderNav();$('sheet').innerHTML=settings()},
 design(v){if(!DESIGNS.includes(v))return;S.design=v;save();applyTheme();$('sheet').innerHTML=settings()},
 nextLine(){lineI=(lineI+1)%LINES.length;render(1)},
 copyLine(){copyText(LINES[lineI])},
 gdOff(){try{localStorage.removeItem(KEY+'.gdon')}catch(e){}GD.tok=null;$('sheet').innerHTML=settings();render(1)},
 async update(){const r=window.checkUpdate?await checkUpdate():'offline';SAFE.toast(T(r==='new'?'updGet':r==='latest'?'updated':'updOff'),'info')}
};
function copyText(t){const done=()=>{const b=MO.btn;if(!(b&&b.matches('.btn,.link,.chip')&&MO.swap(b,b.offsetWidth<92?'✓':'✓ '+T('copied'))))SAFE.toast(T('copied'),'success')};
 if(navigator.clipboard&&isSecureContext)navigator.clipboard.writeText(t).then(done,fb);else fb();
 function fb(){const a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();done()}}

document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el)return;const f=A[el.dataset.act];if(!f)return;
 if(el.dataset.act==='closeSheet'){f(el,e);return}
 e.preventDefault();f(el.dataset.v!==undefined?el.dataset.v:el,e)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('sheet').innerHTML)$('sheet').innerHTML=''});

/* look pickers (day and night) */
document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.chg;if(k!=='lookDay'&&k!=='lookNight')return;S.lookPair=Object.assign({on:true,day:'cityboi',night:'sunset'},S.lookPair||{});S.lookPair[k==='lookDay'?'day':'night']=e.target.value;save();applyTheme()});
setInterval(()=>{if((S.lookPair||{}).on)applyTheme()},60000);
