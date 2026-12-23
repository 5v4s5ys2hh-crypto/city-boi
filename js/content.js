/* City Boi, Part 2: the content tools.
   Ideas, to-dos, scripts with 3 hooks, edits with Approve, trial hooks, captions, a posting calendar,
   editing style rules and a sound picker. Every list item has an id and a "mod" time so backups merge. */

Object.assign(WORDS.en,{
 cIdeas:'Ideas',cScripts:'Scripts',cEdits:'Edits',cTrials:'Trials',cCaptions:'Captions',cCal:'Calendar',cStyle:'Style',
 ideaPh:'Catch an idea before it’s gone',save:'Save',add:'Add',del:'Delete',edit:'Edit',done:'Done',
 todos:'Today',todoPh:'Add a to-do',clearDone:'Clear done',allClear:'All clear. Add a to-do below.',open:'Open',
 tIdeas:'Ideas',tScripts:'Scripts ready',tEdits:'Edits to review',tWeek:'Posts this week',
 noIdeas:'No ideas yet. Type one above, it saves straight away.',
 ready:'Ready',filmed:'Filmed',all:'All',readScript:'Read',filmIt:'Film it',unfilm:'Back to ready',
 hook:'Hook',hooks:'3 hooks',body:'Script and shot list',title:'Title',format:'Format',secs:'Seconds',newScript:'New script',
 noScripts:'No scripts here yet.',
 toReview:'To review',approved:'Approved',changes:'Needs changes',approve:'Approve',needsChanges:'Needs changes',
 newEdit:'Log an edit',length:'Length',note:'Note',noEdits:'No edits logged yet. Edit in your editing app, then log each version here.',
 editNote:'City Boi doesn’t edit video. Edit in CapCut or your editor, then log each version here and tap Approve when it’s the one.',
 trialNote:'One approved video, 3 different hooks. Post them with Instagram’s Trial Reels, then mark the hook that wins.',
 newTrial:'New trial set',video:'Video',winner:'Winner',noTrials:'No trial sets yet. Approve an edit first, then make 3 hooks for it.',
 fromApproved:'Pick an approved edit',blank:'Start blank',
 newCaption:'New caption',keywords:'Keywords it targets',captionText:'Caption',hashtags:'Hashtags',draft:'Draft',approveCap:'Approve',copyCap:'Copy caption',
 noCaptions:'No captions yet.',capNote:'Put the words people search for in the first line. Approving marks it ready to paste into Instagram.',
 newPost:'Plan a post',type:'Type',date:'Date',time:'Time',planned:'Planned',scheduled:'Scheduled',posted:'Posted',
 thisWeek:'This week',nextWeek:'Next week',later2:'Later',noDate:'No date yet',earlier:'Earlier',noPosts:'Nothing planned yet.',
 calNote:'City Boi doesn’t post for you. Post in Instagram or your scheduler, then tap the status to move it along.',
 styleRules:'Editing rules',soundPool:'Sound pool',pickSound:'Pick my next sound',nextUp:'Next up',tapPick:'tap the button',turnOn:'Turn on at least one sound',
 styleNote:'Your rules for every video. Copy them for yourself or your editor. Sounds are names only: add the files in your editing app.',
 copyRules:'Copy my rules',newRule:'Add a rule',newSound:'Add a sound',ruleName:'Rule',ruleDesc:'How',soundName:'Sound',soundUse:'Use it on',
 copyPrompt:'Copy a prompt for AI',promptCopied:'Prompt copied. Paste it into any AI chat.',
 reel:'Reel',carousel:'Carousel',photo:'Photo',story:'Story',
 sureDel:'Delete this?',sureDelD:'It goes from this phone and, after the next backup, from Drive. Older daily versions still have it.',
 shown:'Showing'
});
Object.assign(WORDS.ar,{
 cIdeas:'الأفكار',cScripts:'السكربتات',cEdits:'المونتاج',cTrials:'التجارب',cCaptions:'الكابشن',cCal:'الجدول',cStyle:'الستايل',
 ideaPh:'التقط الفكرة قبل تروح',save:'احفظ',add:'أضف',del:'احذف',edit:'عدّل',done:'تم',
 todos:'اليوم',todoPh:'أضف مهمة',clearDone:'امسح المنتهي',allClear:'ما فيه شي. أضف مهمة تحت.',open:'افتح',
 tIdeas:'أفكار',tScripts:'سكربتات جاهزة',tEdits:'مونتاج للمراجعة',tWeek:'بوستات هالأسبوع',
 noIdeas:'ما فيه أفكار للحين. اكتب وحدة فوق، تنحفظ على طول.',
 ready:'جاهز',filmed:'تصوّر',all:'الكل',readScript:'اقرأ',filmIt:'صوّرته',unfilm:'رجّعه جاهز',
 hook:'البداية',hooks:'٣ بدايات',body:'السكربت واللقطات',title:'العنوان',format:'النوع',secs:'ثواني',newScript:'سكربت جديد',
 noScripts:'ما فيه سكربتات هنا للحين.',
 toReview:'للمراجعة',approved:'معتمد',changes:'يبي تعديل',approve:'اعتمد',needsChanges:'يبي تعديل',
 newEdit:'سجّل مونتاج',length:'المدة',note:'ملاحظة',noEdits:'ما سجلت مونتاج للحين. سوّ المونتاج في تطبيقك، وسجّل كل نسخة هنا.',
 editNote:'سيتي بوي ما يسوي مونتاج. سوّه في كاب كات أو برنامجك، وسجّل كل نسخة هنا واضغط اعتمد لما تكون هي.',
 trialNote:'فيديو واحد معتمد، ٣ بدايات مختلفة. انشرها بخاصية Trial Reels في انستقرام، وحدد البداية اللي فازت.',
 newTrial:'تجربة جديدة',video:'الفيديو',winner:'الفايز',noTrials:'ما فيه تجارب للحين. اعتمد مونتاج أول، وسوّ له ٣ بدايات.',
 fromApproved:'اختر مونتاج معتمد',blank:'ابدأ فاضي',
 newCaption:'كابشن جديد',keywords:'الكلمات المستهدفة',captionText:'الكابشن',hashtags:'الهاشتاقات',draft:'مسودة',approveCap:'اعتمد',copyCap:'انسخ الكابشن',
 noCaptions:'ما فيه كابشن للحين.',capNote:'حط الكلمات اللي الناس يدورونها في أول سطر. الاعتماد يعني جاهز تلصقه في انستقرام.',
 newPost:'خطط لبوست',type:'النوع',date:'التاريخ',time:'الوقت',planned:'مخطط',scheduled:'مجدول',posted:'منشور',
 thisWeek:'هالأسبوع',nextWeek:'الأسبوع الجاي',later2:'بعدين',noDate:'بدون تاريخ',earlier:'قبل',noPosts:'ما فيه شي مخطط للحين.',
 calNote:'سيتي بوي ما ينشر عنك. انشر في انستقرام أو برنامج الجدولة، واضغط الحالة عشان تمشيها.',
 styleRules:'قواعد المونتاج',soundPool:'الأصوات',pickSound:'اختر صوتي الجاي',nextUp:'التالي',tapPick:'اضغط الزر',turnOn:'شغّل صوت واحد على الأقل',
 styleNote:'قواعدك لكل فيديو. انسخها لك أو للمونتير. الأصوات أسماء بس: أضف الملفات في تطبيق المونتاج.',
 copyRules:'انسخ قواعدي',newRule:'أضف قاعدة',newSound:'أضف صوت',ruleName:'القاعدة',ruleDesc:'كيف',soundName:'الصوت',soundUse:'استخدمه على',
 copyPrompt:'انسخ طلب للذكاء الاصطناعي',promptCopied:'تم نسخ الطلب. الصقه في أي محادثة ذكاء اصطناعي.',
 reel:'ريل',carousel:'كاروسيل',photo:'صورة',story:'ستوري',
 sureDel:'تحذفه؟',sureDelD:'ينحذف من هالجوال، وبعد النسخة الجاية من درايف. النسخ اليومية القديمة فيها نسخة منه.',
 shown:'المعروض'
});

/* ---------- starter content (marked seed: they don't count as "your data" until you change them) ---------- */
const SEED={
 scripts:[
  {id:'seed-s1',seed:1,format:'Reel · series',secs:15,status:'ready',title:'Who is he ?! (episode 1)',
   hooks:['Who is he ?!','Spotted in Riyadh. Who is he?','Same shades. New city. Who is he?'],
   body:'0–2s HOOK: walk toward the camera, shades on. Text on screen: “Who is he ?!”\n\n1. Close-up: hand adjusts the shades.\n2. Fit check: full look, wide stance, hand in pocket.\n3. The place: venue sign, hotel lift or boutique door.\n4. Detail: one luxury piece (cap, bag, shoes).\n5. End: look straight at the lens, wink. Cut.\n\nText at the end: “City Boi checked in.”\nCaption: Who is he ?! + one Arabic word.'},
  {id:'seed-s2',seed:1,format:'Reel · getting ready',secs:20,status:'ready',title:'Our Uber is outside',
   hooks:['Our Uber is outside','5 minutes to leave. The fit:','Getting ready for [event name]'],
   body:'0–2s HOOK: top-down shot of the empty table. Text: “Our Uber is outside”\n\n1. Flat lay, top-down by the window: hands place each piece on the beat: shades, watch, perfume, polaroid, the bag.\n2. Quick cut: the outfit laid out.\n3. Mirror shot, dressed. Phone covers the face.\n4. Spray the perfume. Grab the shades.\n5. Door closes. Wink before it shuts.\n\nCaption: Our Uber is outside. Again.'},
  {id:'seed-s3',seed:1,format:'Reel · self-care humour',secs:20,status:'ready',title:'Slow morning before the runway',
   hooks:['Slow morning before the runway','Under-eye patches, shades on. Priorities.','Fashion week prep, honestly:'],
   body:'0–2s HOOK: under-eye patches, shades on, coffee in hand. Text: “Slow morning before the runway”\n\n1. Miu Miu cap goes on over the patches.\n2. Sip of coffee, totally serious face.\n3. Patches off, quick skincare step.\n4. Cut to the full look walking out.\n5. Pout at the lens, then wink.\n\nCaption: Slow morning. Fast fit.'},
  {id:'seed-s4',seed:1,format:'Carousel · 5 slides',secs:0,status:'ready',title:'The 5-slide story carousel',
   hooks:['Miu miu boi','+966 hot n fun','How much Loewe is too much Loewe'],
   body:'Slide 1: the hero fit, full look (the hook goes in the caption, not on the photo).\nSlide 2: close-up of the shades or cap.\nSlide 3: the place (doors, the venue, the city at night).\nSlide 4: an object: perfume, coffee, the bag, a polaroid.\nSlide 5: the funny outtake with the pout.\n\nSame warm film edit on all 5 photos.'}
 ],
 style:[
  {id:'seed-r1',seed:1,name:'Text on screen',desc:'short lines, 6 words or fewer (“No logos do it better”)',on:true},
  {id:'seed-r2',seed:1,name:'One colour edit',desc:'warm, muted, film-like, the same on every post',on:true},
  {id:'seed-r3',seed:1,name:'Snap zooms',desc:'a few per video, on the details of the fit',on:true},
  {id:'seed-r4',seed:1,name:'Cuts on the beat',desc:'every dead second out',on:true},
  {id:'seed-r5',seed:1,name:'Captions',desc:'only when you speak, small and low',on:true},
  {id:'seed-r6',seed:1,name:'End on a wink',desc:'every post gets one wink',on:true}],
 sounds:[
  {id:'seed-n1',seed:1,name:'Camera shutter',use:'on photo moments',on:true},
  {id:'seed-n2',seed:1,name:'Whoosh',use:'on transitions',on:true},
  {id:'seed-n3',seed:1,name:'Paper swish',use:'on flat lays',on:true},
  {id:'seed-n4',seed:1,name:'Soft pop',use:'on text on screen',on:true},
  {id:'seed-n5',seed:1,name:'Ding',use:'on the wink',on:true},
  {id:'seed-n6',seed:1,name:'Heel click',use:'on the walk-in',on:true}]
};
['ideas','todos','scripts','edits','trials','captions','posts','style','sounds'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=SEED[k]?SAFE.clone(SEED[k]):[]});

/* ---------- helpers ---------- */
let csub='ideas',sF='ready',eF='all';
try{csub=localStorage.getItem(KEY+'.csub')||'ideas'}catch(e){}
const SUBS=['ideas','scripts','edits','trials','captions','cal','style'];
if(!SUBS.includes(csub))csub='ideas';
const SUBKEY={ideas:'cIdeas',scripts:'cScripts',edits:'cEdits',trials:'cTrials',captions:'cCaptions',cal:'cCal',style:'cStyle'};
const now=()=>Date.now();
const find=(col,id)=>(S[col]||[]).find(x=>x.id===id);
const touch=x=>{x.mod=now();delete x.seed};
function add(col,obj){obj.id=uid();obj.ts=now();obj.mod=now();S[col].unshift(obj);save();return obj}
const empty=t=>`<div class="empty">${esc(t)}</div>`;
const ta=(f,v,ph,rows)=>`<textarea class="in" data-f="${f}" rows="${rows||3}" placeholder="${esc(ph||'')}">${esc(v)}</textarea>`;
const inp=(f,v,ph,type)=>`<input class="in" type="${type||'text'}" data-f="${f}" value="${esc(v)}" placeholder="${esc(ph||'')}">`;
const fld=(l,h)=>`<label class="fld"><span>${esc(l)}</span>${h}</label>`;
const sheet=(title,body)=>`<div class="sheet" data-act="closeSheet"><div><div class="row"><h2 class="sp">${esc(title)}</h2><button class="iconbtn" data-act="closeSheet" aria-label="${esc(T('close'))}">✕</button></div>${body}</div></div>`;
function weekStart(d){const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-x.getDay());return x} // weeks start on Sunday
function fmtDay(s){if(!s)return'';const d=new Date(s+'T12:00:00');return d.toLocaleDateString(S.lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',{weekday:'short',day:'numeric',month:'short'})}

/* Live editing: any field with data-f="list.id.field" (or list.id.hooks.0) saves as you type. */
document.addEventListener('input',e=>{const f=e.target.dataset.f;if(!f)return;const[col,id,...path]=f.split('.');const it=find(col,id);if(!it)return;
 let o=it;for(let i=0;i<path.length-1;i++)o=o[path[i]];const k=path[path.length-1];o[k]=e.target.type==='number'?(parseFloat(e.target.value)||0):e.target.value;touch(it);saveSoon()});

/* ---------- prompts for any AI chat (work without Claude) ---------- */
function who(){return`I'm Faisal (@${S.handle}), a men's fashion creator in Riyadh. My creator persona is City Boi: he owns every city he walks into, mysterious but fun, never explains the outfit, always leaves with a wink. My style: big relaxed shapes, clean basics (white tee, light denim, black, camel, powder blue accent; my colour season is Deep Autumn: espresso, olive, rust, burgundy, mustard, ink navy), one playful luxury piece (Miu Miu, Loewe, Prada), statement shades. My audience: PR agencies and brands in Saudi Arabia and the GCC, plus people who love fashion and city life. My voice: short English one-liners, 6 words or fewer, funny, a bit cheeky, never trying too hard, an Arabic word here and there. Real captions of mine: "Who is he ?!", "Miu miu boi", "+966 hot n fun", "Our Uber is outside", "Prada but make it Miumiu". Never invent views, followers or results.`}
function approvedTitles(){return S.edits.filter(e=>e.status==='approved').map(e=>e.title)}
const PROMPTS={
 ideas:()=>who()+'\n\nGive me 10 content ideas for this week that would make a PR agency want to send me products or invite me to events. Mix fit checks, event moments, Riyadh city life, getting-ready flat lays and self-care humour. One line each, with the format (reel or carousel).',
 scripts:()=>who()+'\n\nWrite 5 short-form scripts for my real content (fits, events, Riyadh city life, the "Who is he ?!" series), not talking-head teaching reels. Each one: title, format, length in seconds, 3 on-screen hooks of 6 words or fewer (curiosity, mystery, humour), and a shot list second by second that ends with a wink.',
 edits:()=>who()+'\n\nHere is my edit for "[video title]": [describe it or paste the shot list]. Give me 3 quick notes to make it feel more like City Boi: pacing, text on screen and the ending.',
 trials:()=>who()+'\n\nMy approved video is "'+(approvedTitles()[0]||'[video title]')+'". Write 3 trial reel hooks: same video, only the on-screen text changes. Each a different angle (mystery, humour, flex). 6 words or fewer each.',
 captions:()=>who()+'\n\nWrite an Instagram caption for my post "'+(approvedTitles()[0]||'[post title]')+'". First line: a short City Boi line that also holds a searchable phrase (for example Riyadh fashion, men’s style Saudi). Then list the 4 to 6 keywords it targets, and 3 to 5 hashtags. Keep it under 40 words. Give me one English and one Arabic version.',
 cal:()=>who()+'\n\nHere is what is ready to post: '+(approvedTitles().join('; ')||'[list your ready posts]')+'. Plan my posting days and times for the next 7 days in Riyadh time, best times for a Saudi audience, without making up any numbers.',
 style:()=>'My editing rules for this video:\n- '+S.style.filter(s=>s.on).map(s=>s.name+': '+s.desc).join('\n- ')+'\nSound pool (never the same sound twice in a row): '+S.sounds.filter(s=>s.on).map(s=>s.name+' '+s.use).join(', ')+'.\n\nWrite edit notes for my editor using these rules for this shot list: [paste].'
};
const promptBtn=k=>`<div class="row pbtns"><button class="btn gold sp" data-act="aiPrompt" data-v="${k}">${esc(T('aiAsk'))}</button><button class="btn alt sp" data-act="cPrompt" data-v="${k}">${esc(T('copyPromptShort'))}</button></div>`;

/* ---------- Home widgets: idea catcher, today's to-dos and the four tiles ---------- */
function homeExtra(){
 const ws=weekStart(new Date()),we=new Date(ws);we.setDate(we.getDate()+7);
 const wk=S.posts.filter(p=>p.date&&new Date(p.date+'T12:00:00')>=ws&&new Date(p.date+'T12:00:00')<we).length;
 const tile=(c,n,l,sub)=>`<button class="tbox t-${c}" data-act="goSub" data-v="${sub}"><span class="tl">${esc(l)}</span><b>${MO.num('t:'+sub,n,'i')}</b></button>`;
 const mini=`<div class="tiles mini">${tile('butter',S.ideas.length,T('mIdeas'),'ideas')}${tile('pink',S.scripts.filter(s=>s.status==='ready').length,T('mScripts'),'scripts')}${tile('mint',S.edits.filter(e=>e.status==='ready').length,T('mEdits'),'edits')}${tile('lilac',wk,T('mWeek'),'cal')}</div>`;
 return `<form class="catch" data-form="idea"><input class="in" id="ideaIn" placeholder="${esc(T('ideaPh'))}" autocomplete="off" enterkeyhint="done"><button class="btn" type="submit">${esc(T('save'))}</button></form>
 ${vTodos().replace('<div class="card">','<div class="card">'+mini)}`}

function vTodos(){const n={1:0,2:0,3:0};S.todos.forEach(t=>{if(!t.done)n[t.p]++});
 const list=S.todos.slice().sort((a,b)=>(a.done-b.done)||(a.p-b.p)).map(t=>`<div class="todo${t.done?' done':''}"><button class="ck" data-act="todoTick" data-v="${t.id}" aria-label="${esc(T('done'))}">${t.done?'✓':''}</button><span class="ptag p${t.p}">P${t.p}</span><span class="sp">${esc(t.t)}</span>${t.sub?`<button class="btn alt xs" data-act="goSub" data-v="${t.sub}">${esc(T('open'))}</button>`:''}<button class="x" data-act="todoDel" data-v="${t.id}" aria-label="${esc(T('del'))}">✕</button></div>`).join('');
 return `<div class="card"><div class="row"><span class="lbl sp" style="margin:0">${esc(T('todos'))} · <span class="ptag p1">P1</span> ${n[1]} <span class="ptag p2">P2</span> ${n[2]} <span class="ptag p3">P3</span> ${n[3]}</span>${S.todos.some(t=>t.done)?`<button class="link" data-act="todoClear">${esc(T('clearDone'))}</button>`:''}</div>${S.todos.length?MO.seg('todos',S.todos.filter(t=>t.done).length,S.todos.length):''}
 ${list||empty(T('allClear'))}
 <form class="catch" data-form="todo"><input class="in" id="todoIn" placeholder="${esc(T('todoPh'))}" autocomplete="off" enterkeyhint="done"><select id="todoP" class="in sel" aria-label="P"><option value="1">P1</option><option value="2" selected>P2</option><option value="3">P3</option></select><button class="btn" type="submit">${esc(T('add'))}</button></form></div>`}

/* ---------- Content tab ---------- */
function vContent(){
 const chips=SUBS.map(k=>`<button class="chip${csub===k?' on':''}" data-act="sub" data-v="${k}">${esc(T(SUBKEY[k]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('content'))}</div><h2>${esc(T(SUBKEY[csub]))}</h2></section>
 <div class="chips sticky">${chips}</div>${({ideas:vIdeas,scripts:vScripts,edits:vEdits,trials:vTrials,captions:vCaptions,cal:vCal,style:vStyle})[csub]()}`}

function vIdeas(){
 return `<form class="catch" data-form="idea"><input class="in" id="ideaIn" placeholder="${esc(T('ideaPh'))}" autocomplete="off" enterkeyhint="done"><button class="btn" type="submit">${esc(T('save'))}</button></form>
 <ul class="ideas">${S.ideas.map(i=>`<li class="lazy"><span class="sp" dir="auto">${esc(i.t)}</span><button class="x" data-act="ideaToScript" data-v="${i.id}" aria-label="${esc(T('newScript'))}">→</button><button class="x" data-act="ideaDel" data-v="${i.id}" aria-label="${esc(T('del'))}">✕</button></li>`).join('')}</ul>
 ${S.ideas.length?'':empty(T('noIdeas'))}${promptBtn('ideas')}`}

function vScripts(){
 const c={ready:0,filmed:0};S.scripts.forEach(s=>c[s.status]=(c[s.status]||0)+1);
 const fil=[['ready',T('ready')+' · '+c.ready],['filmed',T('filmed')+' · '+c.filmed],['all',T('all')+' · '+S.scripts.length]].map(x=>`<button class="chip sm${sF===x[0]?' on':''}" data-act="sF" data-v="${x[0]}">${esc(x[1])}</button>`).join('');
 const list=S.scripts.filter(s=>sF==='all'||s.status===sF).map(s=>`<div class="card lazy"><div class="kick">${esc(s.format)}${s.secs?' · '+s.secs+'s':''}${s.status==='filmed'?` · <span class="okt">${esc(T('filmed'))} ✓</span>`:''}</div>
  <div class="st" dir="auto">${esc(s.title)}</div><div class="hk" dir="auto">“${esc(s.hooks[0]||'')}”</div>
  ${s.hooks.slice(1).filter(Boolean).map((h,j)=>`<div class="hk2" dir="auto"><span class="kick">${esc(T('hook'))} ${j+2}</span> ${esc(h)}</div>`).join('')}
  <div class="row wrap" style="margin-top:12px"><button class="btn sm" data-act="scriptRead" data-v="${s.id}">${esc(T('readScript'))}</button><button class="btn alt sm" data-act="scriptFilm" data-v="${s.id}">${esc(s.status==='filmed'?T('unfilm'):T('filmIt'))}</button><button class="btn alt sm" data-act="scriptEdit" data-v="${s.id}">${esc(T('edit'))}</button></div></div>`).join('');
 return `<div class="chips">${fil}</div>${list||empty(T('noScripts'))}<button class="btn alt wide" data-act="scriptNew">+ ${esc(T('newScript'))}</button>${promptBtn('scripts')}`}

const ESTAT={ready:'toReview',approved:'approved',changes:'changes'};
function vEdits(){
 const c={ready:0,approved:0,changes:0};S.edits.forEach(e=>c[e.status]++);
 const fil=[['all',T('all')+' · '+S.edits.length],['ready',T('toReview')+' · '+c.ready],['approved',T('approved')+' · '+c.approved],['changes',T('changes')+' · '+c.changes]].map(x=>`<button class="chip sm${eF===x[0]?' on':''}" data-act="eF" data-v="${x[0]}">${esc(x[1])}</button>`).join('');
 const list=S.edits.filter(e=>eF==='all'||e.status===eF).map(e=>`<div class="card lazy ed"><div class="row"><span class="stat s-${e.status}">${esc(T(ESTAT[e.status]))}</span><span class="sp"></span><span class="kick">${esc(e.dur||'')}</span></div>
  <div class="st" dir="auto">${esc(e.title)}</div>${e.note?`<div class="help" dir="auto">${esc(e.note)}</div>`:''}
  <div class="row wrap" style="margin-top:10px"><button class="btn sm${e.status==='approved'?' okb':''}" data-act="editApprove" data-v="${e.id}">${esc(e.status==='approved'?T('approved')+' ✓':T('approve'))}</button><button class="btn alt sm" data-act="editChanges" data-v="${e.id}">${esc(T('needsChanges'))}</button><button class="btn alt sm" data-act="editEdit" data-v="${e.id}">${esc(T('edit'))}</button></div></div>`).join('');
 return `<div class="note">${esc(T('editNote'))}</div><div class="chips">${fil}</div>${list||empty(T('noEdits'))}<button class="btn alt wide" data-act="editNew">+ ${esc(T('newEdit'))}</button>${promptBtn('edits')}`}

function vTrials(){
 const list=S.trials.map(t=>`<div class="card lazy"><div class="kick">${esc(T('video'))}</div><div class="st" dir="auto">${esc(t.video||'…')}</div>
  <div class="trs">${t.hooks.map((h,j)=>`<div class="tr${t.win===j?' win':''}"><div class="kick">${esc(T('hook'))} ${j+1}${t.win===j?' · '+esc(T('winner'))+' ✓':''}</div>${inp('trials.'+t.id+'.hooks.'+j,h,'…')}<button class="link" data-act="trialWin" data-v="${t.id}:${j}">${esc(T('winner'))}</button></div>`).join('')}</div>
  <div class="row wrap"><button class="btn alt sm" data-act="trialCopy" data-v="${t.id}">${esc(T('copy'))}</button><button class="btn alt sm" data-act="trialDel" data-v="${t.id}">${esc(T('del'))}</button></div></div>`).join('');
 return `<div class="note">${esc(T('trialNote'))}</div>${list||empty(T('noTrials'))}<button class="btn alt wide" data-act="trialNew">+ ${esc(T('newTrial'))}</button>${promptBtn('trials')}`}

function vCaptions(){
 const list=S.captions.map(c=>`<div class="card lazy"><div class="row"><span class="stat s-${c.status==='approved'?'approved':'ready'}">${esc(c.status==='approved'?T('approved'):T('draft'))}</span><span class="sp"></span></div>
  <div class="st" dir="auto">${esc(c.video||'…')}</div>${c.keywords?`<div class="kws">${c.keywords.split(',').map(k=>k.trim()).filter(Boolean).map(k=>`<span class="kw">${esc(k)}</span>`).join('')}</div>`:''}
  <div class="capt" dir="auto">${esc(c.text)}</div>${c.tags?`<div class="capt tags" dir="auto">${esc(c.tags)}</div>`:''}
  <div class="row wrap" style="margin-top:10px"><button class="btn sm" data-act="capCopy" data-v="${c.id}">${esc(T('copyCap'))}</button><button class="btn alt sm${c.status==='approved'?' okb':''}" data-act="capOk" data-v="${c.id}">${esc(c.status==='approved'?T('approved')+' ✓':T('approveCap'))}</button><button class="btn alt sm" data-act="capEdit" data-v="${c.id}">${esc(T('edit'))}</button></div></div>`).join('');
 return `<div class="note">${esc(T('capNote'))}</div>${list||empty(T('noCaptions'))}<button class="btn alt wide" data-act="capNew">+ ${esc(T('newCaption'))}</button>${promptBtn('captions')}`}

const PST=['planned','scheduled','posted'],PTYPE=['reel','carousel','photo','story'];
function vCal(){
 const ws=weekStart(new Date()),nw=new Date(ws);nw.setDate(nw.getDate()+7);const aw=new Date(nw);aw.setDate(aw.getDate()+7);
 const g={earlier:[],thisWeek:[],nextWeek:[],later2:[],noDate:[]};
 S.posts.forEach(p=>{if(!p.date){g.noDate.push(p);return}const d=new Date(p.date+'T12:00:00');(d<ws?g.earlier:d<nw?g.thisWeek:d<aw?g.nextWeek:g.later2).push(p)});
 const row=p=>`<div class="prow lazy"><div class="pd"><b>${esc(fmtDay(p.date)||'—')}</b><span>${esc(p.time||'')}</span></div><div class="sp"><div class="tt" dir="auto">${esc(p.title)}</div><div class="help" style="margin:0">${esc(T(p.type||'reel'))}</div></div><button class="stat s-${p.status}" data-act="postStat" data-v="${p.id}">${esc(T(p.status))}${p.status==='posted'?' ✓':''}</button><button class="x" data-act="postEdit" data-v="${p.id}" aria-label="${esc(T('edit'))}">✎</button></div>`;
 const sec=k=>g[k].length?`<span class="lbl" style="margin-top:18px">${esc(T(k))}</span><div class="card">${g[k].sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(row).join('')}</div>`:'';
 return `<div class="note">${esc(T('calNote'))}</div>${S.posts.length?['thisWeek','nextWeek','later2','noDate','earlier'].map(sec).join(''):empty(T('noPosts'))}<button class="btn alt wide" data-act="postNew">+ ${esc(T('newPost'))}</button>${promptBtn('cal')}`}

function vStyle(){
 const sw=(on,act,id)=>`<button class="sw" role="switch" aria-checked="${on?'true':'false'}" data-act="${act}" data-v="${id}"></button>`;
 return `<div class="note">${esc(T('styleNote'))}</div><span class="lbl" style="margin-top:18px">${esc(T('styleRules'))}</span>
 <div class="card">${S.style.map(s=>`<div class="srow"><div class="sp"><div class="tt" dir="auto">${esc(s.name)}</div><div class="help" style="margin:0" dir="auto">${esc(s.desc)}</div></div><button class="x" data-act="ruleEdit" data-v="${s.id}" aria-label="${esc(T('edit'))}">✎</button>${sw(s.on,'ruleTog',s.id)}</div>`).join('')}
 <button class="link" data-act="ruleNew">+ ${esc(T('newRule'))}</button></div>
 <span class="lbl" style="margin-top:18px">${esc(T('soundPool'))}</span>
 <div class="card">${S.sounds.map(s=>`<div class="srow"><div class="sp"><div class="tt" dir="auto">${esc(s.name)}</div><div class="help" style="margin:0" dir="auto">${esc(s.use)}</div></div><button class="x" data-act="soundEdit" data-v="${s.id}" aria-label="${esc(T('edit'))}">✎</button>${sw(s.on,'soundTog',s.id)}</div>`).join('')}
 <button class="link" data-act="soundNew">+ ${esc(T('newSound'))}</button>
 <div class="row wrap" style="margin-top:12px"><button class="btn sm" data-act="pickSound">${esc(T('pickSound'))}</button><span>${esc(T('nextUp'))}: <b id="nextSound">${esc(S.lastSound||T('tapPick'))}</b></span></div></div>
 <button class="btn alt wide" data-act="copyRules">${esc(T('copyRules'))}</button>${promptBtn('style')}`}

VIEWS.content=vContent;

/* ---------- editors (sheets) ---------- */
function scriptSheet(s){return sheet(T('edit'),`${fld(T('title'),inp('scripts.'+s.id+'.title',s.title))}
 <div class="row">${fld(T('format'),inp('scripts.'+s.id+'.format',s.format))}${fld(T('secs'),inp('scripts.'+s.id+'.secs',s.secs||'','','number'))}</div>
 ${fld(T('hooks'),s.hooks.map((h,j)=>inp('scripts.'+s.id+'.hooks.'+j,h,T('hook')+' '+(j+1))).join(''))}
 ${fld(T('body'),ta('scripts.'+s.id+'.body',s.body,'',10))}
 <button class="btn alt wide danger" data-act="scriptDel" data-v="${s.id}">${esc(T('del'))}</button>`)}
function editSheet(e){return sheet(T('edit'),`${fld(T('title'),inp('edits.'+e.id+'.title',e.title))}${fld(T('length'),inp('edits.'+e.id+'.dur',e.dur,'0:30'))}${fld(T('note'),ta('edits.'+e.id+'.note',e.note||'','',3))}
 <button class="btn alt wide danger" data-act="editDel" data-v="${e.id}">${esc(T('del'))}</button>`)}
function capSheet(c){return sheet(T('edit'),`${fld(T('video'),inp('captions.'+c.id+'.video',c.video))}${fld(T('captionText'),ta('captions.'+c.id+'.text',c.text,'',6))}${fld(T('keywords'),inp('captions.'+c.id+'.keywords',c.keywords,'riyadh fashion, men’s style saudi'))}${fld(T('hashtags'),inp('captions.'+c.id+'.tags',c.tags,'#riyadhfashion'))}
 <button class="btn alt wide danger" data-act="capDel" data-v="${c.id}">${esc(T('del'))}</button>`)}
function postSheet(p){const opt=(k,v)=>`<option value="${k}"${v===k?' selected':''}>${esc(T(k))}</option>`;
 return sheet(T('edit'),`${fld(T('title'),inp('posts.'+p.id+'.title',p.title))}
 ${fld(T('type'),`<select class="in" data-f="posts.${p.id}.type">${PTYPE.map(k=>opt(k,p.type)).join('')}</select>`)}
 <div class="row">${fld(T('date'),inp('posts.'+p.id+'.date',p.date,'','date'))}${fld(T('time'),inp('posts.'+p.id+'.time',p.time,'','time'))}</div>
 <button class="btn alt wide danger" data-act="postDel" data-v="${p.id}">${esc(T('del'))}</button>`)}
function ruleSheet(col,r){const a=col==='style'?['name','desc','ruleName','ruleDesc']:['name','use','soundName','soundUse'];
 return sheet(T('edit'),`${fld(T(a[2]),inp(col+'.'+r.id+'.'+a[0],r[a[0]]))}${fld(T(a[3]),inp(col+'.'+r.id+'.'+a[1],r[a[1]]))}<button class="btn alt wide danger" data-act="ruleDel" data-v="${col}:${r.id}">${esc(T('del'))}</button>`)}
const open_=h=>{$('sheet').innerHTML=h;const f=$('sheet').querySelector('input,textarea');if(f&&!f.value)setTimeout(()=>f.focus(),60)};
async function sureDel(col,id){if(await SAFE.ask(T('sureDel'),T('sureDelD'),T('del'))){forget(S[col],id);save();$('sheet').innerHTML='';render(1)}}

/* ---------- actions ---------- */
Object.assign(A,{
 goSub(v){csub=v;try{localStorage.setItem(KEY+'.csub',v)}catch(e){}A.tab('content')},
 sub(v){csub=v;try{localStorage.setItem(KEY+'.csub',v)}catch(e){}render()},
 sF(v){sF=v;render(1)},eF(v){eF=v;render(1)},
 cPrompt(v){copyText(PROMPTS[v]());SAFE.toast(T('promptCopied'),'success')},
 ideaDel(v){forget(S.ideas,v);save();render(1)},
 ideaToScript(v){const i=find('ideas',v);if(!i)return;const s=add('scripts',{title:i.t,format:T('reel'),secs:15,hooks:['','',''],body:'',status:'ready'});forget(S.ideas,v);save();csub='scripts';sF='ready';render();open_(scriptSheet(s))},
 todoTick(v){const t=find('todos',v);if(!t)return;t.done=!t.done;touch(t);save();render(1)},
 todoDel(v){forget(S.todos,v);save();render(1)},
 todoClear(){S.todos.filter(t=>t.done).map(t=>t.id).forEach(id=>forget(S.todos,id));save();render(1)},
 scriptRead(v){const s=find('scripts',v);if(!s)return;open_(sheet(s.title,`<div class="kick">${esc(s.format)}${s.secs?' · '+s.secs+'s':''}</div>${s.hooks.filter(Boolean).map((h,j)=>`<div class="hk2" dir="auto"><span class="kick">${esc(T('hook'))} ${j+1}</span> ${esc(h)}</div>`).join('')}<pre class="body" dir="auto">${esc(s.body)}</pre><button class="btn wide" data-act="scriptCopy" data-v="${s.id}">${esc(T('copy'))}</button>`))},
 scriptCopy(v){const s=find('scripts',v);if(s)copyText(s.title+'\n\n'+s.hooks.filter(Boolean).map((h,j)=>'Hook '+(j+1)+': '+h).join('\n')+'\n\n'+s.body)},
 scriptFilm(v){const s=find('scripts',v);if(!s)return;s.status=s.status==='filmed'?'ready':'filmed';touch(s);save();render(1);SAFE.toast(s.status==='filmed'?T('filmed')+' ✓':T('ready'),'success')},
 scriptEdit(v){const s=find('scripts',v);if(s)open_(scriptSheet(s))},
 scriptNew(){const s=add('scripts',{title:'',format:T('reel'),secs:15,hooks:['','',''],body:'',status:'ready'});sF='ready';render(1);open_(scriptSheet(s))},
 scriptDel(v){sureDel('scripts',v)},
 editNew(){const e=add('edits',{title:'',dur:'',note:'',status:'ready'});render(1);open_(editSheet(e))},
 editEdit(v){const e=find('edits',v);if(e)open_(editSheet(e))},
 editApprove(v){const e=find('edits',v);if(!e)return;e.status=e.status==='approved'?'ready':'approved';touch(e);save();render(1)},
 editChanges(v){const e=find('edits',v);if(!e)return;e.status='changes';touch(e);save();render(1)},
 editDel(v){sureDel('edits',v)},
 trialNew(){const ap=S.edits.filter(e=>e.status==='approved');
  if(!ap.length){A.trialMake('');return}
  open_(sheet(T('newTrial'),`<span class="lbl">${esc(T('fromApproved'))}</span>${ap.map(e=>`<button class="vrow" data-act="trialMake" data-v="${esc(e.title)}"><b dir="auto">${esc(e.title||'…')}</b></button>`).join('')}<button class="btn alt wide" data-act="trialMake" data-v="">${esc(T('blank'))}</button>`))},
 trialMake(v){add('trials',{video:v,hooks:['','',''],win:-1});$('sheet').innerHTML='';render(1)},
 trialWin(v){const[id,j]=v.split(':'),t=find('trials',id);if(!t)return;t.win=t.win===+j?-1:+j;touch(t);save();render(1)},
 trialCopy(v){const t=find('trials',v);if(t)copyText(t.hooks.map((h,j)=>'Trial '+(j+1)+': '+h).join('\n'))},
 trialDel(v){sureDel('trials',v)},
 capNew(){const c=add('captions',{video:approvedTitles()[0]||'',text:'',keywords:'',tags:'',status:'draft'});render(1);open_(capSheet(c))},
 capEdit(v){const c=find('captions',v);if(c)open_(capSheet(c))},
 capCopy(v){const c=find('captions',v);if(c)copyText(c.text+(c.tags?'\n\n'+c.tags:''))},
 capOk(v){const c=find('captions',v);if(!c)return;c.status=c.status==='approved'?'draft':'approved';touch(c);save();render(1)},
 capDel(v){sureDel('captions',v)},
 postNew(){const p=add('posts',{title:approvedTitles()[0]||'',type:'reel',date:ds(new Date()),time:'20:00',status:'planned'});render(1);open_(postSheet(p))},
 postEdit(v){const p=find('posts',v);if(p)open_(postSheet(p))},
 postStat(v){const p=find('posts',v);if(!p)return;p.status=PST[(PST.indexOf(p.status)+1)%3];touch(p);save();render(1)},
 postDel(v){sureDel('posts',v)},
 ruleTog(v){const r=find('style',v);if(!r)return;r.on=!r.on;touch(r);save();render(1)},
 soundTog(v){const r=find('sounds',v);if(!r)return;r.on=!r.on;touch(r);save();render(1)},
 ruleEdit(v){const r=find('style',v);if(r)open_(ruleSheet('style',r))},
 soundEdit(v){const r=find('sounds',v);if(r)open_(ruleSheet('sounds',r))},
 ruleNew(){const r=add('style',{name:'',desc:'',on:true});S.style.push(S.style.shift());save();render(1);open_(ruleSheet('style',r))},
 soundNew(){const r=add('sounds',{name:'',use:'',on:true});S.sounds.push(S.sounds.shift());save();render(1);open_(ruleSheet('sounds',r))},
 ruleDel(v){const[col,id]=v.split(':');sureDel(col,id)},
 pickSound(){const pool=S.sounds.filter(s=>s.on);if(!pool.length){$('nextSound').textContent=T('turnOn');return}
  const ch=pool.length>1?pool.filter(s=>s.name!==S.lastSound):pool,p=ch[Math.floor(Math.random()*ch.length)];S.lastSound=p.name;save();$('nextSound').textContent=p.name+' ('+p.use+')'},
 copyRules(){copyText(PROMPTS.style().split('\n\n')[0])}
});

document.addEventListener('submit',e=>{const f=e.target.dataset.form;if(!f)return;e.preventDefault();
 if(f==='idea'){const i=$('ideaIn'),v=i.value.trim();if(!v)return;add('ideas',{t:v});i.value='';render(1);SAFE.toast('✓','success');setTimeout(()=>{const n=$('ideaIn');if(n)n.focus()},30)}
 if(f==='todo'){const i=$('todoIn'),v=i.value.trim();if(!v)return;S.todos.push({id:uid(),t:v,p:+$('todoP').value,done:false,ts:now(),mod:now()});save();render(1)}});

/* Closing an editor throws away a new item that was left completely empty. */
const closeSheet0=A.closeSheet;
A.closeSheet=function(el,e){if(e&&el.classList&&el.classList.contains('sheet')&&e.target!==el)return;
 const blank={scripts:x=>!x.title&&!x.body&&!x.hooks.some(Boolean),edits:x=>!x.title&&!x.note,captions:x=>!x.text&&!x.keywords,posts:x=>!x.title,style:x=>!x.name&&!x.desc,sounds:x=>!x.name&&!x.use};
 let ch=0;for(const k in blank)S[k].filter(x=>!x.seed&&blank[k](x)).map(x=>x.id).forEach(id=>{const i=S[k].findIndex(y=>y.id===id);S[k].splice(i,1);ch=1});if(ch)save();
 closeSheet0(el,e)};
