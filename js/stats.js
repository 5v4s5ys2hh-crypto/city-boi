/* City Boi: My stats. Your own Instagram numbers through your Worker (route /ig).
   The Instagram token stays in Cloudflare as a secret; this app only sends its device code. */

Object.assign(WORDS.en,{
 aStats:'My stats',stSetup:'Set up My stats',stSetupHelp:'Make a Meta app, put its Instagram token in your Worker, add your device code, then tap Refresh. Steps are in the chat.',
 devCode:'Your device code',copyCode:'Copy code',refresh:'Refresh',updated:'Updated',followers:'Followers',posts:'Posts',following:'Following',
 last30:'Last 30 days',reach:'Reach',views:'Views',engaged:'Accounts engaged',interactions:'Interactions',
 avgPosts:'Your last 12 posts',avgViews:'Avg views',avgReach:'Avg reach',engRate:'Engagement rate',saveRate:'Save rate',
 topPosts:'Top posts',audience:'Your audience',countries:'Countries',cities:'Cities',ages:'Ages',genders:'Gender',
 mediaKit:'Copy media kit',kitCopied:'Media kit copied',whatWorks:'✦ What’s working',growth:'Growth',vsWeek:'in 7 days',vsMonth:'in 30 days',
 stNoToken:'Your Worker has no IG_TOKEN yet.',stCode:'Your Worker doesn’t know this device code yet. Add it to IG_CODE.',stErr:'Instagram said:',stOffline:'You’re offline. Showing the last numbers you loaded.',
 noDemo:'Audience details show once you have 100+ followers and Instagram has the data.',likes:'likes',saves:'saves'
});
Object.assign(WORDS.ar,{
 aStats:'أرقامي',stSetup:'جهّز أرقامي',stSetupHelp:'سوّ تطبيق في Meta، حط توكن انستقرام في الـ Worker، أضف رمز جهازك، بعدين اضغط تحديث. الخطوات في المحادثة.',
 devCode:'رمز جهازك',copyCode:'انسخ الرمز',refresh:'تحديث',updated:'آخر تحديث',followers:'المتابعين',posts:'البوستات',following:'تتابع',
 last30:'آخر ٣٠ يوم',reach:'الوصول',views:'المشاهدات',engaged:'حسابات تفاعلت',interactions:'التفاعلات',
 avgPosts:'آخر ١٢ بوست',avgViews:'متوسط المشاهدات',avgReach:'متوسط الوصول',engRate:'نسبة التفاعل',saveRate:'نسبة الحفظ',
 topPosts:'أفضل البوستات',audience:'جمهورك',countries:'الدول',cities:'المدن',ages:'الأعمار',genders:'الجنس',
 mediaKit:'انسخ الميديا كت',kitCopied:'انسخ الميديا كت',whatWorks:'✦ وش اللي ناجح',growth:'النمو',vsWeek:'في ٧ أيام',vsMonth:'في ٣٠ يوم',
 stNoToken:'الـ Worker ما فيه IG_TOKEN للحين.',stCode:'الـ Worker ما يعرف رمز هالجهاز. أضفه في IG_CODE.',stErr:'انستقرام قال:',stOffline:'أنت بدون نت. هذي آخر أرقام نزلتها.',
 noDemo:'تفاصيل الجمهور تطلع لما يصير عندك ١٠٠+ متابع وانستقرام يجهز البيانات.',likes:'لايك',saves:'حفظ'
});

const IG={
 get(){try{return JSON.parse(localStorage.getItem(KEY+'.igstats')||'null')}catch(e){return null}},
 set(o){try{localStorage.setItem(KEY+'.igstats',JSON.stringify(o))}catch(e){}},
 msg:'',busy:false,
 async load(fresh){const u=AI.url();if(!u){IG.msg=T('aiNoUrl');return}if(navigator.onLine===false){IG.msg=T('stOffline');return}
  IG.busy=true;if(asub==='stats'&&tab==='agencies')render(1);
  try{const r=await fetch(u+'/ig/'+AI.tok()+(fresh?'?fresh=1':''),{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});const j=await r.json().catch(()=>({}));
   if(r.status===503)IG.msg=T('stNoToken');else if(r.status===403)IG.msg=T('stCode');else if(!r.ok||!j.me)IG.msg=T('stErr')+' '+String(j.error||r.status);
   else{IG.set(j);IG.msg='';const f=j.me.followers_count;if(typeof f==='number'){S.ig.hist[ryToday()]=f;const ks=Object.keys(S.ig.hist).sort();while(ks.length>400)delete S.ig.hist[ks.shift()];S.ig.mod=now();save()}}}
  catch(e){IG.msg=T('aiDown')}finally{IG.busy=false;if(asub==='stats'&&tab==='agencies')render(1)}}
};
if(!S.ig||typeof S.ig!=='object')S.ig={};if(!S.ig.hist||typeof S.ig.hist!=='object')S.ig.hist={};

const nf=n=>n==null||isNaN(n)?'–':Number(n).toLocaleString(S.lang==='ar'?'ar-SA-u-nu-latn':'en-US',{notation:n>=1e4?'compact':'standard',maximumFractionDigits:1});
const pct=n=>n==null||isNaN(n)?'–':(Math.round(n*10)/10)+'%';
const cName=k=>{try{return new Intl.DisplayNames([S.lang==='ar'?'ar':'en'],{type:'region'}).of(k)||k}catch(e){return k}};
function igCalc(d){const m=(d&&d.media)||[],f=(d&&d.me&&d.me.followers_count)||0,avg=k=>{const v=m.map(x=>x.ins&&x.ins[k]).filter(x=>typeof x==='number');return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
 const inter=m.map(x=>(x.ins&&typeof x.ins.total_interactions==='number')?x.ins.total_interactions:(x.like_count||0)+(x.comments_count||0)),ai=inter.length?inter.reduce((a,b)=>a+b,0)/inter.length:null;
 const av=avg('views'),ar=avg('reach'),as=avg('saved');return{f,av,ar,eng:f&&ai!=null?ai/f*100:null,save:ar&&as!=null?as/ar*100:null}}
function growth(days){const h=S.ig.hist,ks=Object.keys(h).sort();if(ks.length<2)return null;const last=h[ks[ks.length-1]],cut=addDays(ks[ks.length-1],-days),old=ks.filter(k=>k<=cut).pop();return old?last-h[old]:null}
const bars=(rows,lab)=>{if(!rows||!rows.length)return'';const tot=rows.reduce((a,b)=>a+b.v,0)||1;return`<span class="lbl" style="margin-top:12px">${esc(T(lab))}</span>${rows.slice(0,5).map(r=>`<div class="bar2"><span>${esc(lab==='countries'?cName(r.k):r.k)}</span><i style="--w:${Math.round(r.v/tot*100)}%"></i><b>${Math.round(r.v/tot*100)}%</b></div>`).join('')}`};

function vStats(){const d=IG.get(),code=AI.tok();
 const head=`<div class="row wrap" style="margin-top:14px"><button class="btn sm" data-act="igRefresh" ${IG.busy?'disabled':''}>${IG.busy?esc(T('aiThinking')):'↻ '+esc(T('refresh'))}</button>${d?`<button class="btn gold sm" data-act="igKit">${esc(T('mediaKit'))}</button>`:''}<span class="sp"></span>${d?`<span class="help" style="margin:0">${esc(T('updated'))}: ${esc(fmtDay(ds(new Date(d.at))))}</span>`:''}</div>${IG.msg?`<div class="note">${esc(IG.msg)}</div>`:''}`;
 const setup=`<div class="card${d?'':' tile t-lilac'}"><span class="lbl">${esc(d?T('devCode'):T('stSetup'))}</span>${d?'':`<div class="help">${esc(T('stSetupHelp'))}</div>`}<div class="code" dir="ltr">${esc(code)}</div><button class="btn alt sm" data-act="igCode">${esc(T('copyCode'))}</button></div>`;
 if(!d)return head+setup;
 const c=igCalc(d),a=d.acct||{},g7=growth(7),g30=growth(30),sg=n=>n==null?'':`<span class="gr ${n<0?'dn':''}">${n>=0?'+':''}${nf(n)}</span>`;
 const top=(d.media||[]).slice().sort((x,y)=>((y.ins&&(y.ins.views||y.ins.reach))||0)-((x.ins&&(x.ins.views||x.ins.reach))||0)).slice(0,5);
 return head+`<div class="card tile t-butter"><span class="lbl" dir="ltr" style="text-align:start">@${esc(d.me.username||'')}</span><div class="bignum">${nf(c.f)}</div><div class="help" style="margin:0">${esc(T('followers'))} ${g7!=null?'· '+sg(g7)+' '+esc(T('vsWeek')):''} ${g30!=null?'· '+sg(g30)+' '+esc(T('vsMonth')):''}</div>
  <div class="kpis k3"><div><b>${nf(d.me.media_count)}</b><span>${esc(T('posts'))}</span></div><div><b>${nf(d.me.follows_count)}</b><span>${esc(T('following'))}</span></div><div><b>${pct(c.eng)}</b><span>${esc(T('engRate'))}</span></div></div></div>
 ${Object.keys(a).some(k=>k!=='error')?`<div class="card"><span class="lbl">${esc(T('last30'))}</span><div class="kpis">${[['reach','reach'],['views','views'],['accounts_engaged','engaged'],['total_interactions','interactions']].filter(x=>a[x[0]]!=null).map(x=>`<div><b>${nf(a[x[0]])}</b><span>${esc(T(x[1]))}</span></div>`).join('')}</div></div>`:''}
 <div class="card tile t-mint"><span class="lbl">${esc(T('avgPosts'))}</span><div class="kpis">${[[c.av,'avgViews',nf],[c.ar,'avgReach',nf],[c.eng,'engRate',pct],[c.save,'saveRate',pct]].filter(x=>x[0]!=null).map(x=>`<div><b>${x[2](x[0])}</b><span>${esc(T(x[1]))}</span></div>`).join('')}</div></div>
 <button class="btn gold wide" data-act="igAI">${esc(T('whatWorks'))}</button>
 <span class="lbl" style="margin-top:18px">${esc(T('topPosts'))}</span><div class="card">${top.map(m=>`<a class="tpost" href="${esc(m.permalink||'#')}" target="_blank" rel="noopener">${(m.thumbnail_url||m.media_url)?`<img src="${esc(m.thumbnail_url||m.media_url)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:'<span class="ph"></span>'}<div class="sp"><div class="cap" dir="auto">${esc(m.caption||'–')}</div><div class="help" style="margin:2px 0 0">${m.ins&&m.ins.views!=null?nf(m.ins.views)+' '+esc(T('views'))+' · ':''}${m.ins&&m.ins.reach!=null?nf(m.ins.reach)+' '+esc(T('reach'))+' · ':''}${nf(m.like_count)} ${esc(T('likes'))}${m.ins&&m.ins.saved!=null?' · '+nf(m.ins.saved)+' '+esc(T('saves')):''}</div></div></a>`).join('')}</div>
 <div class="card"><span class="lbl">${esc(T('audience'))}</span>${['country','city','age','gender'].some(k=>d.demo&&d.demo[k]&&d.demo[k].length)?bars(d.demo.country,'countries')+bars(d.demo.city,'cities')+bars(d.demo.age,'ages')+bars(d.demo.gender,'genders'):`<div class="help">${esc(T('noDemo'))}</div>`}</div>
 ${setup}`}

function kitText(){const d=IG.get();if(!d)return'';const c=igCalc(d),a=d.acct||{},dm=d.demo||{},ar=S.lang==='ar',top=(rows,f)=>(rows||[]).slice(0,3).map(r=>{const t=(rows.reduce((x,y)=>x+y.v,0))||1;return(f?f(r.k):r.k)+' '+Math.round(r.v/t*100)+'%'}).join(', ');
 const L1=[ar?`فيصل · @${d.me.username} · سيتي بوي`:`Faisal · @${d.me.username} · City Boi`,ar?'صانع محتوى أزياء رجالي، الرياض':'Men’s fashion creator, Riyadh','',
  `${ar?'المتابعين':'Followers'}: ${nf(c.f)}`,c.av!=null?`${ar?'متوسط مشاهدات البوست':'Avg views per post'}: ${nf(c.av)}`:'',c.ar!=null?`${ar?'متوسط الوصول':'Avg reach'}: ${nf(c.ar)}`:'',c.eng!=null?`${ar?'نسبة التفاعل':'Engagement rate'}: ${pct(c.eng)}`:'',
  a.reach!=null?`${ar?'الوصول آخر ٣٠ يوم':'Reach, last 30 days'}: ${nf(a.reach)}`:'',dm.country&&dm.country.length?`${ar?'أكثر الدول':'Top countries'}: ${top(dm.country,cName)}`:'',dm.city&&dm.city.length?`${ar?'أكثر المدن':'Top cities'}: ${top(dm.city)}`:'',
  dm.age&&dm.age.length?`${ar?'الأعمار':'Ages'}: ${top(dm.age)}`:'','',(ar?'الأرقام من انستقرام، بتاريخ ':'Numbers from Instagram, as of ')+fmtDay(ds(new Date(d.at)))];
 return L1.filter((x,i)=>x!==''||i===2||i===L1.length-2).join('\n').replace(/\n{3,}/g,'\n\n')}

/* hook into the Agencies tab, the pitch message and Home */
ASUBS.push(['stats','aStats']);
const _vAg=vAg;vAg=function(){if(asub!=='stats')return _vAg();const chips=ASUBS.map(x=>`<button class="chip${asub===x[0]?' on':''}" data-act="asub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('agencies'))}</div><h2>${esc(T('aStats'))}</h2></section><div class="chips sticky">${chips}</div>`+vStats()};
VIEWS.agencies=vAg;
const _pitchMsg=pitchMsg;pitchMsg=function(p){const t=_pitchMsg(p),d=IG.get();if(!d)return t;const c=igCalc(d);
 const line=S.lang==='ar'?`أرقامي: ${nf(c.f)} متابع${c.av!=null?'، متوسط '+nf(c.av)+' مشاهدة':''}${c.eng!=null?'، تفاعل '+pct(c.eng):''}. أقدر أرسل الميديا كت كامل.`:`My numbers: ${nf(c.f)} followers${c.av!=null?', '+nf(c.av)+' avg views':''}${c.eng!=null?', '+pct(c.eng)+' engagement':''}. Happy to send my full media kit.`;
 return t.replace('Happy to send my media kit and last-30-day stats.',line).replace('أقدر أرسل الميديا كت وأرقام آخر ٣٠ يوم.',line)};

Object.assign(A,{
 igRefresh(){IG.load(true)},
 igCode(){copyText(AI.tok())},
 igKit(){copyText(kitText());SAFE.toast(T('kitCopied'),'success')},
 async igAI(){const d=IG.get();if(!d)return;const run=aiOpen(T('whatWorks').replace('✦ ',''));
  const rows=(d.media||[]).map(m=>`- ${String(m.timestamp||'').slice(0,10)} ${m.media_product_type||m.media_type}: "${m.caption}" views ${m.ins.views??'?'} reach ${m.ins.reach??'?'} saves ${m.ins.saved??'?'} shares ${m.ins.shares??'?'} likes ${m.like_count??'?'} comments ${m.comments_count??'?'}`).join('\n');
  const user=who()+`\n\nHere are my last ${d.media.length} posts with their numbers (followers: ${d.me.followers_count}):\n${rows}\n\nWhat's working and what isn't? Give 3 bullets on patterns you can see in the numbers, then "Do more of:" with 3 bullets and "Next 3 posts:" with 3 concrete City Boi ideas. Only claim what the numbers show.`;
  try{const j=await AI.call('You are a data-minded content strategist. Be specific and honest; small samples are noisy, so say so when it matters.',user,{max:1000});aiFill(run,`<div class="aitext" dir="auto">${fmt(j.text)}</div><button class="btn wide" data-act="aiCopy">${esc(T('copy'))}</button>${foot(j)}`);AI.last=j.text}
  catch(e){const c=igCalc(d),top=(d.media||[]).slice().sort((x,y)=>((y.ins.views||y.ins.reach||0)-(x.ins.views||x.ins.reach||0)))[0];
   aiFill(run,fbNote(e)+`<ul class="ai-ul"><li>${esc(T('avgViews'))}: ${nf(c.av)} · ${esc(T('engRate'))}: ${pct(c.eng)}</li>${top?`<li>${esc(T('topPosts'))}: “${esc(top.caption)}”</li>`:''}<li>${esc(S.lang==='ar'?'شوف وش يجمع أفضل ٣ بوستات: الهوك، المكان، اللبس، الصوت. سوّ منها أكثر.':'Look at what your top 3 posts share: hook, place, outfit, sound. Do more of that.')}</li></ul>`)}}
});
/* load quietly once a day when the app opens */
setTimeout(()=>{const d=IG.get(),t=+(AI.ls('igtry')||0);if(AI.url()&&navigator.onLine!==false&&Date.now()-t>12*36e5&&(!d||Date.now()-d.at>12*36e5)){AI.ls('igtry',String(Date.now()));IG.load(false)}},2500);
