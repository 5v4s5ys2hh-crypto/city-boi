/* City Boi → Camera, redesigned (v6.2) for Faisal's Canon PowerShot SX740 HS.
   One screen: pick the light (or tap Now), see the settings on a camera-style panel, then the
   step-by-step and the photo recipes for that light. Everything else is folded at the bottom.
   Uses the same data as before (CT and CTW in camtips.js, CAM in cityboi.js, recipes in camtips.js). */

Object.assign(WORDS.en,{
 camNow:'◉ Now',camNowIs:'Now in Riyadh',sunrise:'Sunrise',sunset:'Sunset',camLight:'Pick your light',camExp:'Exposure',camOr:'or',
 camSteps:'Step by step',camRecipes:'Recipes for this light',camAllRc:'All recipes',camShots:'Shot types',camBasics:'Basics and tips',camNoRc:'No recipe for this light yet. Add your own below.',
 camWeather:'Weather tips'
});
Object.assign(WORDS.ar,{
 camNow:'◉ الحين',camNowIs:'الحين في الرياض',sunrise:'الشروق',sunset:'الغروب',camLight:'اختر الإضاءة',camExp:'التعريض',camOr:'أو',
 camSteps:'خطوة بخطوة',camRecipes:'وصفات لهالإضاءة',camAllRc:'كل الوصفات',camShots:'أنواع اللقطات',camBasics:'الأساسيات والنصايح',camNoRc:'ما فيه وصفة لهالإضاءة للحين. أضف وصفتك تحت.',
 camWeather:'نصايح الجو'
});

// which step-by-step guides (CAM) and recipes belong to which light (CT index)
const CAM_FOR={1:[1,0],5:[3],6:[3],8:[7]};
const SHOT_TYPES=[4,7,6,5,2]; // Outfit shots, Shooting yourself, Reels, Products, Warm film look
const RC_LIGHT={'seed-rc1':0,'seed-rc2':0,'seed-rc3':1,'seed-rc4':0,'seed-rc5':0,'seed-rc6':3,'seed-rc7':0,'seed-rc8':1,'seed-rc9':0,'seed-rc10':0};
let shotOn=4;try{shotOn=+(localStorage.getItem(KEY+'.shot')||4)}catch(e){}
if(!SHOT_TYPES.includes(shotOn))shotOn=4;

/* sunrise and sunset in Riyadh (minutes after midnight), from the prayer-time maths */
function sunTimes(d){const{decl,eqt}=solarR(d),noon=720-4*RY.lon-eqt+RY.tz*60,h=haR(decl,-.833);return{rise:noon-h,set:noon+h}}
function lightNow(){const t=new Date(Date.now()+3*36e5),m=t.getUTCHours()*60+t.getUTCMinutes(),s=sunTimes(ryToday());
 if(m<s.rise-30||m>s.set+40)return 5;              // night: city at night, handheld
 if(m<s.rise+60||m>s.set-70)return 1;              // first hour after sunrise / last hour before sunset
 return 0}                                          // daytime: bright daylight

const lcdTile=(k,v)=>`<div class="lt"><span>${esc(T(k))}</span><b dir="ltr">${esc(ctv(v))}</b></div>`;
function lcd(c){const modes=String(c.m).split('/').map(x=>x.trim());
 return `<div class="lcd"><div class="lcdtop"><span class="dial">${esc(modes[0])}</span><div class="sp"><div class="lname">${c.e} ${esc(L(c.t))}</div>${modes.length>1?`<div class="lsub">${esc(T('camOr'))} ${esc(modes.slice(1).join(' / '))}</div>`:''}</div><span class="lrec">SX740</span></div>
 <div class="lgrid">${lcdTile('ctIso',c.i)}${lcdTile('ctAp',c.a)}${lcdTile('ctSh',c.s)}</div></div>`}

vBCam=function(){if(!(ctOn>=0&&ctOn<=CT.length))ctOn=0;
 const s=sunTimes(ryToday()),now=lightNow();
 const chips=CT.map((c,i)=>`<button class="chip sm${ctOn===i?' on':''}" data-act="ctPick" data-v="${i}">${c.e} ${esc(L(c.t))}</button>`).join('')+`<button class="chip sm${ctOn===CT.length?' on':''}" data-act="ctPick" data-v="${CT.length}">${CTW.e} ${esc(T('camWeather'))}</button>`;
 let panel,steps='',rcs='';
 if(ctOn===CT.length)panel=`<div class="card tile t-mint"><div class="st">${CTW.e} ${esc(L(CTW.t))}</div><pre class="body" dir="auto">${esc(L(CTW.s))}</pre></div>`;
 else{const c=CT[ctOn];
  panel=lcd(c)+`<div class="card tile t-mint" style="margin-top:10px"><p class="ctp ctm" style="margin:0"><b>${esc(T('ctMine'))}:</b> ${esc(L(c.mine))}</p><p class="ctp"><b>${esc(T('ctTip'))}:</b> ${esc(L(c.tip))}</p></div>`;
  steps=(CAM_FOR[ctOn]||[]).map(i=>`<details class="card"${i===(CAM_FOR[ctOn]||[])[0]?' open':''}><summary class="camh">${camArt(i)}<span class="st sp">${esc(T('camSteps'))}: ${esc(L(CAM[i].t))}</span></summary><pre class="body" dir="auto">${esc(L(CAM[i].s))}</pre></details>`).join('');
  const mine=S.recipes.filter(r=>RC_LIGHT[r.id]===ctOn);
  rcs=`<span class="lbl" style="margin-top:18px">${esc(T('camRecipes'))}</span>${mine.length?mine.map(rcCard).join(''):`<div class="help">${esc(T('camNoRc'))}</div>`}`}
 const shot=`<span class="lbl" style="margin-top:18px">${esc(T('camShots'))}</span><div class="opts">${SHOT_TYPES.map(i=>`<button class="chip sm${shotOn===i?' on':''}" data-act="shotPick" data-v="${i}">${esc(L(CAM[i].t))}</button>`).join('')}</div>
  <div class="card"><div class="camh">${camArt(shotOn)}<div class="st sp">${esc(L(CAM[shotOn].t))}</div></div><pre class="body" dir="auto">${esc(L(CAM[shotOn].s))}</pre></div>`;
 const others=S.recipes.filter(r=>RC_LIGHT[r.id]!==ctOn);
 const all=`<details class="card"><summary class="st">${esc(T('camAllRc'))} · ${S.recipes.length}</summary><div class="help" style="margin:8px 0">${esc(T('rcHelp'))}</div>${others.map(rcCard).join('')}<button class="btn" data-act="rcNew">＋ ${esc(T('rcAdd'))}</button></details>`;
 const keep=`<details class="card tile t-butter" style="margin-top:18px"><summary class="st">💾 ${esc(T('keepT'))}</summary><pre class="body" dir="auto" style="margin-top:10px">${esc(L(KEEP))}</pre></details>`;
 const basics=`<details class="card"><summary class="st">${esc(T('camBasics'))}</summary><p class="help">${esc(T('ctModes'))}</p><p class="help">${esc(T('camNote'))}</p>

  <span class="lbl" style="margin-top:12px">${esc(T('lookT'))}</span><pre class="body" dir="auto">${esc(L(LOOK))}</pre><p class="help">${esc(L(LOOKBY))}</p><p class="help">${esc(T('ctFrom'))}</p></details>`;
 return `<div class="row" style="margin-top:14px;gap:8px"><span class="lbl sp" style="margin:0">${esc(T('camLight'))}</span><button class="btn alt xs${ctOn===now?' on':''}" data-act="ctNow">${esc(T('camNow'))}</button></div>
 <div class="help" style="margin:4px 0 0">${esc(T('sunrise'))} ${hm(s.rise)} · ${esc(T('sunset'))} ${hm(s.set)}</div>
 <div class="chips">${chips}</div>${panel}${steps}${rcs}${shot}${keep}${all}${basics}`};

Object.assign(A,{
 ctNow(){ctOn=lightNow();try{localStorage.setItem(KEY+'.ct',ctOn)}catch(e){}SAFE.toast(T('camNowIs')+': '+L(CT[ctOn].t),'info');render(1)},
 shotPick(v){shotOn=+v;try{localStorage.setItem(KEY+'.shot',shotOn)}catch(e){}render(1)}
});

/* Poses are gone from City Boi (v6.2) */
{const i=BSUBS.findIndex(x=>x[0]==='poses');if(i>=0)BSUBS.splice(i,1);if(bsub==='poses')bsub='today'}
