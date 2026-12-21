/* City Boi, Caption bank (v6.6): 10,000 City Boi captions, made on the phone from templates and word banks.
   Nothing is stored except what you star (S.stars) or hide (S.capNo), so it costs no space and no backup size.
   The list is sorted by your taste: words, lengths and angles you starred go up, what you 👎'd goes down,
   and anything you've posted, used, hidden or starred is skipped. */
const BK={
 city:['Riyadh','Jeddah','Dubai','Paris','Milan','London','Doha','Kuwait','Beirut','Tokyo','Seoul','New York'],
 area:['+966','Olaya','Diriyah','KAFD','Via Riyadh','Boulevard','Tahlia','Al Ula','Hittin','JLT'],
 place:['the rooftop','the café','the lobby','the gallery','the valet','the front row','the after-party','the terrace','the boutique','the airport','the dinner table','the pop-up'],
 thing:['questions','compliments','receipts','the camera','dessert','the guest list','the rumours','the paparazzi','the group chat','the photos','the drama','the coffee'],
 colour:['espresso','olive','rust','burgundy','mustard','navy','powder blue','chocolate','camel','forest green'],
 when:['on a Tuesday','on Thursday night','on a weekday','on a Friday','at 2am','at golden hour','on a Sunday','for no reason'],
 piece:['the cap','the cowboy hat','the shades','the jacket','the white tee','the thobe','the denim','the loafers','the watch','the coat'],
 item:['cap','cowboy hat','scarf','jacket','tee','thobe','blazer','bag','watch','coat'],
 pun:['Loewe-key iconic','Miu Miu-sing','Prada myself','Pradamonium','Loewe and behold','Miu-sic to my ears','Shades of Prada','Loewe expectations','Prada-dise found','Loewe and steady','Miu Miu, me me','Prada and joy'],
 one:['Unbothered.','Noted.','Rumoured.','Off-duty.','Elsewhere.','Seen.','Spotted.','Allegedly.','Obviously.','Booked.','Wink.','Plot twist.','Main character.','Low-key.','Next.','Classified.','Iconic, apparently.','Respectfully.','Again.','Busy.']};
const BKT=[
 ['mystery','Ask {city} about me.'],['mystery','Left before the {thing}.'],['mystery','{Place}, then gone.'],['mystery','Rumour has it: {city}.'],['mystery','Say less, {area}.'],['mystery','Last seen: {place}.'],['mystery','Ask {place}.'],['mystery','{city} knows. {city2} guesses.'],['mystery','Not telling {city}.'],['mystery','Was in {city}. Allegedly.'],['mystery','{Piece} did the talking.'],['mystery','No comment, {area}.'],
 ['flex','{Pun} {when}.'],['flex','Shades on. {city} off.'],['flex','Main character, {area}.'],['flex','Fit checked. {city} confirmed.'],['flex','Dressed for {city}, stayed in {area}.'],['flex','{Colour} season, my rules.'],['flex','{Piece}, {colour}, done.'],['flex','{city} dress code: me.'],['flex','Head to toe {colour}.'],['flex','{Colour} {when}.'],['flex','Still in {piece}, {city}.'],
 ['humour','My outfit has a waitlist.'],['humour','Here for {thing}.'],['humour','Overdressed for {place}. Again.'],['humour','Came for {thing}, stayed.'],['humour','{city} wasn’t ready. Neither was I.'],['humour','{Piece} had plans. I followed.'],['humour','Too much {colour}? Impossible.'],['humour','Dressed up for {place}.'],['humour','{Thing} can wait.'],['humour','Fashionably late to {place}.'],
 ['city','{city}, keep up.'],['city','{area} and unbothered.'],['city','{area} nights, {colour} fits.'],['city','Somewhere between {city} and {area}.'],['city','{city} looks good on me.'],['city','{area} {when}.'],['city','From {area} to {city}.'],['city','{city} in {colour}.'],['city','{area}, but make it {colour}.'],
 ['brand','{Pun}.'],['brand','{Pun}, obviously.'],['brand','{Pun} in {city}.'],['brand','{Pun}, {area} edition.'],
 ['one','{one}'],
 ['q','Who’s asking?'],['q','{city} or {city2}?'],['q','Too much {colour}?'],['q','Seen him at {place}?'],['q','Coffee or {place}?'],['q','With {piece} or without?'],['q','{city} in {colour}, yes or no?'],['q','Who wore {colour} better?'],['q','{area} again?'],
 ['two','{city} called.\nI answered.'],['two','Shades stay on.\n{area} stays watching.'],['two','No caption.\nJust {colour}.'],['two','Left early.\n{city} talked.'],['two','{Pun}.\n{one}'],['two','{Piece} on.\n{city} off.'],['two','{Colour} today.\n{one}'],['two','{area} said hi.\nI said bye.'],['two','Out in {city}.\nBack {when}.'],
 ['mystery','{Place} {when}. Then nothing.'],['mystery','Spotted in {city}, {colour} again.'],['mystery','The {item} knows. I don’t talk.'],
 ['flex','{Colour} {item}, {city} approved.'],['flex','{Colour} {item}, {when}.'],['flex','Wore the {colour} {item}. Obviously.'],
 ['humour','{Pun}, sorry {city}.'],['humour','My {item} has fans in {city}.'],['humour','{city} asked about the {item}.'],['humour','Blame the {item}.'],
 ['city','{city} today, {city2} tomorrow.'],['city','{area}, {colour}, {when}.'],['city','{city} in {colour}, {when}.'],['city','{city} in a {colour} {item}.'],
 ['brand','{Pun} in {colour}.'],['brand','{Pun}, {when}.'],
 ['q','Is it the {item} or me?'],['q','Which {item}, {city}?'],['q','Same {item}, new city?'],
 ['two','{Colour} {item}.\n{city} nights.'],['two','{city} by day.\n{area} by night.'],['two','New {item}.\n{one}']];
const CB_N=10000;
const cbCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
let CB_ALL=null;
function cbBuild(){if(CB_ALL)return CB_ALL;const out=[],seen=new Set(),slots=['item','city2','city','area','Place','place','Thing','thing','Colour','colour','when','Piece','piece','pun','Pun','one'];
 const src=k=>BK[k.toLowerCase()==='city2'?'city':k.toLowerCase()];
 // walk every template's combinations, one template at a time round-robin, so the list mixes angles
 const gens=BKT.map(([a,t],ti)=>{const ks=[...new Set((t.match(/\{(\w+)\}/g)||[]).map(x=>x.slice(1,-1)))];
  const dims=ks.map(k=>src(k).length),total=dims.reduce((x,y)=>x*y,1);let i=0;
  return()=>{while(i<total){let n=i++,s=t;const pick={};ks.forEach((k,j)=>{const v=src(k)[n%dims[j]];n=Math.floor(n/dims[j]);pick[k]=v});
    if(pick.city2&&pick.city2===pick.city)continue;
    ks.forEach(k=>{s=s.split('{'+k+'}').join(/^[A-Z]/.test(k)?cbCap(pick[k]):pick[k])});return{t:s,a,ti}}return null}});
 let live=gens.length;while(out.length<CB_N&&live){live=0;for(const g of gens){const x=g();if(!x)continue;live++;if(!seen.has(x.t)){seen.add(x.t);out.push(x)}if(out.length>=CB_N)break}}
 return CB_ALL=out}
const CBV={ang:'',q:'',shown:20,rank:null,key:''};
function cbRanked(){const k=S.stars.length+':'+S.capNo.length+':'+CBV.ang+':'+CBV.q;if(CBV.rank&&CBV.key===k)return CBV.rank;
 const tz=typeof rxTaste==='function'?rxTaste():{w:{},a:{},len:4},q=CBV.q.toLowerCase();
 CBV.rank=cbBuild().map((x,i)=>{const ws=norm(x.t).split(' ');let sc=(tz.a[x.a]||0)*1.5-Math.abs(ws.length-tz.len)*.4-i*1e-5;ws.forEach(w=>sc+=(tz.w[w]||0)*.6);return{t:x.t,a:x.a,ti:x.ti,sc}})
  .filter(x=>(!CBV.ang||x.a===CBV.ang)&&(!q||x.t.toLowerCase().includes(q))).sort((a,b)=>b.sc-a.sc);CBV.key=k;return CBV.rank}
function cbPage(){const r=cbRanked(),out=[],per={},cap=2*Math.ceil(CBV.shown/20);for(const x of r){if(out.length>=CBV.shown)break;if((per[x.ti]||0)>=cap)continue;if(starOf(x.t)||S.capNo.some(n=>n.text===x.t)||cwBlocked(x.t))continue;out.push(x);per[x.ti]=(per[x.ti]||0)+1}return out}

Object.assign(WORDS.en,{cbTitle:'📚 Caption bank',cbHelp:'10,000 City Boi captions, best for your taste first. Every ☆ and 👎 re-sorts it.',cbAll:'All',cbFind:'Find a word (e.g. olive, Paris)',cbMore:'Show 20 more',cbShown:'shown',cbNone:'Nothing matches.'});
Object.assign(WORDS.ar,{cbTitle:'📚 بنك الكابشنات',cbHelp:'١٠٬٠٠٠ كابشن بصوت سيتي بوي، الأقرب لذوقك أول. كل ☆ و👎 يعيد ترتيبه.',cbAll:'الكل',cbFind:'دوّر كلمة (مثلاً olive أو Paris)',cbMore:'اعرض ٢٠ زيادة',cbShown:'معروضة',cbNone:'ما فيه شي يطابق.'});
function vCapBank(){const pg=cbPage(),tot=cbRanked().length;
 const chips=[['',T('cbAll')],...ANGLES.map(a=>[a,T(ANK[a])])].map(([v,l])=>`<button class="chip sm${CBV.ang===v?' on':''}" data-act="cbAng" data-v="${v}">${esc(l)}</button>`).join('');
 return `<details class="card" id="cbank"${CBV.open?' open':''}><summary class="st">${esc(T('cbTitle'))} · ${cbBuild().length.toLocaleString('en')}</summary>
  <div class="help" style="margin:8px 0">${esc(T('cbHelp'))}</div>
  <input type="search" id="cbq" value="${esc(CBV.q)}" placeholder="${esc(T('cbFind'))}" dir="ltr" autocomplete="off" enterkeyhint="search">
  <div class="opts" style="margin-top:8px">${chips}</div>
  ${pg.length?`<div class="cwres">${pg.map(x=>capRow(x.t,'',x.a)).join('')}</div>`:`<div class="help">${esc(T('cbNone'))}</div>`}
  <div class="row" style="margin-top:10px;gap:10px"><span class="help sp" style="margin:0">${pg.length} / ${tot.toLocaleString('en')} ${esc(T('cbShown'))}</span>${pg.length<tot?`<button class="btn alt sm" data-act="cbMore">${esc(T('cbMore'))}</button>`:''}</div></details>`}
{const _v=vBCaps;vBCaps=function(){const h=_v(),i=h.indexOf('<div class="card"><span class="lbl">'+esc(T('cwStarred')));return i<0?h+vCapBank():h.slice(0,i)+vCapBank()+h.slice(i)}}
Object.assign(A,{
 cbAng(v){CBV.ang=v||'';CBV.shown=20;CBV.open=1;render(1)},
 cbMore(){CBV.shown+=20;CBV.open=1;render(1)}
});
document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='cbank')CBV.open=e.target.open?1:0},true);
document.addEventListener('keydown',e=>{if(e.target&&e.target.id==='cbq'&&e.key==='Enter'){e.preventDefault();CBV.q=e.target.value.trim().slice(0,40);CBV.shown=20;CBV.open=1;render(1)}});
document.addEventListener('search',e=>{if(e.target&&e.target.id==='cbq'){CBV.q=e.target.value.trim().slice(0,40);CBV.shown=20;CBV.open=1;render(1)}},true);

/* ✦ More like my stars: the AI reads everything you starred and 👎'd, says in one line what your taste is,
   and writes 20 new captions around it. If the AI is down, the phone remixes lines from your taste instead. */
Object.assign(WORDS.en,{cbAI:'✦ More like my stars',cbAIhelp:'The AI studies your stars and 👎s and writes 20 new ones around your taste.',cbTaste:'Your taste',cbNeed:'Star at least 3 captions first, so the AI has something to learn from.',cbClear:'Clear'});
Object.assign(WORDS.ar,{cbAI:'✦ أكثر مثل نجماتي',cbAIhelp:'الذكاء يدرس نجماتك و👎 ويكتب ٢٠ كابشن جديد على ذوقك.',cbTaste:'ذوقك',cbNeed:'نجّم ٣ كابشنات على الأقل أول، عشان يتعلم الذكاء منها.',cbClear:'امسح'});
CBV.ai=null;try{CBV.ai=JSON.parse(localStorage.getItem(KEY+'.cbai')||'null')}catch(e){}
const cbKeep=()=>{try{localStorage.setItem(KEY+'.cbai',JSON.stringify(CBV.ai))}catch(e){}};
function cbAIPrompt(shown){const st=S.stars.slice(0,60).map(s=>'"'+s.text+'"'+(s.a?' ['+s.a+']':'')),no=S.capNo.filter(x=>x.kind==='no').slice(0,40).map(x=>'"'+x.text+'"'),used=cwUsedList().slice(0,60).map(x=>'"'+x+'"');
 return `${VOICE}\n\nCaptions I STARRED (this is my taste):\n${st.join('\n')}`+(no.length?`\n\nCaptions I DISLIKED (avoid this style):\n${no.join(', ')}`:'')+
 `\n\nMy real captions (my voice; never reuse them or their phrases): ${MY_REAL.map(s=>'"'+s+'"').join(', ')}`+(used.length?`\nAlready used, never repeat or reword: ${used.join(', ')}`:'')+(shown&&shown.length?`\nAlready shown, write different ones: ${shown.map(s=>'"'+s+'"').join(', ')}`:'')+
 `\n\nFirst work out what my starred captions share: length, angle, words, rhythm, humour, places, pieces. Then write 20 NEW captions that I would star: same taste, new words and ideas, not near-copies of my stars. English only, 6 words or fewer per line, at most one emoji in the whole set, no hashtags.\nReturn JSON only: {"taste":"one short line describing my taste","captions":[{"t":"caption","a":"mystery|flex|humour|city|brand|one|q|two"}]}`}
async function cbRunAI(more){if(CBV.busy)return;if(S.stars.length<3){SAFE.toast(T('cbNeed'),'info');return}
 CBV.busy=true;CBV.open=1;CBV.note='';render(1);const shown=more&&CBV.ai?CBV.ai.list.map(x=>x.t):[];
 try{const j=await AI.call('You write short Instagram captions for City Boi, the alter ego of a Riyadh men’s fashion creator. You learn his taste from what he starred. English only. Original lines only.',cbAIPrompt(shown),{json:true,max:1500,en:true,task:'cap',prefer:CBV.force||undefined});
  const o=AI.json(j.text),raw=o&&Array.isArray(o.captions)?o.captions:[];const out=[];
  for(const x of raw){const t=String(typeof x==='string'?x:x&&x.t||'').replace(/^["“]|["”]$/g,'').replace(/\\n/g,'\n').trim(),a=String(x&&x.a||'').toLowerCase();
   if(!t||t.length>90||cwBlocked(t)||starOf(t)||S.stars.some(s=>near(t,s.text))||shown.some(y=>near(t,y))||out.some(y=>near(t,y.t)))continue;out.push({t,a:ANGLES.includes(a)?a:''})}
  if(!out.length)throw new Error('down');
  CBV.ai={taste:String(o.taste||'').slice(0,200)||(CBV.ai&&CBV.ai.taste)||'',list:more&&CBV.ai?CBV.ai.list.concat(out):out,src:j.src||''}}
 catch(e){CBV.note=AI.why(e)+(AI.reason(e)?' '+AI.reason(e):'')+' '+T('rxNote');const fb=remix(12,shown);CBV.ai={taste:(CBV.ai&&CBV.ai.taste)||'',list:more&&CBV.ai?CBV.ai.list.concat(fb):fb,fb:1}}
 finally{CBV.busy=false;cbKeep();render(1)}}
{const _b=vCapBank;vCapBank=function(){const h=_b(),i=h.indexOf('<input type="search" id="cbq"');
 const live=CBV.ai?CBV.ai.list.filter(x=>!S.capNo.some(n=>n.text===x.t)&&!starOf(x.t)):[];
 const box=`<div class="card tile t-butter" style="margin:0 0 12px;padding:14px"><div class="help" style="margin:0 0 8px">${esc(T('cbAIhelp'))}</div>
  <button class="btn wide" data-act="cbAI" ${CBV.busy?'disabled':''}>${CBV.busy?`<span class="spark">✦</span> ${esc(T('aiThinking'))}`:esc(T('cbAI'))}</button>
  ${CBV.note?`<div class="note" style="margin-top:10px">${esc(CBV.note)}</div>`:''}
  ${CBV.ai&&CBV.ai.taste?`<p class="help" style="margin:10px 0 0" dir="ltr"><b>${esc(T('cbTaste'))}:</b> ${esc(CBV.ai.taste)}</p>`:''}
  ${live.length?`<div class="cwres">${live.map(x=>capRow(x.t,'',x.a)).join('')}</div><div class="row wrap" style="margin-top:10px;gap:8px"><button class="btn alt sm" data-act="cbAIMore" ${CBV.busy?'disabled':''}>${esc(T('cwMore'))}</button><button class="link" data-act="cbAIClear">${esc(T('cbClear'))}</button></div>`:''}</div>`;
 return i<0?h:h.slice(0,i)+box+h.slice(i)}}
Object.assign(A,{cbAI(){cbRunAI(false)},cbAIMore(){cbRunAI(true)},cbAIClear(){CBV.ai=null;CBV.note='';cbKeep();render(1)}});
/* starring from the bank or the AI list remembers the angle too */
{const _s=A.cwStar;A.cwStar=function(v,e){_s.call(A,v,e);const s=starOf(v);if(s&&!s.a){const x=(CBV.ai?CBV.ai.list:[]).concat(cbBuild().slice(0,0)).find(y=>y.t===v)||(CBV.rank||[]).find(y=>y.t===v);if(x&&x.a){s.a=x.a;touch(s);save()}}}}

/* ↻ Try another AI: runs the same request on the next ready AI, once */
const altBtn=(act,src)=>{const n=AI.nextAI(src||'gemini');return n?`<button class="btn alt sm" data-act="${act}" data-v="${n}">${esc(T('aiOther'))} (${esc(AINAME[n])})</button>`:''};
{const _w=vCapWriter;vCapWriter=function(){let h=_w();const k='data-act="cwMore"';const i=h.indexOf(k);if(i<0||!CW.via)return h;const e=h.indexOf('</button>',i)+9;return h.slice(0,e)+altBtn('cwAlt',CW.via.src)+h.slice(e)}}
{const _b=vCapBank;vCapBank=function(){let h=_b();const k='data-act="cbAIMore"';const i=h.indexOf(k);if(i<0||!CBV.ai||CBV.ai.fb)return h;const e=h.indexOf('</button>',i)+9;return h.slice(0,e)+altBtn('cbAlt',CBV.ai.src)+h.slice(e)}}
Object.assign(A,{
 cwAlt(v){CW.force=v;cwRun(true).finally(()=>{CW.force=null})},
 cbAlt(v){CBV.force=v;cbRunAI(true).finally(()=>{CBV.force=null})},
 aiAgain(v){const[act,p]=String(v).split(':');AI.force=p;if(A[act])A[act]()}
});
