/* City Boi: Watchlist (other creators and hashtags, read-only through your Worker) and Daily post ideas.
   Lists you keep (S.watch, S.tags, S.reports, S.ideaStars) are backed up and merged like every list.
   The numbers themselves are cached on this phone and refreshed by the Worker every night. Nothing posts, replies or DMs. */

Object.assign(WORDS.en,{
 aWatch:'Watchlist',wCreators:'Creators',wTags:'Hashtags',wReport:'Weekly trend report',
 wAddPh:'@username (business or creator account)',wTagPh:'#hashtag',add:'Add',wNone:'Add creators you want to learn from. Only business and creator accounts can be looked up.',
 wTagNone:'Add hashtags to see their top and newest posts.',wTagsLeft:'new hashtags left this week',wTagNote:'Instagram allows 30 different hashtags per 7 days.',
 wPerWeek:'posts / week',wEng:'engagement',wAvgLikes:'avg likes',wRemove:'Remove',wSure:'Remove from watchlist?',wSureD:'You can add it again any time.',
 wTop:'Top posts',wRecent:'Newest posts',wNotFound:'Not found. Only business and creator accounts can be looked up.',wHidden:'likes hidden',
 wMakeReport:'✦ Make new report',wNoReport:'Your first report is made automatically once you add a few creators or hashtags. Or tap the button.',wOlder:'Earlier reports',
 wNeedList:'Add at least one creator or hashtag first.',
 dIdeas:'Daily post ideas',dNew:'↻ New ideas',dStarred:'★ Saved ideas',dNoStars:'Tap ☆ on an idea to save it here.',dHook:'Hook',dCap:'Caption',dWhy:'Why',
 dSaved:'Saved ★',dUnsaved:'Removed',dToIdeas:'Added to Content → Ideas',dSee:'See all',dFallback:'Ready-made ideas for today.',dSure:'Remove this saved idea?'
});
Object.assign(WORDS.ar,{
 aWatch:'قائمة المتابعة',wCreators:'صناع محتوى',wTags:'هاشتاقات',wReport:'تقرير الترند الأسبوعي',
 wAddPh:'@اسم المستخدم (حساب تجاري أو صانع محتوى)',wTagPh:'#هاشتاق',add:'أضف',wNone:'أضف صناع محتوى تبي تتعلم منهم. بس الحسابات التجارية وحسابات صناع المحتوى ينبحث عنها.',
 wTagNone:'أضف هاشتاقات عشان تشوف أفضل وأحدث بوستاتها.',wTagsLeft:'هاشتاق جديد باقي هالأسبوع',wTagNote:'انستقرام يسمح بـ ٣٠ هاشتاق مختلف كل ٧ أيام.',
 wPerWeek:'بوست / أسبوع',wEng:'تفاعل',wAvgLikes:'متوسط اللايك',wRemove:'احذف',wSure:'تحذفه من القائمة؟',wSureD:'تقدر تضيفه مرة ثانية أي وقت.',
 wTop:'أفضل البوستات',wRecent:'أحدث البوستات',wNotFound:'ما لقيناه. بس الحسابات التجارية وحسابات صناع المحتوى ينبحث عنها.',wHidden:'اللايكات مخفية',
 wMakeReport:'✦ سوّ تقرير جديد',wNoReport:'أول تقرير يتسوى تلقائياً لما تضيف كم صانع محتوى أو هاشتاق. أو اضغط الزر.',wOlder:'تقارير قبل',
 wNeedList:'أضف صانع محتوى أو هاشتاق أول.',
 dIdeas:'أفكار بوستات اليوم',dNew:'↻ أفكار جديدة',dStarred:'★ أفكار محفوظة',dNoStars:'اضغط ☆ على أي فكرة عشان تنحفظ هنا.',dHook:'الهوك',dCap:'الكابشن',dWhy:'ليش',
 dSaved:'انحفظت ★',dUnsaved:'انشالت',dToIdeas:'انضافت للمحتوى ← الأفكار',dSee:'شوف الكل',dFallback:'أفكار جاهزة لليوم.',dSure:'تشيل هالفكرة المحفوظة؟'
});
['watch','tags','reports','ideaStars'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});

/* ---------- cache and Worker calls ---------- */
const WL={
 get(){try{return JSON.parse(localStorage.getItem(KEY+'.radar')||'null')||{u:{},t:{},left:null}}catch(e){return{u:{},t:{},left:null}}},
 put(o){try{localStorage.setItem(KEY+'.radar',JSON.stringify(o))}catch(e){}},
 busy:{},msg:'',open:{},
 async call(path,opt){const u=IG.url();if(!u)throw new Error('nourl');if(navigator.onLine===false)throw new Error('offline');
  const r=await fetch(u+path,Object.assign({credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'},opt||{}));const j=await r.json().catch(()=>({}));
  if(r.status===503)throw new Error(T('stNoToken'));if(r.status===403)throw new Error(T('stCode'));if(r.status===429)throw new Error(T('wTagNote'));if(!r.ok)throw new Error(String(j.error||r.status));return j},
 async load(kind,name,fresh){const k=kind+':'+name;if(WL.busy[k])return;WL.busy[k]=1;WL.paint();
  try{const j=await WL.call('/'+kind+'/'+encodeURIComponent(name)+(fresh?'?fresh=1':''));const c=WL.get();(kind==='user'?c.u:c.t)[name]={at:j.at||Date.now(),data:j.data||{},err:j.err||''};
   if(kind==='tag'&&j.data&&typeof j.data.left==='number')c.left=j.data.left;WL.put(c)}
  catch(e){const c=WL.get(),box=kind==='user'?c.u:c.t,old=box[name]||{};box[name]=Object.assign(old,{err:/nourl/.test(e.message)?T('aiNoUrl'):/offline/.test(e.message)?T('stOffline'):String(e.message)});WL.put(c)}
  finally{delete WL.busy[k];WL.paint()}},
 async left(){try{const j=await WL.call('/tags');const c=WL.get();c.left=j.left;WL.put(c);WL.paint()}catch(e){}},
 push(){if(!IG.url()||navigator.onLine===false)return;WL.call('/watch',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify({users:S.watch.map(w=>w.u),tags:S.tags.map(t=>t.t)})}).catch(()=>{})},
 paint(){if((tab==='agencies'&&asub==='watch')||(tab==='cityboi'&&bsub==='today')||tab==='home')render(1)}
};
const cleanU=v=>String(v||'').trim().toLowerCase().replace(/^https?:\/\/(www\.)?instagram\.com\//,'').replace(/[/?#].*$/,'').replace(/^@/,'');
const cleanT=v=>String(v||'').trim().toLowerCase().replace(/^#/,'').replace(/\s+/g,'');

function uStats(d){const m=(d&&d.media)||[],f=d&&d.followers_count||0,ts=m.map(x=>Date.parse(x.timestamp)).filter(Boolean).sort((a,b)=>b-a);
 const span=ts.length>1?(ts[0]-ts[ts.length-1])/(7*864e5):0,pw=span>0?(ts.length-1)/span:null;
 const lk=m.filter(x=>x.like_count!=null),avgL=lk.length?lk.reduce((a,b)=>a+b.like_count+(b.comments_count||0),0)/lk.length:null;
 return{f,pw,avgL,eng:f&&avgL!=null?avgL/f*100:null,hidden:m.length&&!lk.length}}
const pic=m=>{const u=m.thumbnail_url||(m.media_type!=='VIDEO'?m.media_url:'');return u?`<img src="${esc(u)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'<span class="ph"></span>'};
const miniPost=m=>`<a class="tpost" href="${esc(m.permalink||'#')}" target="_blank" rel="noopener">${pic(m)}<div class="sp"><div class="cap" dir="auto">${esc(m.caption||'–')}</div><div class="help" style="margin:2px 0 0">${String(m.timestamp||'').slice(0,10)}${m.like_count!=null?' · '+nf(m.like_count)+' '+esc(T('likes')):''}${m.comments_count!=null?' · '+nf(m.comments_count)+' '+esc(T('comments')):''}</div></div></a>`;

let wsub='creators';try{wsub=localStorage.getItem(KEY+'.wsub')||'creators'}catch(e){}
function vWatch(){const c=WL.get(),seg=`<div class="seg" style="margin-top:14px">${[['creators','wCreators'],['tags','wTags'],['report','wReport']].map(o=>`<button class="${wsub===o[0]?'on':''}" data-act="wsub" data-v="${o[0]}">${esc(T(o[1]))}</button>`).join('')}</div>`;
 return seg+({creators:vWCreators,tags:vWTags,report:vWReport}[wsub]||vWCreators)(c)}

function vWCreators(c){return `<form class="catch" data-form="watchAdd" style="margin-top:12px"><input class="in" id="watchIn" dir="ltr" placeholder="${esc(T('wAddPh'))}" autocomplete="off" autocapitalize="none" enterkeyhint="done"><button class="btn" type="submit">${esc(T('add'))}</button></form>
 ${S.watch.length?S.watch.map(w=>{const r=c.u[w.u]||{},d=r.data||{},s=uStats(d),busy=WL.busy['user:'+w.u],open=WL.open['u:'+w.u];
  return `<div class="card lazy"><div class="row"><div class="sp"><div class="tt" dir="ltr" style="text-align:start">@${esc(w.u)}</div><div class="help" style="margin:2px 0 0" dir="auto">${esc(d.name||'')}</div></div>
   <button class="btn alt xs" data-act="wRef" data-v="${esc(w.u)}" ${busy?'disabled':''} aria-label="${esc(T('refresh'))}">${busy?'…':'↻'}</button><button class="btn alt xs" data-act="wDel" data-v="${w.id}" aria-label="${esc(T('wRemove'))}">✕</button></div>
   ${d.username?`<div class="kpis"><div><b>${nf(s.f)}</b><span>${esc(T('followers'))}</span></div><div><b>${s.pw!=null?Math.round(s.pw*10)/10:'–'}</b><span>${esc(T('wPerWeek'))}</span></div><div><b>${s.hidden?'–':pct(s.eng)}</b><span>${esc(s.hidden?T('wHidden'):T('wEng'))}</span></div><div><b>${s.hidden?'–':nf(s.avgL)}</b><span>${esc(T('wAvgLikes'))}</span></div></div>
    ${(d.media||[]).slice(0,open?12:3).map(miniPost).join('')}${(d.media||[]).length>3?`<button class="link" data-act="wOpen" data-v="u:${esc(w.u)}">${open?'−':'+'} ${esc(T('wRecent'))}</button>`:''}`:''}
   ${r.err?`<div class="help" style="margin:8px 0 0">${esc(/not.*exist|cannot be found|no user/i.test(r.err)?T('wNotFound'):T('stErr')+' '+r.err)}</div>`:''}
   <div class="help" style="margin:6px 0 0">${esc(T('updated'))}: ${esc(when(r.at))}</div></div>`}).join(''):`<div class="note">${esc(T('wNone'))}</div>`}`}

function vWTags(c){return `<form class="catch" data-form="tagAdd" style="margin-top:12px"><input class="in" id="tagIn" dir="ltr" placeholder="${esc(T('wTagPh'))}" autocomplete="off" autocapitalize="none" enterkeyhint="done"><button class="btn" type="submit">${esc(T('add'))}</button></form>
 <div class="help">${c.left!=null?`<b>${c.left}</b> ${esc(T('wTagsLeft'))} · `:''}${esc(T('wTagNote'))}</div>
 ${S.tags.length?S.tags.map(t=>{const r=c.t[t.t]||{},d=r.data||{},busy=WL.busy['tag:'+t.t],open=WL.open['t:'+t.t];
  return `<div class="card lazy"><div class="row"><div class="tt sp" dir="ltr" style="text-align:start">#${esc(t.t)}</div><button class="btn alt xs" data-act="tRef" data-v="${esc(t.t)}" ${busy?'disabled':''} aria-label="${esc(T('refresh'))}">${busy?'…':'↻'}</button><button class="btn alt xs" data-act="tDel" data-v="${t.id}" aria-label="${esc(T('wRemove'))}">✕</button></div>
   ${(d.top||[]).length?`<span class="lbl" style="margin-top:10px">${esc(T('wTop'))}</span>${d.top.slice(0,open?12:3).map(miniPost).join('')}`:''}
   ${open&&(d.recent||[]).length?`<span class="lbl" style="margin-top:10px">${esc(T('wRecent'))}</span>${d.recent.map(miniPost).join('')}`:''}
   ${(d.top||[]).length?`<button class="link" data-act="wOpen" data-v="t:${esc(t.t)}">${open?'−':'+'} ${esc(T('wRecent'))}</button>`:''}
   ${r.err?`<div class="help" style="margin:8px 0 0">${esc(T('stErr')+' '+r.err)}</div>`:''}<div class="help" style="margin:6px 0 0">${esc(T('updated'))}: ${esc(when(r.at))}</div></div>`}).join(''):`<div class="note">${esc(T('wTagNone'))}</div>`}`}

function vWReport(){const [last,...old]=S.reports;
 return `<button class="btn gold wide" data-act="wReport" style="margin-top:14px" ${REP.busy?'disabled':''}>${REP.busy?esc(T('aiThinking')):esc(T('wMakeReport'))}</button>${REP.note?`<div class="note">${esc(REP.note)}</div>`:''}
 ${last?`<div class="card tile t-butter"><span class="lbl">${esc(fmtDay(ds(new Date(last.ts))))}</span><div class="aitext" dir="auto">${fmt(last.text)}</div>${srcs(last.sources)}<button class="btn alt sm" data-act="capLineCopy" data-v="${esc(last.text)}">${esc(T('copy'))}</button></div>`:`<div class="note">${esc(T('wNoReport'))}</div>`}
 ${old.length?`<span class="lbl" style="margin-top:16px">${esc(T('wOlder'))}</span>${old.map(r=>`<details class="card"><summary>${esc(fmtDay(ds(new Date(r.ts))))}</summary><div class="aitext" dir="auto">${fmt(r.text)}</div></details>`).join('')}`:''}`}

/* ---------- context for the AI: your numbers, the watchlist, the hashtags ---------- */
function radarCtx(){const c=WL.get(),d=IG.get(),out=[];
 if(d&&d.me){const k=igCalc(d);out.push(`My account: ${nf(k.f)} followers, avg views ${nf(k.av)}, engagement ${pct(k.eng)}.`);
  const top=(d.media||[]).slice().sort((x,y)=>(score(y)||0)-(score(x)||0)).slice(0,5);if(top.length)out.push('My best recent posts: '+top.map(m=>`"${String(m.caption||'').slice(0,90)}" (${nf(score(m))} views, ${m.ins&&m.ins.saved!=null?m.ins.saved+' saves':''})`).join('; '))}
 for(const w of S.watch.slice(0,12)){const r=c.u[w.u];if(!r||!r.data||!r.data.username)continue;const s=uStats(r.data),best=(r.data.media||[]).slice().sort((a,b)=>(b.like_count||0)-(a.like_count||0)).slice(0,3);
  out.push(`@${w.u}: ${nf(s.f)} followers, ${s.pw!=null?Math.round(s.pw*10)/10:'?'} posts/week, engagement ${pct(s.eng)}. Best recent: `+best.map(m=>`[${m.media_type}] "${String(m.caption||'').slice(0,90)}" ${m.like_count??'?'} likes`).join(' | '))}
 for(const t of S.tags.slice(0,10)){const r=c.t[t.t];if(!r||!r.data||!(r.data.top||[]).length)continue;out.push(`#${t.t} top posts: `+r.data.top.slice(0,4).map(m=>`[${m.media_type}] "${String(m.caption||'').slice(0,70)}"`).join(' | '))}
 return out.join('\n')}

/* ---------- weekly trend report: made by itself once a week, or on tap ---------- */
const REP={busy:false,note:''};
async function makeReport(quiet){if(REP.busy)return;if(!S.watch.length&&!S.tags.length){if(!quiet)SAFE.toast(T('wNeedList'),'info');return}
 REP.busy=true;REP.note='';if(!quiet)WL.paint();
 const user=who()+`\n\nHere is what the creators and hashtags I follow posted lately (from Instagram, read-only):\n${radarCtx()}\n\nWrite my weekly trend report for Saudi men’s fashion content. Use search too for what is trending this week in Saudi Arabia and the GCC. Sections:\n"What’s working for others:" 4 bullets, each naming the account or hashtag it comes from.\n"Trends this week:" 4 bullets (formats, sounds, styles).\n"Try this week:" 3 concrete City Boi post ideas.\nOnly claim what the data or search results show.`;
 try{const j=await AI.call('You are a sharp fashion content strategist in Riyadh. Be specific, short, and honest about small samples.',user,{search:true,max:1200,en:true});
  S.reports.unshift({id:uid(),ts:now(),mod:now(),text:j.text,sources:(j.sources||[]).slice(0,6)});while(S.reports.length>8){const x=S.reports.pop();S.del[x.id]=Date.now()}save()}
 catch(e){REP.note=AI.why(e)}finally{REP.busy=false;try{localStorage.setItem(KEY+'.reptry',String(Date.now()))}catch(e){}WL.paint()}}

/* ---------- daily post ideas: 3 a day, one AI call, kept for the Riyadh day ---------- */
const IDEAFB=[
 {idea:'Fit check on a Riyadh rooftop at golden hour',format:'Reel, 3 cuts',hook:'Rate the fit, honestly',caption:'Golden hour does half the work.',why:'Fit checks with a question get comments.'},
 {idea:'One jacket, three ways: work, dinner, weekend',format:'Carousel, 4 slides',hook:'Same jacket. Three moods.',caption:'One piece. Three plans. Zero repeats.',why:'Styling tips get saved.'},
 {idea:'Getting ready for a night out in 15 seconds',format:'Reel, fast cuts',hook:'From hoodie to this',caption:'Clean up nice, keep it quiet.',why:'Transformations keep people watching.'},
 {idea:'Details close-up: watch, rings, shoes',format:'Carousel, 5 slides',hook:'It’s in the details',caption:'Details talk when you don’t.',why:'Close-ups feel premium and get saves.'},
 {idea:'Walk-by shot in a busy Riyadh street',format:'Reel, slow motion',hook:'Main character walk',caption:'City lights, City Boi.',why:'Simple, on-brand, easy to repeat.'},
 {idea:'What I’d wear to a Riyadh Season event',format:'Reel, 3 outfits',hook:'Riyadh Season, three fits',caption:'Season’s on. So am I.',why:'Ties to what people are searching now.'},
 {idea:'Thobe vs. street fit, same day',format:'Carousel, 2 slides',hook:'Which side are you?',caption:'Both are home.',why:'A choice question drives comments.'},
 {idea:'My 3 go-to pieces this month',format:'Carousel, 4 slides',hook:'On repeat',caption:'On repeat, no apologies.',why:'Lists are easy to save and share.'},
 {idea:'Mirror fit check with a quick turn',format:'Reel, one take',hook:'Wait for the turn',caption:'Turn up. Turn around.',why:'A promise at the start keeps people to the end.'}
];
const DI={busy:false,note:''};
const diGet=()=>{try{return JSON.parse(localStorage.getItem(KEY+'.ideasday')||'null')}catch(e){return null}};
const diPut=o=>{try{localStorage.setItem(KEY+'.ideasday',JSON.stringify(o))}catch(e){}};
const diFallback=()=>[0,1,2].map(i=>pickD(IDEAFB,i*3));
const ideaStarOf=x=>S.ideaStars.find(s=>s.idea===x.idea);
function diToday(){const o=diGet();return o&&o.d===ryToday()?o:null}
const aiReady=()=>AI.on()&&!!AI.url()&&navigator.onLine!==false;
async function diRun(force){if(DI.busy)return;const have=diToday();
 if(have&&!force&&!(have.fb&&aiReady()&&Date.now()-(have.at||0)>36e5))return; // ready-made ideas get one quiet retry an hour
 if(!aiReady()){if(!have)diPut({d:ryToday(),list:diFallback(),fb:1,at:Date.now()});if(force){DI.note=AI.why(new Error(!AI.on()?'off':!AI.url()?'nourl':'offline'))}WL.paint();return}
 DI.busy=true;DI.note='';WL.paint();
 const recent=(()=>{try{return JSON.parse(localStorage.getItem(KEY+'.ideahist')||'[]')}catch(e){return[]}})();
 const stars=S.ideaStars.slice(0,8).map(s=>s.idea),caps=S.stars.slice(0,8).map(s=>s.text);
 const day=new Date(Date.now()+3*36e5).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});
 const user=who()+`\n\nToday is ${day} in Riyadh.\n${radarCtx()||'(No stats loaded yet.)'}\n`+(stars.length?`Ideas I saved before (my taste): ${stars.map(s=>'"'+s+'"').join(', ')}\n`:'')+(caps.length?`Captions I starred: ${caps.map(s=>'"'+s+'"').join(', ')}\n`:'')+(recent.length?`Don’t repeat these recent ideas: ${recent.slice(0,15).map(s=>'"'+s+'"').join(', ')}\n`:'')+
  `\nGive me 3 post ideas for today, each doable today in Riyadh with my phone. Lean on what the numbers show works. Reply as JSON only: {"ideas":[{"idea":"one line","format":"Reel/Carousel/Story + length or slides","hook":"first words on screen, max 6 words","caption":"short City Boi caption, English, max 12 words, no hashtags","why":"one short line tied to the data"}]}`;
 try{const j=await AI.call('You plan Instagram posts for a Riyadh men’s fashion creator’s alter ego, City Boi. English only. Practical, specific, never generic.',user,{json:true,max:900,en:true});
  const o=AI.json(j.text),list=(o&&Array.isArray(o.ideas)?o.ideas:[]).map(x=>({idea:String(x.idea||'').trim(),format:String(x.format||'').trim(),hook:String(x.hook||'').trim(),caption:String(x.caption||'').replace(/^["“]|["”]$/g,'').trim(),why:String(x.why||'').trim()})).filter(x=>x.idea).slice(0,3);
  if(!list.length)throw new Error('down');diPut({d:ryToday(),list});
  try{localStorage.setItem(KEY+'.ideahist',JSON.stringify(list.map(x=>x.idea).concat(recent).slice(0,30)))}catch(e){}}
 catch(e){if(force)DI.note=AI.why(e);if(!have||have.fb)diPut({d:ryToday(),list:have?have.list:diFallback(),fb:1,at:Date.now()})}
 finally{DI.busy=false;WL.paint()}}

function ideaCard(x,i,saved){const on=saved||!!ideaStarOf(x),v=saved?x.id:String(i);
 return `<div class="card${saved?'':' tile t-'+['butter','pink','mint'][i%3]}"><div class="row" style="align-items:flex-start"><div class="sp"><div class="big2" dir="ltr" style="text-align:start">${esc(x.idea)}</div>${x.format?`<div class="help" style="margin:4px 0 0" dir="ltr">${esc(x.format)}</div>`:''}</div>
  <button class="btn alt xs star${on?' on':''}" data-act="${saved?'diUnstar':'diStar'}" data-v="${esc(v)}" aria-label="${esc(T(on?'cwUnstar':'cwStar'))}" aria-pressed="${on}">${on?'★':'☆'}</button><button class="btn alt xs" data-act="diAdd" data-v="${esc(v)}"${saved?' data-s="1"':''} aria-label="${esc(T('dToIdeas'))}">＋</button></div>
  ${x.hook?`<div class="brow"><span class="lbl" style="margin:0">${esc(T('dHook'))}</span><span class="sp" dir="ltr">${esc(x.hook)}</span></div>`:''}
  ${x.caption?`<div class="brow"><span class="lbl" style="margin:0">${esc(T('dCap'))}</span><span class="sp capline" dir="ltr">${esc(x.caption)}</span>${starBtn(x.caption)}<button class="btn alt xs" data-act="capLineCopy" data-v="${esc(x.caption)}">${esc(T('copy'))}</button></div>`:''}
  ${x.why?`<div class="help" style="margin:8px 0 0" dir="ltr">${esc(T('dWhy'))}: ${esc(x.why)}</div>`:''}</div>`}

function vIdeasToday(){const o=diToday(),list=o?o.list:[];
 return `<div class="row" style="margin-top:14px"><span class="lbl sp" style="margin:0">${esc(T('dIdeas'))}</span><button class="btn alt xs" data-act="diNew" ${DI.busy?'disabled':''}>${DI.busy?'…':esc(T('dNew'))}</button></div>
 ${DI.note?`<div class="note">${esc(DI.note)}</div>`:o&&o.fb?`<div class="help">${esc(T('dFallback'))}</div>`:''}
 ${DI.busy&&!list.length?`<div class="card"><div class="aiload"><span class="spark">✦</span> ${esc(T('aiThinking'))}<i></i><i></i><i></i></div></div>`:list.map((x,i)=>ideaCard(x,i)).join('')}
 <span class="lbl" style="margin-top:16px">${esc(T('dStarred'))} · ${S.ideaStars.length}</span>${S.ideaStars.length?S.ideaStars.map(x=>ideaCard(x,0,true)).join(''):`<div class="card"><div class="help" style="margin:0">${esc(T('dNoStars'))}</div></div>`}`}

/* ---------- hooks: City Boi → Today, Home, Agencies → Watchlist ---------- */
const _vBToday=vBToday;vBToday=function(){setTimeout(()=>diRun(false),50);return vIdeasToday()+_vBToday()};
const _homeExtra2=homeExtra;homeExtra=function(){const o=diToday(),x=o&&o.list[0];if(!o)setTimeout(()=>diRun(false),50);
 return (x?`<div class="card tile t-butter"><div class="row"><span class="lbl sp" style="margin:0">${esc(T('dIdeas'))}</span><button class="link" data-act="goIdeas">${esc(T('dSee'))} →</button></div><div class="big2" dir="ltr" style="text-align:start">${esc(x.idea)}</div>${x.hook?`<div class="help" style="margin:4px 0 0" dir="ltr">${esc(T('dHook'))}: ${esc(x.hook)}</div>`:''}</div>`:'')+_homeExtra2()};
ASUBS.push(['watch','aWatch']);
const _vAg2=vAg;vAg=function(){if(asub!=='watch')return _vAg2();const chips=ASUBS.map(x=>`<button class="chip${asub===x[0]?' on':''}" data-act="asub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('agencies'))}</div><h2>${esc(T('aWatch'))}</h2></section><div class="chips sticky">${chips}</div>`+vWatch()};
VIEWS.agencies=vAg;

document.addEventListener('submit',e=>{const f=e.target.dataset.form;if(f!=='watchAdd'&&f!=='tagAdd')return;e.preventDefault();
 if(f==='watchAdd'){const i=$('watchIn'),u=cleanU(i.value);if(!/^[a-z0-9._]{1,30}$/.test(u)){SAFE.toast(T('wAddPh'),'error');return}
  if(!S.watch.some(w=>w.u===u)){add('watch',{u,note:''});WL.push();WL.load('user',u,false)}i.value='';render(1)}
 if(f==='tagAdd'){const i=$('tagIn'),t=cleanT(i.value);if(!/^[a-z0-9_]{1,60}$/.test(t)){SAFE.toast(T('wTagPh'),'error');return}
  if(!S.tags.some(x=>x.t===t)){add('tags',{t});WL.push();WL.load('tag',t,false)}i.value='';render(1)}});

Object.assign(A,{
 wsub(v){wsub=v;try{localStorage.setItem(KEY+'.wsub',v)}catch(e){}if(v==='tags')WL.left();render(1)},
 wRef(v){WL.load('user',v,true)},
 tRef(v){WL.load('tag',v,true)},
 wOpen(v){WL.open[v]=!WL.open[v];render(1)},
 async wDel(v){if(await SAFE.ask(T('wSure'),T('wSureD'),T('wRemove'))){forget(S.watch,v);save();WL.push();render(1)}},
 async tDel(v){if(await SAFE.ask(T('wSure'),T('wSureD'),T('wRemove'))){forget(S.tags,v);save();WL.push();render(1)}},
 wReport(){makeReport(false)},
 diNew(){diRun(true)},
 goIdeas(){bsub='today';try{localStorage.setItem(KEY+'.bsub','today')}catch(e){}A.tab('cityboi')},
 diStar(v){const o=diToday(),x=o&&o.list[+v];if(!x)return;const s=ideaStarOf(x);
  if(s){forget(S.ideaStars,s.id);SAFE.toast(T('dUnsaved'),'info')}else{S.ideaStars.unshift(Object.assign({id:uid(),ts:now(),mod:now()},x));SAFE.toast(T('dSaved'),'success')}save();render(1)},
 async diUnstar(v){if(await SAFE.ask(T('dSure'),'',T('wRemove'))){forget(S.ideaStars,v);save();render(1)}},
 diAdd(v,e){const el=e&&e.target&&e.target.closest('[data-act]'),saved=el&&el.dataset.s==='1',o=diToday(),x=saved?S.ideaStars.find(s=>s.id===v):o&&o.list[+v];if(!x)return;
  add('ideas',{t:[x.idea,x.format,x.hook&&'Hook: '+x.hook,x.caption&&'Caption: '+x.caption].filter(Boolean).join(' · ')});SAFE.toast(T('dToIdeas'),'success')}
});

/* Weekly report by itself (once 7 days have passed), and keep the Worker’s watchlist in step once a day. */
setTimeout(()=>{if(!IG.url()||navigator.onLine===false)return;const t=+(localStorage.getItem(KEY+'.reptry')||0),last=S.reports[0];
 if(AI.on()&&(S.watch.length||S.tags.length)&&Date.now()-t>864e5&&(!last||Date.now()-last.ts>7*864e5))makeReport(true);
 const p=+(localStorage.getItem(KEY+'.wpush')||0);if((S.watch.length||S.tags.length)&&Date.now()-p>864e5){localStorage.setItem(KEY+'.wpush',String(Date.now()));WL.push()}},6000);
