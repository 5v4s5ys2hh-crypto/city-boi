/* City Boi, Part 5: AI through your own Cloudflare Worker (Gemini first, Workers AI as backup).
   Everything here has a ready-made answer when the AI is off, offline, out of today's limit, or not set up.
   No keys live in this app: the Worker address is saved on this phone only, like the Google Client ID. */

Object.assign(WORDS.en,{
 aiTitle:'AI helper',aiOnTxt:'On',aiOffTxt:'Off',aiUrl:'Worker address',aiUrlPh:'https://…workers.dev',aiSaveUrl:'Save',aiTest:'Test it',aiTestOk:'Working ✓',
 aiHelp:'Uses your Cloudflare Worker with free AIs: Gemini, Groq, OpenRouter and Workers AI as backups. Free tiers only. Text you send goes to the AI that answers (photos and web search: Google only), through your Worker; nothing else leaves your phone.',
 aiFound:'This is Big Plans’ Worker. Paste City Boi’s own Worker address instead.',aiLeft:'AI left today',aiThinking:'Thinking…',
 aiAsk:'✦ Ask AI',copyPromptShort:'Copy prompt',
 aiOff:'AI is off. Turn it on in Settings.',aiSBusy:'busy',aiSKey:'key refused',aiSEmpty:'empty answer',aiSDown:'didn’t answer',aiBusyNow:'was busy',aiPickT:'Which AI to use',aiPickH:'Auto uses the best one that’s free right now. If your pick is busy, the next one answers. Photos and web search always use Gemini.',aiTCap:'Captions',aiTSum:'Summaries and reports',aiTIdea:'Daily ideas',aiAuto:'Auto',aiReady:'Ready',aiNoKey:'no key yet',aiOther:'↻ Try another AI',aiR429:'Why: Google’s free AI limit is used up for now. It comes back by itself, fully by about 11am Riyadh time.',aiRKey:'Why: Google refused the GEMINI_KEY. Make a new key at aistudio.google.com and put it in Cloudflare → cityboi → Settings → Variables and Secrets.',aiRNoKey:'Why: your Worker has no GEMINI_KEY.',aiRSlow:'Why: the AI took too long. Try again.',aiRNet:'Why: your Worker didn’t answer. Check the Worker address in Settings.',aiREmpty:'Why: the AI sent back an empty answer. Try again.',aiRMore:'Why:',aiNoUrl:'Add your Worker address in Settings → AI helper.',aiOffline:'You’re offline. Here’s the ready-made version.',aiLimit:'Today’s AI limit is used up. Here’s the ready-made version.',aiDown:'The AI didn’t answer. Here’s the ready-made version.',aiOld:'This needs the Worker update from Part 5 (photos and search). Here’s the ready-made version.',
 readyMade:'Ready-made',sources:'Sources',checkSources:'Check the sources before you trust a name.',via:'via',
 breakdown:'✦ Break it down',bdTitle:'Post breakdown',bdHook:'The hook',bdFormat:'Format',bdWhy:'Why it works',bdSteal:'What to take',bdVersion:'Your City Boi version',bdCaption:'Caption idea',saveToPost:'Save to this post',savedToPost:'Saved to the post',
 tryIt:'✦ Try it',tryTitle:'Style check',tWorks:'What works',tChange:'Change',tColour:'Colour',tLine:'City Boi says',vYes:'Yes',vAlmost:'Almost',vRethink:'Rethink',needPhoto:'Add a photo first.',
 findBrands:'✦ Find brands (with sources)',addBrand:'Add',brandAdded:'Added',
 newsAI:'✦ Sum up this week’s news',trendAI:'✦ Trend brief for Saudi (with sources)',lastRun:'Last run',
 fbCheck:'Your checklist'
});
Object.assign(WORDS.ar,{
 aiTitle:'مساعد الذكاء الاصطناعي',aiOnTxt:'شغال',aiOffTxt:'مطفي',aiUrl:'عنوان الـ Worker',aiUrlPh:'https://…workers.dev',aiSaveUrl:'احفظ',aiTest:'جربه',aiTestOk:'شغال ✓',
 aiHelp:'يستخدم الـ Worker حقك في كلاودفلير مع ذكاء مجاني: Gemini وGroq وOpenRouter، وWorkers AI احتياط. مجاني فقط. النص اللي ترسله يروح للذكاء اللي يرد (الصور والبحث: قوقل بس)، عبر الـ Worker؛ ولا شي ثاني يطلع من جوالك.',
 aiFound:'هذا Worker حق Big Plans. الصق عنوان Worker سيتي بوي بداله.',aiLeft:'المتبقي اليوم',aiThinking:'يفكر…',
 aiAsk:'✦ اسأل الذكاء',copyPromptShort:'انسخ البرومبت',
 aiOff:'الذكاء مطفي. شغّله من الإعدادات.',aiSBusy:'مشغول',aiSKey:'المفتاح مرفوض',aiSEmpty:'رد فاضي',aiSDown:'ما رد',aiBusyNow:'كان مشغول',aiPickT:'أي ذكاء تستخدم',aiPickH:'تلقائي يستخدم الأفضل المتاح الحين. إذا اختيارك مشغول، اللي بعده يرد. الصور والبحث دايماً بـ Gemini.',aiTCap:'الكابشنات',aiTSum:'الملخصات والتقارير',aiTIdea:'أفكار اليوم',aiAuto:'تلقائي',aiReady:'جاهز',aiNoKey:'ما فيه مفتاح',aiOther:'↻ جرّب ذكاء ثاني',aiR429:'السبب: حد قوقل المجاني للذكاء خلص حالياً. يرجع لحاله، كامل تقريباً الساعة ١١ الصبح بتوقيت الرياض.',aiRKey:'السبب: قوقل رفض الـ GEMINI_KEY. سوّ مفتاح جديد من aistudio.google.com وحطه في Cloudflare ← cityboi ← Settings ← Variables and Secrets.',aiRNoKey:'السبب: الـ Worker ما فيه GEMINI_KEY.',aiRSlow:'السبب: الذكاء تأخر. جرّب مرة ثانية.',aiRNet:'السبب: الـ Worker ما رد. تأكد من العنوان في الإعدادات.',aiREmpty:'السبب: الذكاء رجّع رد فاضي. جرّب مرة ثانية.',aiRMore:'السبب:',aiNoUrl:'أضف عنوان الـ Worker في الإعدادات ← مساعد الذكاء.',aiOffline:'أنت بدون نت. هذي النسخة الجاهزة.',aiLimit:'خلص حد اليوم. هذي النسخة الجاهزة.',aiDown:'الذكاء ما رد. هذي النسخة الجاهزة.',aiOld:'هذا يحتاج تحديث الـ Worker من الجزء ٥ (الصور والبحث). هذي النسخة الجاهزة.',
 readyMade:'جاهز',sources:'المصادر',checkSources:'شيك المصادر قبل ما تثق بأي اسم.',via:'عبر',
 breakdown:'✦ حلله',bdTitle:'تحليل البوست',bdHook:'الهوك',bdFormat:'الشكل',bdWhy:'ليش ناجح',bdSteal:'وش تاخذ منه',bdVersion:'نسختك كسيتي بوي',bdCaption:'فكرة كابشن',saveToPost:'احفظ في البوست',savedToPost:'انحفظ في البوست',
 tryIt:'✦ جربه',tryTitle:'فحص الستايل',tWorks:'اللي ماشي',tChange:'غيّر',tColour:'اللون',tLine:'سيتي بوي يقول',vYes:'تمام',vAlmost:'قريب',vRethink:'فكّر فيه',needPhoto:'أضف صورة أول.',
 findBrands:'✦ دوّر الماركات (مع المصادر)',addBrand:'أضف',brandAdded:'انضاف',
 newsAI:'✦ لخص أخبار الأسبوع',trendAI:'✦ ملخص الترندات في السعودية (مع المصادر)',lastRun:'آخر مرة',
 fbCheck:'قائمتك'
});

const AI={
 ls(k,v){try{if(v===undefined)return localStorage.getItem(KEY+'.'+k)||'';localStorage.setItem(KEY+'.'+k,v)}catch(e){return''}},
 url(){return(AI.ls('aiurl')||'').replace(/\/+$/,'')},
 old(){return/bigplans/i.test(AI.url())},
 on(){return AI.ls('aion')!=='0'},
 tok(){let t=AI.ls('aitok');if(!t){const a=new Uint8Array(18);crypto.getRandomValues(a);t=Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');AI.ls('aitok',t)}return t},
 left(){try{const o=JSON.parse(AI.ls('aileft')||'{}');return o.d===ryToday()?o.n:null}catch(e){return null}},
 async call(system,user,opt){opt=opt||{};
  if(!AI.on())throw new Error('off');const u=AI.url();if(!u)throw new Error('nourl');if(navigator.onLine===false)throw new Error('offline');
  const body={system:system+(S.lang==='ar'&&!opt.en?'\nReply in Saudi Arabic.':'\nReply in English.'),messages:[{role:'user',content:user}],json:!!opt.json,max:opt.max||900};
  if(opt.image)body.image=String(opt.image).replace(/^data:image\/\w+;base64,/,'');if(opt.search)body.search=true;const pf=AI.force||opt.prefer||AI.pickFor(opt.task);AI.force=null;if(pf&&pf!=='auto')body.prefer=pf;
  const c=new AbortController(),tm=setTimeout(()=>c.abort(),opt.timeout||45000);
  try{const r=await fetch(u+'/ai/'+AI.tok(),{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify(body),credentials:'omit',referrerPolicy:'no-referrer',signal:c.signal});
   if(r.status===429)throw new Error('limit');if(!r.ok){let d='';try{const x=await r.json();d=[...(x.why||[]),x.error||''].join(' | ')}catch(_){}throw Object.assign(new Error('down'),{detail:d||('worker '+r.status)})}const j=await r.json();
   if(!j||typeof j.text!=='string'||!j.text.trim())throw new Error('down');
   if((opt.image||opt.search)&&!('sources' in j))throw new Error('old');
   if(typeof j.left==='number')AI.ls('aileft',JSON.stringify({d:ryToday(),n:j.left}));if(j.ready)AI.ls('aiready',JSON.stringify(j.ready));return j}
  catch(e){const m=['off','nourl','offline','limit','old'].includes(e.message)?e.message:'down';throw Object.assign(new Error(m),{detail:m==='down'?(e.detail||(e.name==='AbortError'?'timeout':'no answer from your Worker')):''})}finally{clearTimeout(tm)}},
 json(t){const m=String(t).match(/\{[\s\S]*\}/);if(!m)return null;try{return JSON.parse(m[0])}catch(e){return null}},
 why(e){return T({off:'aiOff',nourl:'aiNoUrl',offline:'aiOffline',limit:'aiLimit',old:'aiOld'}[e.message]||'aiDown')},
 // plain-words reason from the Worker's answer, so we know what to fix
 nextAI(cur){const rd=AI.ready()||{gemini:1},o=['gemini','groq','openrouter','cloudflare'].filter(p=>rd[p]),i=o.indexOf(cur);return o.length>1?o[(i+1)%o.length]:''},
 pickFor(task){try{const o=JSON.parse(AI.ls('aipick')||'{}');return o[task]||'auto'}catch(e){return'auto'}},
 setPick(task,v){let o={};try{o=JSON.parse(AI.ls('aipick')||'{}')}catch(e){}o[task]=v;AI.ls('aipick',JSON.stringify(o))},
 ready(){try{return JSON.parse(AI.ls('aiready')||'null')}catch(e){return null}},
 reason(e){const d=String(e&&e.detail||'');if(!d)return'';
  if(/groq|openrouter/.test(d)){const st={};d.split(' | ').forEach(x=>{const m=x.match(/(gemini|groq|openrouter|cloudflare)\W*(\w+)?/);if(m)st[m[1]]=m[2]||''});
   const w=c=>/429/.test(c)?T('aiSBusy'):/40[13]/.test(c)?T('aiSKey'):/empty/.test(c)?T('aiSEmpty'):T('aiSDown');
   return T('aiRMore')+' '+Object.entries(st).map(([k,c])=>AINAME[k]+': '+w(c)).join(' · ')}
  if(/gemini 429/.test(d))return T('aiR429');if(/gemini 40[03]/.test(d))return T('aiRKey');if(/no ai/.test(d)&&!/gemini/.test(d))return T('aiRNoKey');
  if(/timeout/.test(d))return T('aiRSlow');if(/no answer/.test(d))return T('aiRNet');if(/gemini empty/.test(d))return T('aiREmpty');return T('aiRMore')+' '+d.slice(0,160)}
};

/* ---------- sheet with loading, answer, sources and fallback ---------- */
let aiRun=0;
function aiOpen(title){aiRun++;open_(sheet(title,`<div id="aiBody"><div class="aiload"><span class="spark">✦</span> ${esc(T('aiThinking'))}<i></i><i></i><i></i></div></div>`));return aiRun}
function aiFill(run,html){if(run!==aiRun)return;const b=$('aiBody');if(b)b.innerHTML=html}
function fmt(t){let out='',ul=false;for(const raw of String(t||'').replace(/\*\*(.+?)\*\*/g,'$1').split(/\n+/)){const l=raw.replace(/^#+\s*/,'').trim();if(!l)continue;const b=/^[-*•]\s+/.test(l);
 if(b&&!ul){out+='<ul class="ai-ul">';ul=true}if(!b&&ul){out+='</ul>';ul=false}out+=b?`<li>${esc(l.replace(/^[-*•]\s+/,''))}</li>`:`<p>${esc(l)}</p>`}return out+(ul?'</ul>':'')}
const srcs=s=>s&&s.length?`<span class="lbl">${esc(T('sources'))}</span><div class="srcs">${s.map(x=>`<a href="${esc(x.uri)}" target="_blank" rel="noopener">${esc(x.title||x.uri.replace(/^https?:\/\//,'').split('/')[0])} ↗</a>`).join('')}</div><div class="help">${esc(T('checkSources'))}</div>`:'';
const AINAME={gemini:'Gemini',groq:'Groq',openrouter:'OpenRouter',cloudflare:'Workers AI'};
const foot=j=>`<div class="aifoot">${esc(T('via'))} ${esc(AINAME[j.src]||'Gemini')}${j.picked&&AINAME[j.picked]?` (${esc(AINAME[j.picked])} ${esc(T('aiBusyNow'))})`:''}${typeof j.left==='number'?` · ${esc(T('aiLeft'))}: ${j.left}`:''}</div>`;
const fbNote=e=>`<div class="note">${esc(AI.why(e))}${AI.reason(e)?`<br><small>${esc(AI.reason(e))}</small>`:''}</div>`;
const sec=(k,v)=>v?`<span class="lbl">${esc(T(k))}</span><div dir="auto">${Array.isArray(v)?`<ul class="ai-ul">${v.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:esc(v)}</div>`:'';

/* ---------- 1. ask AI with the Content prompts ---------- */
async function aiPrompt(k){const run=aiOpen(T('aiAsk').replace('✦ ',''));const p=PROMPTS[k]();
 try{const j=await AI.call('You are a sharp creative partner for a Riyadh fashion creator. Be specific, short, and ready to use.',p,{max:1400});
  aiFill(run,`<div class="aitext" dir="auto">${fmt(j.text)}</div><button class="btn wide" data-act="aiCopy">${esc(T('copy'))}</button>${foot(j)}`);AI.last=j.text}
 catch(e){AI.last=p;aiFill(run,`${fbNote(e)}<pre class="body" dir="auto">${esc(p)}</pre><button class="btn wide" data-act="aiCopy">${esc(T('copyPromptShort'))}</button>`)}}

/* ---------- 2. creator post breakdown (uses the screenshot if there is one) ---------- */
function bdFallback(s){const ar=S.lang==='ar';return{hook:ar?'وش أول ٣ ثواني؟ اكتبها.':'What happens in the first 3 seconds? Write it down.',format:ar?'ريل ولا كاروسيل؟ كم طوله؟':'Reel or carousel? How long?',why:s.why||(ar?'وش خلاك توقف؟ الموسيقى، الحركة، النكتة؟':'What made you stop? The sound, the move, the joke?'),steal:ar?'خذ الهيكل، مو المحتوى.':'Take the structure, not the content.',version:s.mine||(ar?'نفس الفكرة بلبسك، في مكان في الرياض، تنتهي بغمزة.':'Same idea in your fit, at a Riyadh spot, ending with a wink.'),caption:ar?'مين هذا ؟!':'Who is he ?!'}}
function bdHtml(o,id){return sec('bdHook',o.hook)+sec('bdFormat',o.format)+sec('bdWhy',o.why)+sec('bdSteal',o.steal)+sec('bdVersion',o.version)+sec('bdCaption',o.caption)+`<button class="btn wide" data-act="bdSave" data-v="${id}">${esc(T('saveToPost'))}</button>`}
async function breakdown(id){const s=find('saves',id);if(!s)return;const run=aiOpen(T('bdTitle'));
 const user=who()+`\n\nBreak down this saved post for me.${s.link?' Link: '+s.link+' (you cannot open it; use the screenshot and my notes).':''}${s.why?' My note on why it works: '+s.why:''}${s.mine?' My idea: '+s.mine:''}\nReturn JSON only: {"hook":"…","format":"…","why":"…","steal":"…","version":"my City Boi version in 2 sentences","caption":"max 6 words"}`;
 try{const j=await AI.call('You analyse short-form fashion and lifestyle posts for a Riyadh men’s fashion creator. If you cannot see the post, say what to look for instead of guessing.',user,{json:true,image:s.img||'',max:900});
  const o=AI.json(j.text);if(!o)throw new Error('down');AI.bd={id,o};aiFill(run,bdHtml(o,id)+foot(j))}
 catch(e){const o=bdFallback(s);AI.bd={id,o,fb:1};aiFill(run,fbNote(e)+bdHtml(o,id))}}

/* ---------- 3. "Try it": style check on an outfit or a frame photo ---------- */
function looksCtx(){const a=shapeAdvice();return`Face shape: ${L(a.n)}. Frames that suit: ${L(a.g)}. Best colours near the face: ${COLS.face.map(c=>c[0]).join(', ')}; accent powder blue; test first: ${COLS.test.map(c=>c[0]).join(', ')}. Metals: silver and white gold only. Rules: big relaxed shapes, one playful luxury piece, at most three visible accessories (shades count as one).`}
function tryFallback(col){const ar=S.lang==='ar';return col==='frames'?{verdict:'almost',headline:ar?'شيك هالنقاط قدام المراية':'Check these in the mirror',works:[],change:[ar?'الإطار بعرض أعرض جزء في وجهك؟':'Is the frame as wide as the widest part of your face?',ar?'شكله مستطيل أو مربع أو هندسي؟':'Is it rectangle, square or geometric?',ar?'المعدن فضي؟':'Is any metal silver?'],colour:'',line:ar?'النظارة لابسها لين يجي الوقت الصح.':'Shades on until the moment is right.'}
 :{verdict:'almost',headline:ar?'شيك هالنقاط':'Run through these',works:[],change:[ar?'لون قريب من وجهك من ألوانك (جملي، بني، زيتي، كحلي، كريمي، أسود)؟':'Is the colour near your face one of yours (camel, chocolate, olive, navy, cream, black)?',ar?'القصة واسعة ومريحة؟':'Are the shapes big and relaxed?',ar?'قطعة فخمة وحدة بس؟':'Only one luxury piece?',ar?'٣ إكسسوارات بالكثير، والفضة بس؟':'Three accessories at most, silver only?'],colour:'',line:ar?'لا تشرح اللبس أبد.':'Never explain the outfit.'}}
const VCL={yes:['vYes','mint'],almost:['vAlmost','butter'],rethink:['vRethink','pink']};
function tryHtml(o){const v=VCL[o.verdict]||VCL.almost;return`<div class="card tile t-${v[1]}"><span class="lbl">${esc(T(v[0]))}</span><div class="big2" dir="auto">${esc(o.headline||'')}</div></div>`+sec('tWorks',o.works)+sec(o.works&&o.works.length?'tChange':'fbCheck',o.change)+sec('tColour',o.colour)+sec('tLine',o.line)}
async function tryIt(col,id){const it=find(col,id);if(!it)return;if(!it.img){SAFE.toast(T('needPhoto'),'error');return}const run=aiOpen(T('tryTitle'));
 const what=col==='frames'?'these glasses/sunglasses on me (or the frame on its own)':'this outfit';
 const user=who()+'\n\n'+looksCtx()+`\n\nLook at the photo of ${what}${it.pieces?' (pieces: '+it.pieces+')':''}${it.name?' ('+it.name+')':''}. Be honest and kind, like a stylist friend.\nReturn JSON only: {"verdict":"yes|almost|rethink","headline":"max 8 words","works":["…"],"change":["…"],"colour":"one line on colour near my face","line":"a City Boi one-liner, max 8 words"}`;
 try{const j=await AI.call('You are a men’s stylist. Judge only what you can see in the photo. Max 3 items per list.',user,{json:true,image:it.img,max:800});
  const o=AI.json(j.text);if(!o)throw new Error('down');it.ai={v:o.verdict,h:o.headline,at:Date.now()};touch(it);save();aiFill(run,tryHtml(o)+foot(j));render(1)}
 catch(e){aiFill(run,fbNote(e)+tryHtml(tryFallback(col)))}}

/* ---------- 4. agency brands, with sources ---------- */
async function findBrands(id){const a=find('agencies',id);if(!a)return;const run=aiOpen(a.name);
 const user=`Which brands has the agency "${a.name}" worked with in Saudi Arabia or the GCC in the last two years? Use search. Reply as lines in this exact form:\n- Brand: what they did (year)\nOnly include brands you found in the search results. Then one line starting "Contact:" with a public contact page if you found one.`;
 try{const j=await AI.call('You research advertising and PR agencies. Never invent clients. If nothing reliable is found, say so in one line.',user,{search:true,max:900});
  const names=[...new Set(j.text.split('\n').map(l=>(l.match(/^\s*[-*•]\s*\**([^:*]{2,40})\**\s*:/)||[])[1]).filter(Boolean).map(x=>x.trim()))].slice(0,12);
  AI.brands={id,names};aiFill(run,`${names.length?`<div class="kws">${names.map((n,i)=>`<button class="kw kwb" data-act="brandAdd" data-v="${i}">＋ ${esc(n)}</button>`).join('')}</div>`:''}<div class="aitext" dir="auto">${fmt(j.text)}</div>${srcs(j.sources)}${foot(j)}`)}
 catch(e){aiFill(run,fbNote(e)+`<a class="btn wide" href="${esc(gq(a.name+' Saudi Arabia clients'))}" target="_blank" rel="noopener">${esc(T('search'))} ↗</a>`)}}

/* ---------- 5 + 6. news and trend briefs, with sources (kept on this phone) ---------- */
const BRIEF={
 news:()=>`Summarise the most important news from the past 14 days about advertising, PR and influencer agencies, and brand campaigns, in Saudi Arabia and the GCC. Use search. Give 6 short bullets, each naming the agency or brand. Then a line "PR angles for me:" and 3 bullets on how this creator could use it:\n`+who(),
 trend:()=>`What fashion and lifestyle content is trending right now on Instagram and TikTok in Saudi Arabia (past 30 days): formats, sounds, styles, hashtags? Use search. 6 short bullets. Then a line "Ideas for City Boi:" and 3 bullets in this creator's style:\n`+who()};
async function brief(k){const run=aiOpen(T(k==='news'?'newsAI':'trendAI').replace('✦ ',''));
 try{const j=await AI.call('You write short, factual briefs. Only state what the search results support.',BRIEF[k](),{search:true,max:1100});
  AI.ls('brief_'+k,JSON.stringify({at:Date.now(),text:j.text,sources:j.sources||[]}));aiFill(run,`<div class="aitext" dir="auto">${fmt(j.text)}</div>${srcs(j.sources)}${foot(j)}`);render(1)}
 catch(e){aiFill(run,fbNote(e)+`<div class="qo">${(k==='news'?NEWS:QUICK.slice(3)).map(n=>`<a class="qbtn q-lilac" href="${n[1]}" target="_blank" rel="noopener">${esc(k==='news'?n[0]:T(n[0]))}<span>↗</span></a>`).join('')}</div>`)}}
function lastBrief(k){let o=null;try{o=JSON.parse(AI.ls('brief_'+k)||'null')}catch(e){}
 return`<button class="btn gold wide" data-act="aiBrief" data-v="${k}">${esc(T(k==='news'?'newsAI':'trendAI'))}</button>`+(o?`<div class="card lazy"><span class="lbl">${esc(T('lastRun'))}: ${esc(fmtDay(ds(new Date(o.at))))}</span><div class="aitext" dir="auto">${fmt(o.text)}</div>${srcs(o.sources)}</div>`:'')}

/* ---------- hook the buttons into the existing screens ---------- */
const _vNews=vNews;vNews=function(){return lastBrief('news')+_vNews()};
const _vTrends=vTrends;vTrends=function(){const h=_vTrends(),i=h.indexOf('<div class="card"><span class="lbl">'+esc(T('tagsToCheck')));return i<0?h+lastBrief('trend'):h.slice(0,i)+lastBrief('trend')+h.slice(i)};
const _vSaves=vSaves;vSaves=function(){return _vSaves().replace(/<button class="btn alt xs" data-act="saveIdea" data-v="([^"]+)">/g,(m,id)=>`<button class="btn gold xs" data-act="aiBreak" data-v="${id}">${esc(T('breakdown'))}</button>`+m)};
const _vFits=vFits;vFits=function(){return _vFits().replace(/<button class="x" data-act="fitDel" data-v="([^"]+)"/g,(m,id)=>{const o=find('outfits',id);return(o&&o.img?`<button class="btn gold xs" data-act="aiTry" data-v="outfits:${id}">${esc(T('tryIt'))}</button>${o.ai?`<span class="vb v-${esc(o.ai.v)}">${esc(T((VCL[o.ai.v]||VCL.almost)[0]))}</span>`:''}`:'')+m})};
const _vGlass=vGlass;vGlass=function(){return _vGlass().replace(/<button class="x" data-act="frameDel" data-v="([^"]+)"/g,(m,id)=>{const f=find('frames',id);return(f&&f.img?`<button class="btn gold xs" data-act="aiTry" data-v="frames:${id}">${esc(T('tryIt'))}</button>`:'')+m})};
const _agSheet=agSheet;agSheet=function(a){return _agSheet(a).replace(`<button class="btn okb wide" data-act="agCheck"`,`<button class="btn gold wide" data-act="aiBrands" data-v="${a.id}" style="margin-top:16px">${esc(T('findBrands'))}</button><button class="btn okb wide" data-act="agCheck"`)};
VIEWS.looks=vLooks;VIEWS.agencies=vAg;

/* which AI for which job: Auto, Gemini, Groq or OpenRouter. "Ready" comes from the Worker's last answer. */
function aiPickUI(){const rd=AI.ready(),ps=['auto','gemini','groq','openrouter'];
 const row=(task,label)=>`<div class="help" style="margin:10px 0 4px"><b>${esc(T(label))}</b></div><div class="opts">${ps.map(p=>`<button class="chip sm${AI.pickFor(task)===p?' on':''}" data-act="aiPick" data-v="${task}:${p}"${p!=='auto'&&rd&&!rd[p]?' style="opacity:.55"':''}>${esc(p==='auto'?T('aiAuto'):AINAME[p])}</button>`).join('')}</div>`;
 return `<span class="lbl" style="margin-top:14px">${esc(T('aiPickT'))}</span><div class="help" style="margin:0">${esc(T('aiPickH'))}</div>
 ${rd?`<div class="help" style="margin:6px 0 0">${['gemini','groq','openrouter','cloudflare'].map(p=>`${AINAME[p]} ${rd[p]?'✓':'· '+esc(T('aiNoKey'))}`).join(' · ')}</div>`:''}
 ${row('cap','aiTCap')}${row('sum','aiTSum')}${row('idea','aiTIdea')}`}
const _settings=settings;settings=function(){const h=_settings(),u=AI.url(),left=AI.left(),bp=AI.old();
 const box=`<span class="lbl">${esc(T('aiTitle'))}</span><div class="srow" style="border:0;padding-top:0"><span class="sp help" style="margin:0">${esc(T('aiHelp'))}</span><button class="sw" role="switch" aria-checked="${AI.on()}" data-act="aiToggle" aria-label="${esc(T('aiTitle'))}"></button></div>
 ${bp?`<div class="help">⚠️ ${esc(T('aiFound'))}</div>`:''}<input type="text" id="aiurl" placeholder="${esc(T('aiUrlPh'))}" value="${esc(u)}" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="url">
 <div class="row wrap"><button class="btn sm" data-act="aiSaveUrl">${esc(T('aiSaveUrl'))}</button><button class="btn alt sm" data-act="aiTest">${esc(T('aiTest'))}</button><span class="help" id="aimsg" style="margin:0">${left!=null?esc(T('aiLeft'))+': '+left:''}</span></div><span class="lbl">${S.lang==='ar'?'المساعدة والإصلاح':'Help and repair'}</span><div class="help">${S.lang==='ar'?'وش تسوي إذا الذكاء أو الحفظ أو جوال جديد احتاج شي. وفيها كود الـ Worker الجديد جاهز للنسخ.':'What to do if the AI, cloud save or a new phone needs attention. It also has the newest Worker code, ready to copy.'}</div><a class="btn alt sm" href="worker/" style="display:inline-block;margin:8px 0 4px;text-decoration:none">${S.lang==='ar'?'افتح صفحة المساعدة':'Open the help page'}</a>${aiPickUI()}`;
 const k='<span class="lbl">'+esc(T('about'))+'</span>';return h.includes(k)?h.replace(k,box+k):h};

Object.assign(A,{
 aiPick(v){const[t,p]=String(v).split(':');AI.setPick(t,p);$('sheet').innerHTML=settings()},
 aiPrompt(v){aiPrompt(v)},
 aiCopy(){copyText(AI.last||'')},
 aiBreak(v){breakdown(v)},
 bdSave(v){const s=find('saves',v);if(!s||!AI.bd||AI.bd.id!==v)return;const o=AI.bd.o;s.why=[o.why,o.steal].filter(Boolean).join(' · ');s.mine=[o.version,o.caption?'“'+o.caption+'”':''].filter(Boolean).join(' ');touch(s);save();$('sheet').innerHTML='';render(1);SAFE.toast(T('savedToPost'),'success')},
 aiTry(v){const[c,id]=v.split(':');tryIt(c,id)},
 aiBrands(v){findBrands(v)},
 brandAdd(v){const b=AI.brands;if(!b)return;const a=find('agencies',b.id),n=b.names[+v];if(!a||!n)return;const cur=a.brands.split(',').map(x=>x.trim()).filter(Boolean);if(!cur.includes(n))cur.push(n);a.brands=cur.join(', ');touch(a);save();
  const el=document.querySelector(`[data-act=brandAdd][data-v="${v}"]`);if(el){el.textContent='✓ '+n;el.disabled=true}render(1)},
 aiBrief(v){brief(v)},
 aiToggle(){AI.ls('aion',AI.on()?'0':'1');$('sheet').innerHTML=settings()},
 aiSaveUrl(){const v=(($('aiurl')||{}).value||'').trim().replace(/\/+$/,'');if(v&&!/^https:\/\/[^\s/]+\.[^\s]+$/.test(v)){SAFE.toast(T('aiNoUrl'),'error');return}AI.ls('aiurl',v);SAFE.toast('✓','success');$('sheet').innerHTML=settings()},
 // Really asks each AI one tiny question, so a tick means it answered just now.
 async aiTest(){const m=()=>$('aimsg'),say=t=>{const e=m();if(e)e.textContent=t},ar=S.lang==='ar',u=AI.url();say(T('aiThinking'));
  if(!AI.on()||!u||navigator.onLine===false){say(AI.why(new Error(!AI.on()?'off':!u?'nourl':'offline')));return}
  try{const at=u+'/ai/'+AI.tok(),o={credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'};let v=0,rd=null;try{const j=JSON.parse(await(await fetch(at,o)).text());v=j.v||0;rd=j.ready}catch(e){if(e&&e.name==='NetError')throw e}
   if(rd)AI.ls('aiready',JSON.stringify(rd));else rd=AI.ready()||{gemini:1,groq:1,openrouter:1,cloudflare:1};
   const R=[];for(const p of ['gemini','groq','openrouter','cloudflare'].filter(p=>rd[p])){say(R.concat(AINAME[p]+'…').join(' · '));let a={},st=0;
    try{const r=await fetch(at,Object.assign({method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify({system:'Reply with one word.',messages:[{role:'user',content:'Say OK'}],max:100,prefer:p,only:true})},o));st=r.status;a=await r.json()}catch(e){}
    if(typeof a.left==='number')AI.ls('aileft',JSON.stringify({d:ryToday(),n:a.left}));const w=(a.why||[]).join(' ');
    R.push(AINAME[p]+(a.src===p?' ✓':': '+(st===429||/\b429\b/.test(w)?T('aiSBusy'):/\b40[13]\b|api key/i.test(w)?T('aiSKey'):T('aiSDown'))))}
   say(R.join(' · ')+(v>=3?'':ar?'. الـ Worker كوده قديم ويطلب ذكاء متوقف. الخطوات في صفحة المساعدة تحت.':'. Your Worker has older code that asks for retired AI models. The help page below shows how to update it.'))}
  catch(e){say(T('aiDown'))}}
});
