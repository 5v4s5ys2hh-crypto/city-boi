/* City Boi, Part 6: the ✦ Caption writer (English only).
   Writes 8 captions in the City Boi voice for a mood, and for a photo if you add one.
   The photo stays in memory only, is sent once to your own Worker, and is never saved.
   ★ saves a caption to S.stars (backed up and merged like every other list), and starred captions
   become examples the AI learns your taste from, together with your best real captions from My stats.
   Captions are English everywhere now: the Arabic switch in City Boi → Captions is gone. */

Object.assign(WORDS.en,{
 cwTitle:'✦ Caption writer',cwHelp:'Pick a mood above. Add the outfit photo if you like: it’s only used for this, never saved.',
 cwPhoto:'Add photo',cwAbout:'What’s the post? (optional)',cwAboutPh:'e.g. Loewe jacket, Via Riyadh at night',
 cwGo:'✦ Write new captions',cwMore:'↻ 8 more',cwStarred:'★ Starred',cwNoStars:'Tap ☆ on any caption you love. It lands here, and the writer learns from it.',
 cwToContent:'→ Content',cwStar:'Star',cwUnstar:'Remove star',cwStarredT:'Starred ★',cwUnstarred:'Star removed',cwReady:'Ready-made lines',
 cwSure:'Remove this star?',cwSureD:'It leaves your Starred list and the writer stops learning from it.',cwRemove:'Remove'
});
Object.assign(WORDS.ar,{
 cwTitle:'✦ كاتب الكابشنات',cwHelp:'اختر الجو فوق. وأضف صورة اللبس لو تبي: تُستخدم لهذا بس وما تنحفظ.',
 cwPhoto:'أضف صورة',cwAbout:'وش البوست؟ (اختياري)',cwAboutPh:'مثلاً: جاكيت لويفي، ڤيا الرياض بالليل',
 cwGo:'✦ اكتب كابشنات جديدة',cwMore:'↻ ٨ زيادة',cwStarred:'★ المفضلة',cwNoStars:'اضغط ☆ على أي كابشن يعجبك. ينضاف هنا، والكاتب يتعلم منه.',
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

/* ---------- v6.2: a better writer ----------
   1. Never repeats what you've used: your real captions (from who(), your Instagram posts, Content → Captions,
      the ones you tap "✓ Used") go on a "never use or reword" list, and the app also drops near-copies itself.
   2. Asks for 16 across named angles and keeps the best 8, spread across angles.
   3. Tweak chips steer the next batch; 👎 "Not me" hides a line and teaches the writer to avoid that style.
   4. A fuller picture of City Boi, from everything Faisal has shared. */
Object.assign(WORDS.en,{cwNo:'Not me',cwUsed:'Used it',cwNoT:'Hidden. The writer will avoid lines like this.',cwUsedT:'Marked as used. It won’t come back.',
 twShort:'Shorter',twFun:'Funnier',twMyst:'More mysterious',twBrand:'Brand-led',twCity:'More Riyadh',
 anMystery:'mystery',anFlex:'flex',anHumour:'humour',anCity:'city',anBrand:'brand',anOne:'one word',anQ:'question',anTwo:'two-liner',cwHidden:'hidden or used',cwUndo:'Show again'});
Object.assign(WORDS.ar,{cwNo:'مو أنا',cwUsed:'استخدمته',cwNoT:'انخفى. الكاتب بيتجنب هالنوع.',cwUsedT:'انحفظ إنه مستخدم. ما يرجع.',
 twShort:'أقصر',twFun:'أظرف',twMyst:'غموض أكثر',twBrand:'على الماركة',twCity:'رياض أكثر',
 anMystery:'غموض',anFlex:'فلكس',anHumour:'ضحك',anCity:'مدينة',anBrand:'ماركة',anOne:'كلمة وحدة',anQ:'سؤال',anTwo:'سطرين',cwHidden:'مخفي أو مستخدم',cwUndo:'رجّعه'});
if(!Array.isArray(S.capNo))S.capNo=[];
const ANGLES=['mystery','flex','humour','city','brand','one','q','two'];
const ANK={mystery:'anMystery',flex:'anFlex',humour:'anHumour',city:'anCity',brand:'anBrand',one:'anOne',q:'anQ',two:'anTwo'};
const TWEAKS=[['short','twShort','Make them even shorter: most 1 to 4 words.'],['fun','twFun','Make them funnier and more cheeky, a real laugh.'],['myst','twMyst','Lean harder into mystery: say less, imply more.'],['brand','twBrand','Lean on brand wordplay (Miu Miu, Loewe, Prada and whatever is in the photo), never a plain brand name.'],['city','twCity','Lean on Riyadh and +966: places, nights, the city as a stage.']];
CW.tw='';try{CW.tw=localStorage.getItem(KEY+'.cwtw')||''}catch(e){}
/* captions he really posted: these came from his own Instagram (they also sit in the ready-made lists) */
const MY_REAL=['Who is he ?!','Miu miu boi','+966 hot n fun','Our Uber is outside','Prada but make it Miumiu','How much Loewe is too much Loewe','Fresh of the runway','+966 fashion week diary','Too hot to handle','Slow morning before the runway'];
const norm=t=>String(t||'').toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9+\u0600-\u06ff]+/g,' ').trim();
const bigr=t=>{const x=norm(t).replace(/ /g,''),o=new Set();for(let i=0;i<x.length-1;i++)o.add(x.slice(i,i+2));return o};
function near(a,b){const A=norm(a),B=norm(b);if(!A||!B)return false;if(A===B)return true;
 if(A.length>5&&B.length>5&&(A.includes(B)||B.includes(A)))return true;
 const wa=new Set(A.split(' ')),wb=new Set(B.split(' ')),iw=[...wa].filter(x=>wb.has(x)).length;if(iw/Math.max(1,new Set([...wa,...wb]).size)>=.6&&iw>=2)return true;
 const ba=bigr(A),bb=bigr(B),ib=[...ba].filter(x=>bb.has(x)).length;return ba.size&&bb.size&&2*ib/(ba.size+bb.size)>=.78}
/* everything that counts as already used */
function cwUsedList(){const out=[...MY_REAL];
 try{const d=IG.get();(d&&d.media||[]).forEach(m=>{const l=String(m.caption||'').split('\n')[0].replace(/#\S+/g,'').trim();if(l)out.push(l.slice(0,120))})}catch(e){}
 (S.captions||[]).forEach(c=>{if(c.text&&c.status!=='draft')out.push(String(c.text).split('\n')[0].slice(0,120))});
 S.capNo.filter(x=>x.kind==='used').forEach(x=>out.push(x.text));
 return[...new Set(out.filter(Boolean))]}
const cwBlocked=t=>cwUsedList().some(u=>near(t,u))||S.capNo.some(x=>near(t,x.text));
const VOICE=`Who City Boi is: Faisal’s alter ego. He owns every city he walks into, Riyadh first. Mysterious but fun, confident without trying, never explains the outfit, always leaves with a wink. He’s the guy everyone asks about after he’s left the room.
His world: Riyadh nights, rooftops, cafés, malls, Riyadh Season, fashion events, +966, Ubers waiting outside, travel. Pieces: Miu Miu (caps, a cowboy hat, playful luxury), Loewe, Prada, statement shades, big relaxed fits, white tee and denim, thobe with shades on thobe days. Colours: Deep Autumn (espresso, olive, rust, burgundy, mustard, ink navy) with a powder-blue accent.
His voice: very short English lines, lowercase or sentence case, cheeky, a little smug in a funny way, inside-joke energy, brand wordplay instead of brand names, the city as his stage. Never cringe, never motivational quotes, never "slay", never explains the joke, no clichés like "living my best life", "outfit of the day", "serving looks".`;
function cwPrompt(avoid){const m=MOODS.find(x=>x[0]===mood),stars=S.stars.slice(0,15).map(s=>s.text),used=cwUsedList().slice(0,60),no=S.capNo.filter(x=>x.kind==='no').slice(0,20).map(x=>x.text),tw=TWEAKS.find(x=>x[0]===CW.tw);
 return who().replace(/Real captions of mine:.*?(?= Never invent)/,'')+`\n\n${VOICE}\n\nWrite 16 Instagram captions for a "${m?m[1].en:mood}" post${CW.about?' about: '+CW.about:''}.${CW.img?' Look at the photo and write for that exact look (pieces, colours, place, mood) without describing it plainly.':''}
Spread them across these angles, 2 each: mystery, flex, humour, city, brand (wordplay), one (a single word or two), q (a short question), two (a two-line caption with a line break).
Rules: English only. 6 words or fewer per line (two-liners: two short lines). Every caption must be new: different words, different structure. At most one emoji in the whole set. No hashtags. Never invent views, followers or results.`+
 (tw?`\nThis time: ${tw[2]}`:'')+
 (stars.length?`\nCaptions I starred (my taste: match this energy, never repeat them): ${stars.map(s=>'"'+s+'"').join(', ')}`:'')+
 (used.length?`\nI've ALREADY USED these. Never use them, never reword them, never reuse their key phrases: ${used.map(s=>'"'+s+'"').join(', ')}`:'')+
 (no.length?`\nI disliked these, avoid this style: ${no.map(s=>'"'+s+'"').join(', ')}`:'')+
 (avoid&&avoid.length?`\nAlso not these (already shown): ${avoid.map(s=>'"'+s+'"').join(', ')}`:'')+
 `\nReturn JSON only: {"captions":[{"t":"the caption","a":"angle","k":"2 to 4 search keywords, comma separated"}]}`}

function cwFallback(){const l=((CAPS[mood]&&CAPS[mood].en)||[]).filter(t=>!cwBlocked(t)&&!starOf(t));const o=l.map((t,i)=>l[(i+capSeed)%l.length]);capSeed+=3;return o.slice(0,8).map(t=>({t,k:'',a:''}))}

/* keep the best 8, spread across angles, with no near-copies of anything used, hidden, starred or already shown */
function cwPick(list,shown){const out=[],seen=[...(shown||[])];
 const ok=x=>x.t&&x.t.length<=90&&!cwBlocked(x.t)&&!S.stars.some(s=>near(x.t,s.text))&&!seen.some(y=>near(x.t,y))&&!out.some(y=>near(x.t,y.t));
 const by={};list.forEach(x=>{(by[x.a]=by[x.a]||[]).push(x)});const keys=Object.keys(by);
 for(let r=0;out.length<8&&r<4;r++)for(const k of keys){const x=(by[k]||[])[r];if(x&&ok(x)&&out.length<8)out.push(x)}
 return out}

async function cwRun(more){if(CW.busy)return;CW.busy=true;CW.note='';CW.via=null;
 const shown=more&&CW.res?CW.res.map(x=>x.t):[];render(1);
 const ask=async extra=>{const j=await AI.call('You write short Instagram captions for a Riyadh men’s fashion creator’s alter ego, City Boi. English only. Original lines only.',cwPrompt(shown.concat(extra||[])),{json:true,image:CW.img||'',max:1400,en:true,task:'cap',prefer:CW.force||undefined});
  const o=AI.json(j.text),list=o&&Array.isArray(o.captions)?o.captions:[];
  return{j,list:list.map(x=>typeof x==='string'?{t:x,k:'',a:''}:{t:String(x&&x.t||''),k:String(x&&x.k||''),a:String(x&&x.a||'').toLowerCase()}).map(x=>({t:x.t.replace(/^["“]|["”]$/g,'').replace(/\\n/g,'\n').trim(),k:x.k.trim(),a:ANGLES.includes(x.a)?x.a:''}))}};
 try{let{j,list}=await ask();let pick=cwPick(list,shown);
  if(pick.length<6){const r2=await ask(list.map(x=>x.t));j=r2.j;pick=cwPick(pick.concat(r2.list),shown)}  // one more try if too many were near-copies
  if(!pick.length)throw new Error('down');
  CW.res=more&&CW.res?CW.res.concat(pick):pick;CW.via=j}
 catch(e){CW.note=AI.why(e)+(AI.reason(e)?' '+AI.reason(e):'')+' '+T('rxNote');const fb=cwFallback();CW.res=more&&CW.res?CW.res.concat(fb.filter(x=>!CW.res.some(y=>y.t===x.t))):fb}
 finally{CW.busy=false;cwKeep();render(1)}}

const starBtn=t=>{const on=!!starOf(t);return`<button class="btn alt xs star${on?' on':''}" data-act="cwStar" data-v="${esc(t)}" aria-label="${esc(T(on?'cwUnstar':'cwStar'))}" aria-pressed="${on}">${on?'★':'☆'}</button>`};
const capRow=(t,k,a,opt)=>`<div class="brow cwrow"><div class="sp"><span class="capline" dir="ltr" style="white-space:pre-line">${esc(t)}</span>${a&&ANK[a]?` <span class="atag">${esc(T(ANK[a]))}</span>`:''}
 <div class="pa">${starBtn(t)}<button class="btn alt xs" data-act="capLineCopy" data-v="${esc(t)}">${esc(T('copy'))}</button><button class="btn alt xs" data-act="cwSend" data-v="${esc(t)}"${k?` data-k="${esc(k)}"`:''} aria-label="${esc(T('cwToContent'))}">＋</button>${opt===false?'':`<button class="btn alt xs" data-act="cwUsedIt" data-v="${esc(t)}">✓ ${esc(T('cwUsed'))}</button><button class="btn alt xs" data-act="cwNoMe" data-v="${esc(t)}" aria-label="${esc(T('cwNo'))}">👎</button>`}</div></div></div>`;

function vCapWriter(){
 const ph=`<label class="photo cwph">${CW.img?`<img src="${CW.img}" alt="">`:`<span>＋ ${esc(T('cwPhoto'))}</span>`}<input type="file" accept="image/*" data-cwimg="1" hidden></label>`;
 const live=(CW.res||[]).filter(x=>!S.capNo.some(n=>n.text===x.t));
 const res=live.length?`<div class="cwres">${live.map(x=>capRow(x.t,x.k,x.a)).join('')}</div>
  <div class="row wrap" style="margin-top:10px"><button class="btn alt sm" data-act="cwMore" ${CW.busy?'disabled':''}>${esc(T('cwMore'))}</button></div>`:'';
 const tw=`<div class="opts" style="margin-top:10px">${TWEAKS.map(x=>`<button class="chip sm${CW.tw===x[0]?' on':''}" data-act="cwTw" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('')}</div>`;
 return `<div class="card tile t-butter cw"><span class="lbl">${esc(T('cwTitle'))}</span><div class="help" style="margin:0 0 10px">${esc(T('cwHelp'))}</div>
  <div class="row" style="align-items:flex-start;gap:12px">${ph}<div class="sp">${CW.img?`<button class="link" data-act="cwNoImg">✕ ${esc(T('del'))}</button>`:''}
   <label class="lbl" for="cwabout" style="margin-top:0">${esc(T('cwAbout'))}</label><input type="text" id="cwabout" value="${esc(CW.about)}" placeholder="${esc(T('cwAboutPh'))}" dir="ltr" autocomplete="off"></div></div>
  ${tw}<button class="btn wide" data-act="cwGo" style="margin-top:12px" ${CW.busy?'disabled':''}>${CW.busy?`<span class="spark">✦</span> ${esc(T('aiThinking'))}`:esc(T('cwGo'))}</button>
  ${CW.note?`<div class="note" style="margin-top:10px">${esc(CW.note)}</div>`:''}${res}${CW.via&&!CW.busy?foot(CW.via):''}</div>`}

function vStars(){return `<div class="card"><span class="lbl">${esc(T('cwStarred'))} · ${S.stars.length}</span>${S.stars.length?S.stars.map(s=>`<div class="brow"><span class="sp capline" dir="ltr">${esc(s.text)}</span><button class="btn alt xs star on" data-act="cwUnstar" data-v="${s.id}" aria-label="${esc(T('cwUnstar'))}">★</button><button class="btn alt xs" data-act="capLineCopy" data-v="${esc(s.text)}">${esc(T('copy'))}</button><button class="btn alt xs" data-act="cwSend" data-v="${esc(s.text)}" aria-label="${esc(T('cwToContent'))}">＋</button></div>`).join(''):`<div class="help" style="margin:0">${esc(T('cwNoStars'))}</div>`}</div>`}

/* City Boi → Captions, English only: writer, mood chips, ready-made lines (now with ☆), hashtags, bios, starred. */
vBCaps=function(){const hid=S.capNo;const list=CAPS[mood].en,shown=list.map((c,i)=>list[(i+capSeed)%list.length]);
 return `<span class="lbl" style="margin-top:14px">${esc(T('mood'))}</span><div class="opts">${MOODS.map(m=>`<button class="chip sm${mood===m[0]?' on':''}" data-act="moodPick" data-v="${m[0]}">${esc(L(m[1]))}</button>`).join('')}</div>
 ${vCapWriter()}
 <div class="card"><span class="lbl">${esc(T('cwReady'))}</span>${shown.filter(c=>!cwBlocked(c)).map(c=>capRow(c,'')).join('')}
  <button class="link" data-act="capShuffle">↻ ${esc(T('shuffle'))}</button></div>
 ${vStars()}
 <div class="card"><span class="lbl">${esc(T('tags'))}</span><div class="capt tags" dir="ltr">${esc(TAGS[mood])}</div><button class="btn alt sm" data-act="capLineCopy" data-v="${esc(TAGS[mood])}" style="margin-top:8px">${esc(T('copy'))}</button></div>
 <div class="card tile t-lilac"><span class="lbl">${esc(T('bio'))}</span>${BIOS.map(b=>`<div class="brow"><span class="sp" dir="ltr">${esc(b.en)}</span><button class="btn alt xs" data-act="capLineCopy" data-v="${esc(b.en)}">${esc(T('copy'))}</button></div>`).join('')}</div>
 ${hid.length?`<details class="card"><summary class="st">${esc(T('cwHidden'))} · ${hid.length}</summary>${hid.map(x=>`<div class="brow"><span class="sp capline" dir="ltr">${x.kind==='used'?'✓':'👎'} ${esc(x.text)}</span><button class="btn alt xs" data-act="cwUnhide" data-v="${x.id}">${esc(T('cwUndo'))}</button></div>`).join('')}</details>`:''}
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
 cwTw(v){CW.tw=CW.tw===v?'':v;try{localStorage.setItem(KEY+'.cwtw',CW.tw)}catch(e){}render(1)},
 cwNoMe(v){if(!S.capNo.some(x=>x.text===v))S.capNo.unshift({id:uid(),ts:now(),mod:now(),text:v,kind:'no'});const s=starOf(v);if(s)forget(S.stars,s.id);save();SAFE.toast(T('cwNoT'),'info');render(1)},
 cwUsedIt(v){if(!S.capNo.some(x=>x.text===v))S.capNo.unshift({id:uid(),ts:now(),mod:now(),text:v,kind:'used'});save();SAFE.toast(T('cwUsedT'),'success');render(1)},
 cwUnhide(v){forget(S.capNo,v);save();render(1)},
 cwStar(v){const s=starOf(v);if(s){forget(S.stars,s.id);save();SAFE.toast(T('cwUnstarred'),'info')}
  else{S.stars.unshift({id:uid(),ts:now(),mod:now(),text:v,mood});save();SAFE.toast(T('cwStarredT'),'success')}render(1)},
 async cwUnstar(v){if(await SAFE.ask(T('cwSure'),T('cwSureD'),T('cwRemove'))){forget(S.stars,v);save();render(1)}},
 cwSend(v,e){const b=e&&e.target&&e.target.closest?e.target.closest('[data-act]'):null,k=b&&b.dataset.k||'';add('captions',{video:CW.about||'',text:v,keywords:k,tags:TAGS[mood]||'',status:'draft'});SAFE.toast(T('savedCap'),'success')}
});

/* ---------- v6.5: captions that always renew, and learn your taste ----------
   REMIX makes fresh City Boi lines on the phone, with no AI, from templates and word banks.
   It scores every candidate against what you starred (words, length, angle) and what you 👎'd,
   so the more you star, the more it leans your way. The AI prompt also gets more stars and dislikes,
   and your real captions as voice examples (never to repeat). */
const CBX={
 city:['Riyadh','Jeddah','Dubai','Paris','Milan','London','Doha'],area:['+966','Olaya','Diriyah','KAFD','Via Riyadh','Boulevard','Tahlia'],
 place:['the rooftop','the café','the lobby','the gallery','the valet','the front row','the after-party','the terrace'],
 thing:['questions','compliments','receipts','the camera','the dessert','the guest list','the rumours','the paparazzi'],
 colour:['espresso','olive','rust','burgundy','mustard','navy','powder blue'],when:['Tuesday','Thursday night','a weekday','Friday','2am','golden hour'],
 one:['Unbothered.','Noted.','Rumoured.','Off-duty.','Elsewhere.','Seen.','Spotted.','Allegedly.','Obviously.','Booked.','Wink.','Plot twist.','Main character.','Low-key.','Next.'],
 pun:['Loewe-key iconic','Miu Miu-sing','Prada myself','Pradamonium','Loewe and behold','Miu-sic to my ears','Shades of Prada','Loewe expectations']};
const CBT=[
 ['mystery','Ask {city} about me.'],['mystery','Left before the {thing}.'],['mystery','You didn’t see me.'],['mystery','{Place}, then gone.'],['mystery','Who let him in?'],['mystery','Rumour has it: {city}.'],['mystery','Say less, {area}.'],
 ['flex','{Pun} on a {when}.'],['flex','Shades on. {city} off.'],['flex','Main character, {area}.'],['flex','Fit checked. {city} confirmed.'],['flex','Dressed for {city}, stayed in {area}.'],['flex','{Colour} season, my rules.'],
 ['humour','My outfit has a waitlist.'],['humour','Here for {the thing}.'],['humour','Overdressed for {place}. Again.'],['humour','Came for {the thing}, stayed.'],['humour','{city} wasn’t ready. Neither was I.'],
 ['city','{city}, keep up.'],['city','{area} and unbothered.'],['city','{area} nights, {colour} fits.'],['city','Somewhere between {city} and {area}.'],['city','{city} looks good on me.'],
 ['brand','{Pun}.'],['brand','{Pun}, obviously.'],['brand','Miu Miu, me me.'],
 ['one','{one}'],['one','{one}'],
 ['q','Who’s asking?'],['q','{city} or {city2}?'],['q','Too much {colour}?'],['q','Seen him at {place}?'],['q','Coffee or {place}?'],
 ['two','{city} called.\nI answered.'],['two','Shades stay on.\n{area} stays watching.'],['two','No caption.\nJust {colour}.'],['two','Left early.\n{city} talked.'],['two','{Pun}.\n{one}']];
const rxPick=(a,r)=>a[Math.floor(r()*a.length)];
function rxRand(seed){let x=seed>>>0||1;return()=>{x^=x<<13;x^=x>>>17;x^=x<<5;return((x>>>0)%1e6)/1e6}}
function rxFill(t,r){const c=rxPick(CBX.city,r);let c2=rxPick(CBX.city,r);if(c2===c)c2=CBX.city[(CBX.city.indexOf(c)+1)%CBX.city.length];
 const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
 return t.replace('{city2}',c2).replace(/\{city\}/g,c).replace('{area}',rxPick(CBX.area,r)).replace('{Place}',cap(rxPick(CBX.place,r))).replace('{place}',rxPick(CBX.place,r))
  .replace('{the thing}',rxPick(CBX.thing,r)).replace('{thing}',rxPick(CBX.thing,r)).replace('{Colour}',cap(rxPick(CBX.colour,r))).replace('{colour}',rxPick(CBX.colour,r))
  .replace('{when}',rxPick(CBX.when,r)).replace('{Pun}',rxPick(CBX.pun,r)).replace('{one}',rxPick(CBX.one,r))}
/* taste: words and angles you starred count up, words you disliked count down */
function rxTaste(){const w={},a={},len=[];
 S.stars.forEach(s=>{norm(s.text).split(' ').forEach(x=>{if(x.length>2)w[x]=(w[x]||0)+2});len.push(norm(s.text).split(' ').length);if(s.a)a[s.a]=(a[s.a]||0)+1});
 S.capNo.filter(x=>x.kind==='no').forEach(s=>norm(s.text).split(' ').forEach(x=>{if(x.length>2)w[x]=(w[x]||0)-2}));
 return{w,a,len:len.length?len.reduce((x,y)=>x+y,0)/len.length:4}}
function remix(n,shown){const r=rxRand(Date.now()^Math.floor(Math.random()*1e9)),tz=rxTaste(),out=[],seen=[...(shown||[])];
 const cand=[];for(let i=0;i<160;i++){const [a,t]=rxPick(CBT,r),c=rxFill(t,r);
  const ws=norm(c).split(' ');let sc=r()*2+(tz.a[a]||0)*1.5-Math.abs(ws.length-tz.len)*.4;ws.forEach(x=>sc+=(tz.w[x]||0)*.6);cand.push({t:c,a,k:'',sc})}
 cand.sort((x,y)=>y.sc-x.sc);const per={};
 for(const x of cand){if(out.length>=n)break;if((per[x.a]||0)>=2)continue;if(cwBlocked(x.t)||starOf(x.t)||S.stars.some(s=>near(x.t,s.text))||seen.some(y=>near(x.t,y))||out.some(y=>near(x.t,y.t)))continue;out.push(x);per[x.a]=(per[x.a]||0)+1}
 return out.map(({t,a,k})=>({t,a,k}))}
cwFallback=function(){const fixed=((CAPS[mood]&&CAPS[mood].en)||[]).filter(t=>!cwBlocked(t)&&!starOf(t)).map(t=>({t,k:'',a:''}));
 const shown=(CW.res||[]).map(x=>x.t);const o=remix(6,shown);capSeed+=3;return o.concat(fixed.filter(x=>!shown.includes(x.t)).slice(capSeed%Math.max(1,fixed.length)).slice(0,2))};

Object.assign(WORDS.en,{rxNote:'Fresh lines made on your phone from your taste (no AI). Star the ones you like, and 👎 the rest: it learns either way.',rxFresh:'Fresh from your taste'});
Object.assign(WORDS.ar,{rxNote:'كابشنات جديدة انسوّت في جوالك من ذوقك (بدون ذكاء). نجّم اللي يعجبك و👎 الباقي: يتعلم بالحالتين.',rxFresh:'جديدة من ذوقك'});

/* the AI prompt: more stars, more dislikes, and your real captions as voice examples */
{const _p=cwPrompt;cwPrompt=function(avoid){const base=_p(avoid),i=base.lastIndexOf('\nReturn JSON only:');
 const more=S.stars.slice(15,40).map(s=>'"'+s.text+'"'),no=S.capNo.filter(x=>x.kind==='no').slice(20,40).map(x=>'"'+x.text+'"');
 const add=`\nMy real captions show my voice (match the vibe, NEVER reuse them or their phrases): ${MY_REAL.map(s=>'"'+s+'"').join(', ')}`+(more.length?`\nMore captions I starred: ${more.join(', ')}`:'')+(no.length?`\nMore I disliked: ${no.join(', ')}`:'')+
  (S.stars.length>=5?`\nI have starred ${S.stars.length} captions: study what they share (length, angle, words) and write more like that.`:'');
 return i<0?base+add:base.slice(0,i)+add+base.slice(i)}}

/* remember the angle when you star, so the remixer learns which angles you like */
{const _s=A.cwStar;A.cwStar=function(v,e){_s.call(A,v,e);const s=starOf(v);if(s&&!s.a){const x=(CW.res||[]).concat(CBR.list).find(y=>y.t===v);if(x&&x.a){s.a=x.a;touch(s);save()}}}}

/* when the AI fails, say why and show fresh remixed lines */
const CBR={list:[]};
/* ready-made card: 4 fixed lines + 4 fresh remixed ones, new on every ↻ */
{const _v=vBCaps;vBCaps=function(){if(!CBR.list.length||CBR.mood!==mood||CBR.seed!==capSeed){CBR.list=remix(4,[]);CBR.mood=mood;CBR.seed=capSeed}
 let h=_v();const at=h.indexOf('<button class="link" data-act="capShuffle">');
 if(at>=0)h=h.slice(0,at)+`<span class="lbl" style="margin-top:12px">✦ ${esc(T('rxFresh'))}</span>${CBR.list.filter(x=>!cwBlocked(x.t)&&!S.capNo.some(n=>n.text===x.t)).map(x=>capRow(x.t,'',x.a)).join('')}`+h.slice(at);return h}}
