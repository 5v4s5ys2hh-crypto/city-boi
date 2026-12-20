/* City Boi, v6.7: 🧠 My taste prompt and 📥 Paste AI results.
   The taste prompt is built from everything you star, 👎, save from creators, add in Content, and your real captions.
   Copy it or save it as a file (it also works as a Claude skill file) and use it in any AI.
   Paste the AI's answer back: the app cleans it, drops repeats and used lines, guesses each line's angle,
   and keeps them in S.capImp (backed up and merged like every other list), sorted by your taste. */
if(!Array.isArray(S.capImp))S.capImp=[];
Object.assign(WORDS.en,{tpTitle:'🧠 My taste prompt',tpHelp:'A ready prompt made from everything you starred, 👎’d, saved and wrote. Use it in any AI (ChatGPT, Claude, Gemini). It updates every time you star.',
 tpCopy:'Copy prompt',tpFile:'Save as file',tpCopied:'Prompt copied. Paste it into any AI.',tpHow:'How many captions to ask for',
 tpPaste:'📥 Paste AI results',tpPasteHelp:'Paste what the AI wrote back. Any format works: lists, numbers, quotes, JSON.',tpPastePh:'Paste here…',tpAdd:'Sort into my feed',
 tpAdded:'added',tpSkipped:'skipped (repeats, used or hidden)',tpNone:'No captions found in that text.',tpFeed:'📥 From other AI',tpClear:'Clear all',tpSure:'Remove all pasted captions?',tpSureD:'Starred ones stay in ★ Starred.',tpStats:'Your taste so far'});
Object.assign(WORDS.ar,{tpTitle:'🧠 برومبت ذوقي',tpHelp:'برومبت جاهز من كل اللي نجّمته و👎 وحفظته وكتبته. استخدمه في أي ذكاء (ChatGPT أو Claude أو Gemini). يتحدث كل ما تنجّم.',
 tpCopy:'انسخ البرومبت',tpFile:'احفظه كملف',tpCopied:'انتسخ. الصقه في أي ذكاء.',tpHow:'كم كابشن تطلب',
 tpPaste:'📥 الصق نتايج الذكاء',tpPasteHelp:'الصق اللي كتبه الذكاء. أي شكل يمشي: قوايم، أرقام، علامات تنصيص، JSON.',tpPastePh:'الصق هنا…',tpAdd:'رتّبها في قايمتي',
 tpAdded:'انضافت',tpSkipped:'انتركت (مكررة أو مستخدمة أو مخفية)',tpNone:'ما لقينا كابشنات في النص.',tpFeed:'📥 من ذكاء ثاني',tpClear:'امسح الكل',tpSure:'تمسح كل الكابشنات الملصوقة؟',tpSureD:'اللي نجّمتها تبقى في ★ المفضلة.',tpStats:'ذوقك لين الحين'});
const TP={n:+(localStorage.getItem(KEY+'.tpn')||50)||50,shown:20,open:0,popen:0};
const tpAngles=()=>{const c={};S.stars.forEach(s=>{if(s.a)c[s.a]=(c[s.a]||0)+1});return Object.entries(c).sort((a,b)=>b[1]-a[1])};
function tasteSummary(){const st=S.stars.map(s=>s.text),n=st.length;if(!n)return'';const wl=st.map(t=>norm(t).split(' ').length),avg=Math.round(wl.reduce((a,b)=>a+b,0)/n*10)/10;
 const two=st.filter(t=>t.includes('\n')).length,q=st.filter(t=>t.includes('?')).length,emo=st.filter(t=>/\p{Extended_Pictographic}/u.test(t)).length,an=tpAngles().slice(0,4).map(([a,k])=>a+' '+k);
 const pl=(k,w)=>k+' '+w+(k===1?'':'s');return `${n} starred · about ${avg} words each · ${pl(q,'question')} · ${pl(two,'two-liner')} · ${emo} with emoji${an.length?' · favourite angles: '+an.join(', '):''}`}
function tasteText(){const q=s=>'- '+String(s).replace(/\n/g,' / ');
 const stars=S.stars.map(s=>q(s.text)+(s.a?`  (${s.a})`:'')),no=S.capNo.filter(x=>x.kind==='no').map(x=>q(x.text)),used=cwUsedList().map(q),
  saved=(S.swipes||[]).slice(0,40).map(x=>q(String(x.text||'').split('\n')[0].slice(0,140))+(x.from?`  (${x.from})`:'')),
  mine=(S.captions||[]).filter(c=>c.text).slice(0,40).map(c=>q(String(c.text).split('\n')[0].slice(0,140)));
 const sum=tasteSummary();
 return `---
name: city-boi-captions
description: Write Instagram captions in the voice of City Boi, Faisal's alter ego (Riyadh men's fashion creator), matched to the captions he starred. Use for any City Boi caption request.
---

# City Boi caption writer

${VOICE}

## My taste
${sum?sum+'\n':''}
### Captions I STARRED (write more like these, but never copy or reword them)
${stars.join('\n')||'- (none yet)'}

### Captions I DISLIKED (avoid this style)
${no.join('\n')||'- (none yet)'}

### My real captions (my voice; never reuse them or their phrases)
${MY_REAL.map(q).join('\n')}

### Already used (never repeat or reword)
${used.join('\n')||'- (none)'}
${saved.length?`\n### Captions I saved from other creators (inspiration only, never copy)\n${saved.join('\n')}\n`:''}${mine.length?`\n### Captions I wrote in my planner (my voice)\n${mine.join('\n')}\n`:''}
## The job
Study what my starred captions share: length, angle, words, rhythm, humour, places, pieces. Then write ${TP.n} NEW captions I would star.
- English only. 6 words or fewer per line. No hashtags. At most a few emojis in the whole list.
- Mix these angles: mystery, flex, humour, city, brand (wordplay), one (one or two words), q (short question), two (two short lines).
- Every caption new: different words and ideas, not near-copies of anything above.

## Answer format (important, so my app can read it)
One caption per line, like this, nothing else:
angle | caption
For two-line captions put " / " between the lines, e.g.:
two | Left early. / Riyadh talked.
`}
/* ---------- reading pasted results ---------- */
const BRANDS=/miu|loewe|prada|gucci|dior|chanel|hermes|hermès|ysl|saint laurent|bottega|balenciaga|fendi|celine|louis|lv\b/i,CITIES=/riyadh|jeddah|dubai|paris|milan|london|doha|kuwait|beirut|tokyo|seoul|new york|\+966|olaya|diriyah|kafd|boulevard|tahlia|ula/i;
function guessAngle(t){if(t.includes('\n'))return'two';if(/\?\s*$/.test(t))return'q';if(norm(t).split(' ').length<=2)return'one';if(BRANDS.test(t))return'brand';if(CITIES.test(t))return'city';return''}
function parsePasted(txt){txt=String(txt||'');const out=[];
 const o=/[{[]/.test(txt)?AI.json(txt):null;
 if(o&&Array.isArray(o.captions))o.captions.forEach(x=>out.push({t:String(typeof x==='string'?x:x&&(x.t||x.caption||x.text)||''),a:String(x&&(x.a||x.angle)||'')}));
 else txt.split(/\r?\n/).forEach(l=>{let s=l.trim();if(!s||/^#|^---|^```/.test(s))return;
  s=s.replace(/^\s*(?:[-*•–—]|\d{1,4}[.)\]:-])\s*/,'').replace(/\*\*|__/g,'').trim();
  let a='';const m=s.match(/^(mystery|flex|humou?r|city|brand|one|q|question|two)\s*[|:–-]\s*(.+)$/i);if(m){a=m[1].toLowerCase();s=m[2]}
  else{const m2=s.match(/^(.+?)\s*[([](mystery|flex|humou?r|city|brand|one|q|question|two)[)\]]\s*$/i);if(m2){s=m2[1];a=m2[2].toLowerCase()}}
  if(/:\s*$/.test(s)&&s.split(' ').length>2)return; // headings like "Here are your captions:"
  out.push({t:s,a})});
 return out.map(x=>{let t=x.t.trim().replace(/^["“”'‘]+|["“”'’]+$/g,'').replace(/\s+\/\s+/g,'\n').replace(/\\n/g,'\n').trim();let a=x.a.toLowerCase().replace('humor','humour').replace('question','q');
  return{t,a:ANGLES.includes(a)?a:guessAngle(t)}}).filter(x=>x.t&&x.t.length<=120&&/[a-z]/i.test(x.t)&&x.t.split(/\s+/).length<=16)}
function tpImport(txt){const got=parsePasted(txt);if(!got.length)return{add:0,skip:0,none:1};let add=0,skip=0;
 for(const x of got){if(cwBlocked(x.t)||starOf(x.t)||S.capImp.some(y=>near(x.t,y.text))){skip++;continue}
  S.capImp.unshift({id:uid(),ts:now(),mod:now(),text:x.t,a:x.a});add++}
 if(add)save();return{add,skip}}
function tpScore(x){const tz=rxTaste(),ws=norm(x.text).split(' ');let sc=(tz.a[x.a]||0)*1.5-Math.abs(ws.length-tz.len)*.4;ws.forEach(w=>sc+=(tz.w[w]||0)*.6);return sc}
/* ---------- views ---------- */
function vTaste(){const sum=tasteSummary();
 return `<details class="card tile t-lilac" id="tpbox"${TP.open?' open':''}><summary class="st">${esc(T('tpTitle'))}</summary>
  <div class="help" style="margin:8px 0">${esc(T('tpHelp'))}</div>${sum?`<p class="help" style="margin:0 0 8px" dir="ltr"><b>${esc(T('tpStats'))}:</b> ${esc(sum)}</p>`:''}
  <span class="lbl">${esc(T('tpHow'))}</span><div class="opts">${[20,50,100].map(n=>`<button class="chip sm${TP.n===n?' on':''}" data-act="tpN" data-v="${n}">${n}</button>`).join('')}</div>
  <div class="row wrap" style="margin-top:10px;gap:8px"><button class="btn sm" data-act="tpCopy">${esc(T('tpCopy'))}</button><button class="btn alt sm" data-act="tpFile">${esc(T('tpFile'))}</button></div></details>
 <details class="card" id="tpp"${TP.popen?' open':''}><summary class="st">${esc(T('tpPaste'))}</summary><div class="help" style="margin:8px 0">${esc(T('tpPasteHelp'))}</div>
  <textarea id="tpin" rows="6" dir="ltr" style="width:100%;box-sizing:border-box" placeholder="${esc(T('tpPastePh'))}"></textarea><button class="btn wide" data-act="tpAdd" style="margin-top:10px">${esc(T('tpAdd'))}</button></details>
 ${vImpFeed()}`}
function vImpFeed(){const live=S.capImp.filter(x=>!starOf(x.text)&&!S.capNo.some(n=>n.text===x.text));if(!live.length)return'';
 const sorted=live.map(x=>({x,s:tpScore(x)})).sort((a,b)=>b.s-a.s||b.x.ts-a.x.ts).map(o=>o.x),pg=sorted.slice(0,TP.shown);
 return `<div class="card"><div class="row"><span class="lbl sp" style="margin:0">${esc(T('tpFeed'))} · ${live.length}</span><button class="link" data-act="tpClear">${esc(T('tpClear'))}</button></div>
  <div class="cwres">${pg.map(x=>capRow(x.text,'',x.a)).join('')}</div>${pg.length<sorted.length?`<button class="btn alt sm" data-act="tpMore" style="margin-top:10px">${esc(T('cbMore'))}</button>`:''}</div>`}
{const _v=vBCaps;vBCaps=function(){const h=_v(),i=h.indexOf('<details class="card" id="cbank"');return i<0?h+vTaste():h.slice(0,i)+vTaste()+h.slice(i)}}
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.id==='tpbox')TP.open=t.open?1:0;if(t&&t.id==='tpp')TP.popen=t.open?1:0},true);
Object.assign(A,{
 tpN(v){TP.n=+v||50;try{localStorage.setItem(KEY+'.tpn',TP.n)}catch(e){}TP.open=1;render(1)},
 tpCopy(){copyText(tasteText())},
 async tpFile(){const name='city-boi-captions-SKILL.md',blob=new Blob([tasteText()],{type:'text/markdown'});let done=false;
  try{const f=new File([blob],name,{type:'text/markdown'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});done=true}}catch(e){if(e&&e.name==='AbortError')done=true}
  if(!done){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}},
 tpAdd(){const el=$('tpin'),r=tpImport(el?el.value:'');TP.popen=1;
  if(r.none){SAFE.toast(T('tpNone'),'info');return}SAFE.toast(`${r.add} ${T('tpAdded')}${r.skip?` · ${r.skip} ${T('tpSkipped')}`:''}`,r.add?'success':'info');if(r.add&&el)el.value='';TP.popen=0;render(1)},
 tpMore(){TP.shown+=20;render(1)},
 async tpClear(){if(await SAFE.ask(T('tpSure'),T('tpSureD'),T('tpClear'))){S.capImp.slice().forEach(x=>forget(S.capImp,x.id));save();render(1)}}
});
/* starring a pasted caption keeps its angle, so the taste learns from it */
{const _s=A.cwStar;A.cwStar=function(v,e){_s.call(A,v,e);const s=starOf(v);if(s&&!s.a){const x=S.capImp.find(y=>y.text===v);if(x&&x.a){s.a=x.a;touch(s);save()}}}}
