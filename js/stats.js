/* City Boi: My stats. Your own Instagram numbers through your Worker (routes /ig/…), read-only.
   The Meta token stays in Cloudflare as a secret (META_TOKEN); this app only sends its device code.
   Four parts, each with its own ↻ and "Updated" time: Overview, Posts, Audience, Stories.
   The Worker also refreshes them every night and saves story stats every hour; this app keeps a copy of
   the story history in S.igStories (backed up and merged like every list) so it is never lost. */

Object.assign(WORDS.en,{
 aStats:'My stats',stSetup:'Set up My stats',stSetupHelp:'Your Worker needs META_TOKEN and this device code in IG_CODE. Steps are in Settings, Help and repair.',
 devCode:'Your device code',copyCode:'Copy code',refresh:'Refresh',refreshAll:'Refresh all',updated:'Updated',never:'not yet',readyIn:'Ready in',min:'min',
 followers:'Followers',posts:'Posts',following:'Following',
 last30:'Last 30 days',reach:'Reach',views:'Views',engaged:'Accounts engaged',interactions:'Interactions',profileViews:'Profile visits',follows:'Follows',
 avgPosts:'Your recent posts',avgViews:'Avg views',avgReach:'Avg reach',engRate:'Engagement rate',saveRate:'Save rate',
 topPosts:'Top posts',audience:'Your audience',countries:'Countries',cities:'Cities',ages:'Ages',genders:'Gender',
 mediaKit:'Copy media kit',kitCopied:'Media kit copied',whatWorks:'✦ What’s working',growth:'Growth',vsWeek:'in 7 days',vsMonth:'in 30 days',
 stNoToken:'Your Worker has no META_TOKEN yet.',stCode:'Your Worker doesn’t know this device code yet. Add it to IG_CODE.',stErr:'Instagram said:',stBlocked:'Meta has paused your app or token, so Instagram won’t answer right now. Your saved numbers are safe. Fix: open developers.facebook.com → My Apps → your app and look for a red banner, “Required actions”, Alerts or a Data Use Checkup, and finish it. If nothing shows there, wait a few hours (too many refreshes can do this), then tap Refresh once.',stOffline:'You’re offline. Showing the last numbers you loaded.',stOldWorker:'Paste the new Worker code in Cloudflare (Part 7), then tap Refresh.',
 noDemo:'Instagram shows audience details once enough people are in each group.',likes:'likes',comments:'comments',saves:'saves',shares:'shares',
 stOver:'Overview',stPosts:'Posts',stAud:'Audience',stStories:'Stories',
 sortViews:'Views',sortSaves:'Saves',sortShares:'Shares',sortNew:'Newest',
 audFollow:'Followers',audEng:'Engaged',audReach:'Reached',audNote:'Totals only. Instagram never shares who viewed or liked. Small groups are hidden.',
 inRiyadh:'in Riyadh',ofCities:'of the people in the cities Instagram lists',men:'Men',women:'Women',unknown:'Not said',
 bestTime:'Best time to post',bestNote:'From your recent posts, Riyadh time. Small samples are noisy.',bestNone:'Needs a few more posts to spot a pattern.',anyDay:'Any day',postsN:'posts',
 storiesLive:'Live now',storiesHist:'Saved stories',storiesNone:'No stories saved yet. The Worker saves them every hour once it’s set up.',storiesAvg:'Avg reach per story (30 days)',
 replies:'replies',exits:'exits',fwd:'taps forward',back:'taps back',noLive:'No live stories right now.'
});
Object.assign(WORDS.ar,{
 aStats:'أرقامي',stSetup:'جهّز أرقامي',stSetupHelp:'الـ Worker يحتاج META_TOKEN ورمز هالجهاز في IG_CODE. الخطوات في الإعدادات، صفحة المساعدة.',
 devCode:'رمز جهازك',copyCode:'انسخ الرمز',refresh:'تحديث',refreshAll:'حدّث الكل',updated:'آخر تحديث',never:'للحين لا',readyIn:'جاهز بعد',min:'د',
 followers:'المتابعين',posts:'البوستات',following:'تتابع',
 last30:'آخر ٣٠ يوم',reach:'الوصول',views:'المشاهدات',engaged:'حسابات تفاعلت',interactions:'التفاعلات',profileViews:'زيارات البروفايل',follows:'متابعات',
 avgPosts:'آخر بوستاتك',avgViews:'متوسط المشاهدات',avgReach:'متوسط الوصول',engRate:'نسبة التفاعل',saveRate:'نسبة الحفظ',
 topPosts:'أفضل البوستات',audience:'جمهورك',countries:'الدول',cities:'المدن',ages:'الأعمار',genders:'الجنس',
 mediaKit:'انسخ الميديا كت',kitCopied:'انسخ الميديا كت',whatWorks:'✦ وش اللي ناجح',growth:'النمو',vsWeek:'في ٧ أيام',vsMonth:'في ٣٠ يوم',
 stNoToken:'الـ Worker ما فيه META_TOKEN للحين.',stCode:'الـ Worker ما يعرف رمز هالجهاز. أضفه في IG_CODE.',stErr:'انستقرام قال:',stBlocked:'ميتا أوقفت تطبيقك أو التوكن، فانستقرام ما يرد الحين. أرقامك المحفوظة سليمة. الحل: افتح developers.facebook.com ← My Apps ← تطبيقك، ودوّر على شريط أحمر أو “Required actions” أو Alerts أو Data Use Checkup وكمّله. إذا ما فيه شي، انتظر كم ساعة (كثرة التحديث تسبب هذا)، بعدين اضغط تحديث مرة وحدة.',stOffline:'أنت بدون نت. هذي آخر أرقام نزلتها.',stOldWorker:'الصق كود الـ Worker الجديد في كلاودفلير (الجزء ٧)، بعدين اضغط تحديث.',
 noDemo:'انستقرام يعرض تفاصيل الجمهور لما يكون في كل فئة عدد كافي.',likes:'لايك',comments:'تعليق',saves:'حفظ',shares:'مشاركة',
 stOver:'نظرة عامة',stPosts:'البوستات',stAud:'الجمهور',stStories:'الستوري',
 sortViews:'المشاهدات',sortSaves:'الحفظ',sortShares:'المشاركة',sortNew:'الأحدث',
 audFollow:'المتابعين',audEng:'اللي تفاعلوا',audReach:'اللي وصلهم',audNote:'أرقام إجمالية بس. انستقرام ما يقول مين شاف أو عمل لايك. الفئات الصغيرة مخفية.',
 inRiyadh:'في الرياض',ofCities:'من الناس في المدن اللي يعرضها انستقرام',men:'رجال',women:'نساء',unknown:'غير محدد',
 bestTime:'أفضل وقت للنشر',bestNote:'من آخر بوستاتك، بتوقيت الرياض. العينة الصغيرة تتغير.',bestNone:'يحتاج بوستات أكثر عشان يبان نمط.',anyDay:'أي يوم',postsN:'بوست',
 storiesLive:'شغالة الحين',storiesHist:'ستوريات محفوظة',storiesNone:'ما فيه ستوري محفوظ للحين. الـ Worker يحفظها كل ساعة بعد التجهيز.',storiesAvg:'متوسط الوصول للستوري (٣٠ يوم)',
 replies:'رد',exits:'خروج',fwd:'تقديم',back:'رجوع',noLive:'ما فيه ستوري شغال الحين.'
});

const IGPARTS=['profile','posts','audience','stories'];
const IG={
 get(){try{return JSON.parse(localStorage.getItem(KEY+'.igstats')||'null')}catch(e){return null}},
 set(o){try{localStorage.setItem(KEY+'.igstats',JSON.stringify(o))}catch(e){}},
 cool(p,v){let o={};try{o=JSON.parse(localStorage.getItem(KEY+'.igcool')||'{}')}catch(e){}if(v===undefined)return o[p]||0;o[p]=v;try{localStorage.setItem(KEY+'.igcool',JSON.stringify(o))}catch(e){}},
 left(p){return Math.max(0,15*6e4-(Date.now()-IG.cool(p)))},
 at(d,p){d=d||IG.get();if(!d)return 0;if(typeof d.at==='number')return d.at;const a=d.at||{};return p?a[p]||0:Math.max(0,...Object.values(a))},
 msg:'',busy:'',
 err(e){e=String(e||'');return /blocked|restricted|disabled|deactivated|\b368\b/i.test(e)?T('stBlocked'):T('stErr')+' '+e},
 url(){const u=AI.url();return u?u+'/ig/'+AI.tok():''},
 async load(part,fresh){const u=IG.url();if(!u){IG.msg=T('aiNoUrl');return false}if(navigator.onLine===false){IG.msg=T('stOffline');return false}
  IG.busy=part||'all';IG.paint();let ok=false;
  try{const r=await fetch(u+'?'+(part?'part='+part:'')+(fresh?'&fresh=1':''),{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});const j=await r.json().catch(()=>({}));
   if(r.status===503)IG.msg=T('stNoToken');else if(r.status===403)IG.msg=T('stCode');else if(!r.ok)IG.msg=IG.err(j.error||r.status);
   else if(typeof j.at==='number'||!j.at)IG.msg=T('stOldWorker');
   else{IG.take(j);IG.msg=part&&j.err&&j.err[part]?IG.err(j.err[part]):'';ok=true}}
  catch(e){IG.msg=T('aiDown')}finally{IG.busy='';IG.paint()}return ok},
 take(j){IG.set(j);const f=j.me&&j.me.followers_count;
  if(typeof f==='number'){S.ig.hist[ryToday()]=f;const ks=Object.keys(S.ig.hist).sort();while(ks.length>400)delete S.ig.hist[ks.shift()];S.ig.mod=now()}
  for(const s of j.storyHist||[]){if(!s||!s.id||S.del[s.id])continue;const old=S.igStories.find(x=>x.id===s.id),item={id:s.id,t:s.ts||'',type:s.type||'',perm:s.perm||'',m:s.m||{},nav:s.nav||null,mod:s.at||now()};
   if(!old)S.igStories.push(item);else if((old.mod||0)<item.mod)Object.assign(old,item)}
  S.igStories.sort((a,b)=>String(b.t).localeCompare(String(a.t)));if(S.igStories.length>500)S.igStories.length=500;save()},
 async refresh(part){const parts=part?[part]:IGPARTS,wait=parts.map(IG.left).filter(Boolean);
  if(wait.length===parts.length){SAFE.toast(T('readyIn')+' '+Math.ceil(Math.min(...wait)/6e4)+' '+T('min'),'info');return}
  for(const p of parts){if(IG.left(p))continue;IG.cool(p,Date.now());if(!(await IG.load(p,true))){IG.cool(p,0);break}}},
 paint(){const t=document.activeElement;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return; // never interrupt typing
  if((tab==='agencies'&&asub==='stats')||tab==='home')render(1)}
};
if(!S.ig||typeof S.ig!=='object')S.ig={};if(!S.ig.hist||typeof S.ig.hist!=='object')S.ig.hist={};
if(!Array.isArray(S.igStories))S.igStories=[];

const nf=n=>n==null||isNaN(n)?'–':Number(n).toLocaleString(S.lang==='ar'?'ar-SA-u-nu-latn':'en-US',{notation:n>=1e4?'compact':'standard',maximumFractionDigits:n>=100&&n<1e4?0:1});
const pct=n=>n==null||isNaN(n)?'–':(Math.round(n*10)/10)+'%';
const cName=k=>{try{return new Intl.DisplayNames([S.lang==='ar'?'ar':'en'],{type:'region'}).of(k)||k}catch(e){return k}};
const gName=k=>({M:T('men'),F:T('women'),U:T('unknown')})[k]||k;
const ryParts=ts=>{const d=new Date(new Date(ts).getTime()+3*36e5);return{wd:d.getUTCDay(),h:d.getUTCHours()}};
const score=m=>(m.ins&&(m.ins.views??m.ins.reach))??((m.like_count||0)+(m.comments_count||0));
function igCalc(d){const m=(d&&d.media)||[],f=(d&&d.me&&d.me.followers_count)||0,avg=k=>{const v=m.map(x=>x.ins&&x.ins[k]).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
 const inter=m.map(x=>(x.ins&&typeof x.ins.total_interactions==='number')?x.ins.total_interactions:(x.like_count||0)+(x.comments_count||0)),ai=inter.length?inter.reduce((a,b)=>a+b,0)/inter.length:null;
 const av=avg('views'),ar=avg('reach'),as=avg('saved');return{f,av,ar,eng:f&&ai!=null?ai/f*100:null,save:ar&&as!=null?as/ar*100:null}}
function growth(days){const h=S.ig.hist,ks=Object.keys(h).sort();if(ks.length<2)return null;const last=h[ks[ks.length-1]],cut=addDays(ks[ks.length-1],-days),old=ks.filter(k=>k<=cut).pop();return old?last-h[old]:null}
/* Best time: 3-hour windows by Riyadh weekday, ranked by average views (or reach), each needing 2+ posts. */
function bestTimes(d){const m=((d&&d.media)||[]).filter(x=>x.timestamp);
 const rank=byDay=>{const slots={};for(const x of m){const{wd,h}=ryParts(x.timestamp),k=(byDay?wd:-1)+':'+Math.floor(h/3);(slots[k]=slots[k]||[]).push(score(x)||0)}
  return Object.entries(slots).filter(([,v])=>v.length>=2).map(([k,v])=>{const[wd,b]=k.split(':').map(Number);return{wd,from:b*3,to:b*3+3,avg:v.reduce((x,y)=>x+y,0)/v.length,n:v.length}}).sort((a,b)=>b.avg-a.avg).slice(0,3)};
 const a=rank(true);return a.length>=2?a:rank(false)}
const dayName=wd=>new Date(Date.UTC(2024,0,7+wd)).toLocaleDateString(S.lang==='ar'?'ar-SA-u-ca-gregory':'en-GB',{weekday:'long',timeZone:'UTC'});
const hh=h=>{const x=h%24;return S.lang==='ar'?String(x).padStart(2,'0')+':00':((x%12)||12)+(x<12?'am':'pm')};
const when=t=>{if(!t)return T('never');const d=new Date(t);return(ds(d)===ds(new Date())?'':fmtDay(ds(d))+' ')+d.toLocaleTimeString(S.lang==='ar'?'ar-SA-u-nu-latn':'en-GB',{hour:'2-digit',minute:'2-digit'})};
const bars=(rows,lab,map)=>{if(!rows||!rows.length)return'';const tot=rows.reduce((a,b)=>a+b.v,0)||1;return`<span class="lbl" style="margin-top:12px">${esc(T(lab))}</span>${rows.slice(0,6).map(r=>`<div class="bar2"><span dir="auto">${esc(map?map(r.k):r.k)}</span><i style="--w:${Math.round(r.v/tot*100)}%"></i><b>${Math.round(r.v/tot*100)}%</b></div>`).join('')}`};
const thumb=m=>(m.thumbnail_url||m.media_url)?`<img src="${esc(m.thumbnail_url||m.media_url)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'<span class="ph"></span>';
const metLine=(m,keys)=>keys.filter(([k])=>k==='like_count'||k==='comments_count'?m[k]!=null:m.ins&&m.ins[k]!=null).map(([k,l])=>nf(k==='like_count'||k==='comments_count'?m[k]:m.ins[k])+' '+esc(S.lang==='ar'?T(l):T(l).toLowerCase())).join(' · ');
const ALLMET=[['views','views'],['reach','reach'],['like_count','likes'],['comments_count','comments'],['saved','saves'],['shares','shares'],['follows','follows'],['profile_visits','profileViews']];

let stsub='over',psort='views',audk='follower';
try{stsub=localStorage.getItem(KEY+'.stsub')||'over'}catch(e){}
const STSUBS=[['over','stOver','profile'],['posts','stPosts','posts'],['aud','stAud','audience'],['stories','stStories','stories']];
if(!STSUBS.some(x=>x[0]===stsub))stsub='over';

function refBtn(part,label){const busy=IG.busy===part||IG.busy==='all',l=IG.left(part);
 return`<button class="btn alt xs" data-act="igRef" data-v="${part}" ${busy?'disabled':''} aria-label="${esc(T('refresh'))}">${busy?'…':'↻'+(l?' '+Math.ceil(l/6e4)+T('min'):'')}${label?' '+esc(label):''}</button>`}
const partHead=(d,part)=>`<div class="row" style="margin:12px 0 4px;gap:8px"><span class="help sp" style="margin:0">${esc(T('updated'))}: ${esc(when(IG.at(d,part)))}</span>${refBtn(part)}</div>`;

function vStats(){const d=IG.get(),code=AI.tok();
 const head=`<div class="row wrap" style="margin-top:14px"><button class="btn sm" data-act="igRefAll" ${IG.busy?'disabled':''}>${IG.busy?esc(T('aiThinking')):'↻ '+esc(T('refreshAll'))}</button>${d&&d.me?`<button class="btn gold sm" data-act="igKit">${esc(T('mediaKit'))}</button>`:''}</div>${IG.msg?`<div class="note">${esc(IG.msg)}</div>`:''}`;
 const setup=`<div class="card${d&&d.me?'':' tile t-lilac'}"><span class="lbl">${esc(d&&d.me?T('devCode'):T('stSetup'))}</span>${d&&d.me?'':`<div class="help">${esc(T('stSetupHelp'))}</div>`}<div class="code" dir="ltr">${esc(code)}</div><button class="btn alt sm" data-act="igCode">${esc(T('copyCode'))}</button></div>`;
 if(!d||!d.me)return head+setup;
 const chips=`<div class="opts" style="margin-top:14px">${STSUBS.map(x=>`<button class="chip sm${stsub===x[0]?' on':''}" data-act="stsub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('')}</div>`;
 return head+chips+({over:stOver,posts:stPosts,aud:stAud,stories:stStories})[stsub](d)+(stsub==='over'?setup:'')}

function stOver(d){const c=igCalc(d),a=d.acct||{},g7=growth(7),g30=growth(30),sg=n=>n==null?'':`<span class="gr ${n<0?'dn':''}">${n>=0?'+':''}${nf(n)}</span>`;
 const top=(d.media||[]).slice().sort((x,y)=>(score(y)||0)-(score(x)||0)).slice(0,3),bt=bestTimes(d);
 return partHead(d,'profile')+`<div class="card tile t-butter"><span class="lbl" dir="ltr" style="text-align:start">@${esc(d.me.username||'')}</span><div class="bignum">${nf(c.f)}</div><div class="help" style="margin:0">${esc(T('followers'))} ${g7!=null?'· '+sg(g7)+' '+esc(T('vsWeek')):''} ${g30!=null?'· '+sg(g30)+' '+esc(T('vsMonth')):''}</div>
  <div class="kpis k3"><div><b>${nf(d.me.media_count)}</b><span>${esc(T('posts'))}</span></div><div><b>${nf(d.me.follows_count)}</b><span>${esc(T('following'))}</span></div><div><b>${pct(c.eng)}</b><span>${esc(T('engRate'))}</span></div></div></div>
 ${Object.keys(a).some(k=>k!=='error'&&a[k]!=null)?`<div class="card"><span class="lbl">${esc(T('last30'))}</span><div class="kpis">${[['reach','reach'],['views','views'],['accounts_engaged','engaged'],['total_interactions','interactions'],['profile_views','profileViews']].filter(x=>a[x[0]]!=null).map(x=>`<div><b>${nf(a[x[0]])}</b><span>${esc(T(x[1]))}</span></div>`).join('')}</div></div>`:''}
 <div class="card tile t-mint"><span class="lbl">${esc(T('avgPosts'))}</span><div class="kpis">${[[c.av,'avgViews',nf],[c.ar,'avgReach',nf],[c.eng,'engRate',pct],[c.save,'saveRate',pct]].filter(x=>x[0]!=null).map(x=>`<div><b>${x[2](x[0])}</b><span>${esc(T(x[1]))}</span></div>`).join('')}</div></div>
 <div class="card tile t-lilac"><span class="lbl">${esc(T('bestTime'))}</span>${bt.length?bt.map(s=>`<div class="brow"><span class="sp"><b>${esc(s.wd<0?T('anyDay'):dayName(s.wd))}</b> · ${esc(hh(s.from))}–${esc(hh(s.to))}</span><span class="help" style="margin:0">${nf(s.avg)} ${esc(S.lang==='ar'?T('views'):T('views').toLowerCase())} · ${s.n} ${esc(T('postsN'))}</span></div>`).join('')+`<div class="help" style="margin:6px 0 0">${esc(T('bestNote'))}</div>`:`<div class="help" style="margin:0">${esc(T('bestNone'))}</div>`}</div>
 <button class="btn gold wide" data-act="igAI">${esc(T('whatWorks'))}</button>
 ${top.length?`<span class="lbl" style="margin-top:18px">${esc(T('topPosts'))}</span><div class="card">${top.map(m=>postRow(m)).join('')}</div>`:''}`}

const postRow=(m,full)=>`<div class="tpost box"><a href="${esc(m.permalink||'#')}" target="_blank" rel="noopener" aria-label="${esc(T('open'))}">${thumb(m)}</a><div class="sp"><div class="cap${full?' full':''}" dir="auto">${esc(m.caption||'–')}</div><div class="help" style="margin:2px 0 0">${String(m.timestamp||'').slice(0,10)} · ${metLine(m,ALLMET)}</div>
 ${full&&m.caption?`<div class="pa">${starBtn(m.caption)}<button class="btn alt xs" data-act="capLineCopy" data-v="${esc(m.caption)}">${esc(T('copy'))}</button><a class="btn alt xs" href="${esc(m.permalink||'#')}" target="_blank" rel="noopener">${esc(T('open'))} ↗</a></div>`:''}</div></div>`;
function stPosts(d){const k={views:m=>score(m)||0,saves:m=>(m.ins&&m.ins.saved)||0,shares:m=>(m.ins&&m.ins.shares)||0,new:m=>m.timestamp||''}[psort];
 const list=(d.media||[]).slice().sort((a,b)=>psort==='new'?String(k(b)).localeCompare(String(k(a))):k(b)-k(a));
 return partHead(d,'posts')+`<div class="opts">${[['views','sortViews'],['saves','sortSaves'],['shares','sortShares'],['new','sortNew']].map(x=>`<button class="chip sm${psort===x[0]?' on':''}" data-act="psort" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('')}</div>
 <div class="card">${list.map(m=>postRow(m,true)).join('')||`<div class="help">–</div>`}</div>`}

function riyadhPct(rows){if(!rows||!rows.length)return null;const tot=rows.reduce((a,b)=>a+b.v,0);if(!tot)return null;return rows.filter(r=>/riyadh|الرياض/i.test(r.k)).reduce((a,b)=>a+b.v,0)/tot*100}
function stAud(d){const A2=(d.aud||{})[audk]||(audk==='follower'?d.demo:null)||{},rp=riyadhPct(A2.city),has=['city','country','age','gender'].some(k=>A2[k]&&A2[k].length);
 return partHead(d,'audience')+`<div class="opts">${[['follower','audFollow'],['engaged','audEng'],['reached','audReach']].map(x=>`<button class="chip sm${audk===x[0]?' on':''}" data-act="audk" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('')}</div>
 ${rp!=null?`<div class="card tile t-butter"><span class="lbl">${esc(T(audk==='follower'?'audFollow':audk==='engaged'?'audEng':'audReach'))}</span><div class="bignum">${pct(rp)}</div><div class="help" style="margin:0">${esc(T('inRiyadh'))} · ${esc(T('ofCities'))}</div></div>`:''}
 <div class="card">${has?bars(A2.city,'cities',k=>String(k).split(',')[0])+bars(A2.country,'countries',cName)+bars(A2.age,'ages')+bars(A2.gender,'genders',gName):`<div class="help" style="margin:0">${esc(A2.err?IG.err(A2.err):T('noDemo'))}</div>`}</div>
 <div class="help">${esc(T('audNote'))}</div>`}

function storyRow(s,live){const m=(live?s.ins:s.m)||{},nav=s.nav||{},t=live?s.timestamp:s.t;
 const bits=[m.reach!=null?nf(m.reach)+' '+esc(T('reach')):'',m.views!=null?nf(m.views)+' '+esc(T('views')):'',m.replies!=null?nf(m.replies)+' '+esc(T('replies')):'',m.shares!=null?nf(m.shares)+' '+esc(T('shares')):'',nav.tap_exit!=null?nf(nav.tap_exit)+' '+esc(T('exits')):'',nav.tap_forward!=null?nf(nav.tap_forward)+' '+esc(T('fwd')):''].filter(Boolean).join(' · ');
 return`<a class="tpost" href="${esc((live?s.permalink:s.perm)||'#')}" target="_blank" rel="noopener">${live?thumb(s):'<span class="ph"></span>'}<div class="sp"><div class="cap">${esc(when(t?Date.parse(t):0))} · ${esc(String((live?s.media_type:s.type)||'').toLowerCase())}</div><div class="help" style="margin:2px 0 0">${bits||'–'}</div></div></a>`}
function stStories(d){const live=d.stories||[],cut=Date.now()-30*864e5,last=S.igStories.filter(s=>Date.parse(s.t)>cut&&s.m&&s.m.reach!=null),avg=last.length?last.reduce((a,b)=>a+b.m.reach,0)/last.length:null;
 return partHead(d,'stories')+`${avg!=null?`<div class="card tile t-mint"><span class="lbl">${esc(T('storiesAvg'))}</span><div class="bignum">${nf(avg)}</div><div class="help" style="margin:0">${last.length} ${esc(T('stStories'))}</div></div>`:''}
 <span class="lbl" style="margin-top:14px">${esc(T('storiesLive'))}</span><div class="card">${live.length?live.map(s=>storyRow(s,true)).join(''):`<div class="help" style="margin:0">${esc(T('noLive'))}</div>`}</div>
 <span class="lbl" style="margin-top:14px">${esc(T('storiesHist'))} · ${S.igStories.length}</span><div class="card">${S.igStories.length?S.igStories.slice(0,60).map(s=>storyRow(s,false)).join(''):`<div class="help" style="margin:0">${esc(T('storiesNone'))}</div>`}</div>`}

function kitText(){const d=IG.get();if(!d||!d.me)return'';const c=igCalc(d),a=d.acct||{},dm=(d.aud&&d.aud.follower)||d.demo||{},ar=S.lang==='ar',top=(rows,f)=>(rows||[]).slice(0,3).map(r=>{const t=(rows.reduce((x,y)=>x+y.v,0))||1;return(f?f(r.k):r.k)+' '+Math.round(r.v/t*100)+'%'}).join(', ');
 const L1=[ar?`فيصل · @${d.me.username} · سيتي بوي`:`Faisal · @${d.me.username} · City Boi`,ar?'صانع محتوى أزياء رجالي، الرياض':'Men’s fashion creator, Riyadh','',
  `${ar?'المتابعين':'Followers'}: ${nf(c.f)}`,c.av!=null?`${ar?'متوسط مشاهدات البوست':'Avg views per post'}: ${nf(c.av)}`:'',c.ar!=null?`${ar?'متوسط الوصول':'Avg reach'}: ${nf(c.ar)}`:'',c.eng!=null?`${ar?'نسبة التفاعل':'Engagement rate'}: ${pct(c.eng)}`:'',
  a.reach!=null?`${ar?'الوصول آخر ٣٠ يوم':'Reach, last 30 days'}: ${nf(a.reach)}`:'',dm.country&&dm.country.length?`${ar?'أكثر الدول':'Top countries'}: ${top(dm.country,cName)}`:'',dm.city&&dm.city.length?`${ar?'أكثر المدن':'Top cities'}: ${top(dm.city)}`:'',
  dm.age&&dm.age.length?`${ar?'الأعمار':'Ages'}: ${top(dm.age)}`:'',dm.gender&&dm.gender.length?`${ar?'الجنس':'Gender'}: ${top(dm.gender,gName)}`:'','',(ar?'الأرقام من انستقرام، بتاريخ ':'Numbers from Instagram, as of ')+fmtDay(ds(new Date(IG.at(d)||Date.now())))];
 return L1.filter((x,i)=>x!==''||i===2||i===L1.length-2).join('\n').replace(/\n{3,}/g,'\n\n')}

/* hook into the Agencies tab, the pitch message and Home */
ASUBS.push(['stats','aStats']);
const _vAg=vAg;vAg=function(){if(asub!=='stats')return _vAg();const chips=ASUBS.map(x=>`<button class="chip${asub===x[0]?' on':''}" data-act="asub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('agencies'))}</div><h2>${esc(T('aStats'))}</h2></section><div class="chips sticky">${chips}</div>`+vStats()};
VIEWS.agencies=vAg;
const _pitchMsg=pitchMsg;pitchMsg=function(p){const t=_pitchMsg(p),d=IG.get();if(!d||!d.me)return t;const c=igCalc(d);
 const line=S.lang==='ar'?`أرقامي: ${nf(c.f)} متابع${c.av!=null?'، متوسط '+nf(c.av)+' مشاهدة':''}${c.eng!=null?'، تفاعل '+pct(c.eng):''}. أقدر أرسل الميديا كت كامل.`:`My numbers: ${nf(c.f)} followers${c.av!=null?', '+nf(c.av)+' avg views':''}${c.eng!=null?', '+pct(c.eng)+' engagement':''}. Happy to send my full media kit.`;
 return t.replace('Happy to send my media kit and last-30-day stats.',line).replace('أقدر أرسل الميديا كت وأرقام آخر ٣٠ يوم.',line)};

Object.assign(A,{
 igRefAll(){IG.refresh()},
 igRef(v){IG.refresh(v)},
 igRefresh(){IG.refresh()},
 stsub(v){stsub=v;try{localStorage.setItem(KEY+'.stsub',v)}catch(e){}render(1)},
 psort(v){psort=v;render(1)},
 audk(v){audk=v;render(1)},
 igCode(){copyText(AI.tok())},
 igKit(){copyText(kitText());SAFE.toast(T('kitCopied'),'success')},
 async igAI(){const d=IG.get();if(!d||!d.media)return;const run=aiOpen(T('whatWorks').replace('✦ ',''));
  const rows=(d.media||[]).map(m=>{const r=ryParts(m.timestamp||Date.now());return`- ${String(m.timestamp||'').slice(0,10)} ${dayName(r.wd)} ${r.h}:00 ${m.media_product_type||m.media_type}: "${m.caption}" views ${m.ins.views??'?'} reach ${m.ins.reach??'?'} saves ${m.ins.saved??'?'} shares ${m.ins.shares??'?'} follows ${m.ins.follows??'?'} likes ${m.like_count??'?'} comments ${m.comments_count??'?'}`}).join('\n');
  const user=who()+`\n\nHere are my last ${d.media.length} posts with their numbers (followers: ${d.me.followers_count}, Riyadh time):\n${rows}\n\nWhat's working and what isn't? Give 3 bullets on patterns you can see in the numbers, then "Do more of:" with 3 bullets and "Next 3 posts:" with 3 concrete City Boi ideas. Only claim what the numbers show.`;
  try{const j=await AI.call('You are a data-minded content strategist. Be specific and honest; small samples are noisy, so say so when it matters.',user,{max:1000,task:'sum'});aiFill(run,`<div class="aitext" dir="auto">${fmt(j.text)}</div><button class="btn wide" data-act="aiCopy">${esc(T('copy'))}</button>${foot(j)}`);AI.last=j.text}
  catch(e){const c=igCalc(d),top=(d.media||[]).slice().sort((x,y)=>(score(y)||0)-(score(x)||0))[0];
   aiFill(run,fbNote(e)+`<ul class="ai-ul"><li>${esc(T('avgViews'))}: ${nf(c.av)} · ${esc(T('engRate'))}: ${pct(c.eng)}</li>${top?`<li>${esc(T('topPosts'))}: “${esc(top.caption)}”</li>`:''}<li>${esc(S.lang==='ar'?'شوف وش يجمع أفضل ٣ بوستات: الهوك، المكان، اللبس، الصوت. سوّ منها أكثر.':'Look at what your top 3 posts share: hook, place, outfit, sound. Do more of that.')}</li></ul>`)}}
});
/* Load quietly when the app opens (the Worker answers from what it saved overnight; no new Meta calls). */
setTimeout(()=>{const t=+(AI.ls('igtry')||0);if(IG.url()&&navigator.onLine!==false&&Date.now()-t>3*36e5){AI.ls('igtry',String(Date.now()));IG.load('',false)}},2500);
