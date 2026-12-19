/* City Boi, Part 6: the ✦ Caption writer (English only).
   Writes 8 captions in the City Boi voice for a mood, and for a photo if you add one.
   The photo stays in memory only, is sent once to your own Worker, and is never saved.
   ★ saves a caption to S.stars (backed up and merged like every other list), and starred captions
   become examples the AI learns your taste from, together with your best real captions from My stats.
   Captions are English everywhere now: the Arabic switch in City Boi → Captions is gone. */

Object.assign(WORDS.en,{
 cwTitle:'✦ Caption writer',cwHelp:'Pick a mood above. Add the outfit photo if you like: it’s only used for this, never saved.',
 cwPhoto:'Add photo',cwAbout:'What’s the post? (optional)',cwAboutPh:'e.g. Loewe jacket, Via Riyadh at night',
 cwGo:'✦ Write 8 captions',cwMore:'↻ 8 more',cwStarred:'★ Starred',cwNoStars:'Tap ☆ on any caption you love. It lands here, and the writer learns from it.',
 cwToContent:'→ Content',cwStar:'Star',cwUnstar:'Remove star',cwStarredT:'Starred ★',cwUnstarred:'Star removed',cwReady:'Ready-made lines',
 cwSure:'Remove this star?',cwSureD:'It leaves your Starred list and the writer stops learning from it.',cwRemove:'Remove'
});
Object.assign(WORDS.ar,{
 cwTitle:'✦ كاتب الكابشنات',cwHelp:'اختر الجو فوق. وأضف صورة اللبس لو تبي: تُستخدم لهذا بس وما تنحفظ.',
 cwPhoto:'أضف صورة',cwAbout:'وش البوست؟ (اختياري)',cwAboutPh:'مثلاً: جاكيت لويفي، ڤيا الرياض بالليل',
 cwGo:'✦ اكتب ٨ كابشنات',cwMore:'↻ ٨ زيادة',cwStarred:'★ المفضلة',cwNoStars:'اضغط ☆ على أي كابشن يعجبك. ينضاف هنا، والكاتب يتعلم منه.',
 cwToContent:'← المحتوى',cwStar:'مفضلة',cwUnstar:'شيل النجمة',cwStarredT:'انضاف للمفضلة ★',cwUnstarred:'انشالت النجمة',cwReady:'كابشنات جاهزة',
 cwSure:'تشيل النجمة؟',cwSureD:'يطلع من المفضلة والكاتب يوقف يتعلم منه.',cwRemove:'شيل'
});

if(!Array.isArray(S.stars))S.stars=[];
const CW={img:'',about:'',res:null,busy:false,note:'',via:null};
try{const o=JSON.parse(localStorage.getItem(KEY+'.cwlast')||'null');if(o&&Array.isArray(o.res))CW.res=o.res}catch(e){}
const cwKeep=()=>{try{localStorage.setItem(KEY+'.cwlast',JSON.stringify({res:CW.res||[]}))}catch(e){}};
const starOf=t=>S.stars.find(s=>s.text===t);

/* Your best real captions from My stats: most saves first, then views. */
function cwBest(){let d=null;try{d=IG.get()}catch(e){}if(!d||!Array.isArray(d.media))return[];
 const sc=m=>{const i=m.ins||{};return(i.saved||0)*20+(i.shares||0)*20+(i.views||i.reach||0)};
 return d.media.filter(m=>m.caption&&String(m.caption).trim()).sort((a,b)=>sc(b)-sc(a)).slice(0,5)
  .map(m=>String(m.caption).split('\n')[0].replace(/#\S+/g,'').trim().slice(0,90)).filter(Boolean)}

function cwPrompt(avoid){const m=MOODS.find(x=>x[0]===mood),best=cwBest(),stars=S.stars.slice(0,15).map(s=>s.text);
 return who()+`\n\nWrite 8 Instagram captions for a "${m?m[1].en:mood}" post${CW.about?' about: '+CW.about:''}.${CW.img?' Look at the photo and write for that exact look (pieces, colours, mood), without describing it plainly.':''}
Rules: English only. 6 words or fewer each (one or two may go up to 9). City Boi voice: mysterious but fun, cheeky, a wink, never explains the outfit, never tries too hard. Mix the angles: mystery, flex, humour, city, brand play. At most one emoji in the whole set. No hashtags. Never invent views, followers or results.`+
 (stars.length?`\nCaptions I starred (my taste, match this energy but don't copy): ${stars.map(s=>'"'+s+'"').join(', ')}`:'')+
 (best.length?`\nMy real captions that did best on Instagram: ${best.map(s=>'"'+s+'"').join(', ')}`:'')+
 (avoid&&avoid.length?`\nDon't repeat these: ${avoid.map(s=>'"'+s+'"').join(', ')}`:'')+
 `\nReturn JSON only: {"captions":[{"t":"the caption","k":"2 to 4 search keywords, comma separated"}]}`}

function cwFallback(){const l=(CAPS[mood]&&CAPS[mood].en)||[];const o=l.map((t,i)=>l[(i+capSeed)%l.length]);capSeed+=3;return o.slice(0,8).map(t=>({t,k:''}))}

async function cwRun(more){if(CW.busy)return;CW.busy=true;CW.note='';CW.via=null;
 const avoid=more&&CW.res?CW.res.map(x=>x.t):[];render(1);
 try{const j=await AI.call('You write short Instagram captions for a Riyadh men’s fashion creator’s alter ego, City Boi. English only.',cwPrompt(avoid),{json:true,image:CW.img||'',max:900,en:true});
  const o=AI.json(j.text),list=o&&Array.isArray(o.captions)?o.captions:null;
  const clean=(list||[]).map(x=>typeof x==='string'?{t:x,k:''}:{t:String(x&&x.t||''),k:String(x&&x.k||'')}).map(x=>({t:x.t.replace(/^["“]|["”]$/g,'').trim(),k:x.k.trim()})).filter(x=>x.t&&x.t.length<=90).slice(0,8);
  if(!clean.length)throw new Error('down');
  CW.res=more&&CW.res?CW.res.concat(clean.filter(x=>!CW.res.some(y=>y.t===x.t))):clean;CW.via=j}
 catch(e){CW.note=AI.why(e);const fb=cwFallback();CW.res=more&&CW.res?CW.res.concat(fb.filter(x=>!CW.res.some(y=>y.t===x.t))):fb}
 finally{CW.busy=false;cwKeep();render(1)}}

const starBtn=t=>{const on=!!starOf(t);return`<button class="btn alt xs star${on?' on':''}" data-act="cwStar" data-v="${esc(t)}" aria-label="${esc(T(on?'cwUnstar':'cwStar'))}" aria-pressed="${on}">${on?'★':'☆'}</button>`};
const capRow=(t,k)=>`<div class="brow"><span class="sp capline" dir="ltr">${esc(t)}</span>${starBtn(t)}<button class="btn alt xs" data-act="capLineCopy" data-v="${esc(t)}">${esc(T('copy'))}</button><button class="btn alt xs" data-act="cwSend" data-v="${esc(t)}"${k?` data-k="${esc(k)}"`:''} aria-label="${esc(T('cwToContent'))}">＋</button></div>`;

function vCapWriter(){
 const ph=`<label class="photo cwph">${CW.img?`<img src="${CW.img}" alt="">`:`<span>＋ ${esc(T('cwPhoto'))}</span>`}<input type="file" accept="image/*" data-cwimg="1" hidden></label>`;
 const res=CW.res&&CW.res.length?`<div class="cwres">${CW.res.map(x=>capRow(x.t,x.k)).join('')}</div>
  <div class="row wrap" style="margin-top:10px"><button class="btn alt sm" data-act="cwMore" ${CW.busy?'disabled':''}>${esc(T('cwMore'))}</button></div>`:'';
 return `<div class="card tile t-butter cw"><span class="lbl">${esc(T('cwTitle'))}</span><div class="help" style="margin:0 0 10px">${esc(T('cwHelp'))}</div>
  <div class="row" style="align-items:flex-start;gap:12px">${ph}<div class="sp">${CW.img?`<button class="link" data-act="cwNoImg">✕ ${esc(T('del'))}</button>`:''}
   <label class="lbl" for="cwabout" style="margin-top:0">${esc(T('cwAbout'))}</label><input type="text" id="cwabout" value="${esc(CW.about)}" placeholder="${esc(T('cwAboutPh'))}" dir="ltr" autocomplete="off"></div></div>
  <button class="btn wide" data-act="cwGo" style="margin-top:12px" ${CW.busy?'disabled':''}>${CW.busy?`<span class="spark">✦</span> ${esc(T('aiThinking'))}`:esc(T('cwGo'))}</button>
  ${CW.note?`<div class="note" style="margin-top:10px">${esc(CW.note)}</div>`:''}${res}${CW.via&&!CW.busy?foot(CW.via):''}</div>`}

function vStars(){return `<div class="card"><span class="lbl">${esc(T('cwStarred'))} · ${S.stars.length}</span>${S.stars.length?S.stars.map(s=>`<div class="brow"><span class="sp capline" dir="ltr">${esc(s.text)}</span><button class="btn alt xs star on" data-act="cwUnstar" data-v="${s.id}" aria-label="${esc(T('cwUnstar'))}">★</button><button class="btn alt xs" data-act="capLineCopy" data-v="${esc(s.text)}">${esc(T('copy'))}</button><button class="btn alt xs" data-act="cwSend" data-v="${esc(s.text)}" aria-label="${esc(T('cwToContent'))}">＋</button></div>`).join(''):`<div class="help" style="margin:0">${esc(T('cwNoStars'))}</div>`}</div>`}

/* City Boi → Captions, English only: writer, mood chips, ready-made lines (now with ☆), hashtags, bios, starred. */
vBCaps=function(){const list=CAPS[mood].en,shown=list.map((c,i)=>list[(i+capSeed)%list.length]);
 return `<span class="lbl" style="margin-top:14px">${esc(T('mood'))}</span><div class="opts">${MOODS.map(m=>`<button class="chip sm${mood===m[0]?' on':''}" data-act="moodPick" data-v="${m[0]}">${esc(L(m[1]))}</button>`).join('')}</div>
 ${vCapWriter()}
 <div class="card"><span class="lbl">${esc(T('cwReady'))}</span>${shown.map(c=>capRow(c,'')).join('')}
  <button class="link" data-act="capShuffle">↻ ${esc(T('shuffle'))}</button></div>
 ${vStars()}
 <div class="card"><span class="lbl">${esc(T('tags'))}</span><div class="capt tags" dir="ltr">${esc(TAGS[mood])}</div><button class="btn alt sm" data-act="capLineCopy" data-v="${esc(TAGS[mood])}" style="margin-top:8px">${esc(T('copy'))}</button></div>
 <div class="card tile t-lilac"><span class="lbl">${esc(T('bio'))}</span>${BIOS.map(b=>`<div class="brow"><span class="sp" dir="ltr">${esc(b.en)}</span><button class="btn alt xs" data-act="capLineCopy" data-v="${esc(b.en)}">${esc(T('copy'))}</button></div>`).join('')}</div>
 ${promptBtn('captions')}`};

/* Content → Captions prompt: English only too. */
PROMPTS.captions=()=>who()+'\n\nWrite an Instagram caption for my post "'+(approvedTitles()[0]||'[post title]')+'". First line: a short City Boi line that also holds a searchable phrase (for example Riyadh fashion, men’s style Saudi). Then list the 4 to 6 keywords it targets, and 3 to 5 hashtags. Keep it under 40 words. English only.';

/* The photo: shrunk to 900px, kept in memory only. */
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.cwimg||!t.files||!t.files[0])return;
 const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  CW.img=c.toDataURL('image/jpeg',.8);render(1)};im.src=fr.result};fr.readAsDataURL(t.files[0])});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='cwabout')CW.about=e.target.value.slice(0,200)});

Object.assign(A,{
 cwGo(){const i=$('cwabout');if(i)CW.about=i.value.slice(0,200);cwRun(false)},
 cwMore(){cwRun(true)},
 cwNoImg(){CW.img='';render(1)},
 cwStar(v){const s=starOf(v);if(s){forget(S.stars,s.id);save();SAFE.toast(T('cwUnstarred'),'info')}
  else{S.stars.unshift({id:uid(),ts:now(),mod:now(),text:v,mood});save();SAFE.toast(T('cwStarredT'),'success')}render(1)},
 async cwUnstar(v){if(await SAFE.ask(T('cwSure'),T('cwSureD'),T('cwRemove'))){forget(S.stars,v);save();render(1)}},
 cwSend(v,e){const b=e&&e.target&&e.target.closest?e.target.closest('[data-act]'):null,k=b&&b.dataset.k||'';add('captions',{video:CW.about||'',text:v,keywords:k,tags:TAGS[mood]||'',status:'draft'});SAFE.toast(T('savedCap'),'success')}
});
