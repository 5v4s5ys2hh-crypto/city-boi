// City Boi's own Cloudflare Worker, version 3. Separate from Big Plans: nothing here is shared.
// Routes:  POST /ai/<device code>              AI helper (Gemini, Groq, OpenRouter, Workers AI; always a model that exists today)
//          GET  /ig/<code>?part=…&fresh=1      My stats: profile, posts, audience, stories (+ saved story history)
//          GET  /ig/<code>/user/<username>     Watchlist: public numbers of another Creator/Business account
//          GET  /ig/<code>/tag/<hashtag>       Hashtag radar: top and recent posts (Meta allows 30 new tags per 7 days)
//          GET  /ig/<code>/tags                How many new hashtags are left this week
//          POST /ig/<code>/watch               Saves your watchlist and tags so the hourly job can refresh them
// Everything on /ig is READ-ONLY and only answers codes listed in IG_CODE.
// Secrets (Settings → Variables and Secrets): GEMINI_KEY, META_TOKEN (system user token), IG_CODE.
// Bindings: KV namespace named SUBS (required), Workers AI named AI (optional backup).
// Optional variables: AI_DAILY (default 80 per device per day), ALLOW_ORIGIN, GEMINI_MODEL, GROQ_MODELS, OR_MODELS, CF_MODEL, IG_USER_ID, GRAPH_V.
// Cron trigger: "0 * * * *" (every hour). Each run does one small job (Riyadh time):
//   every hour except 03–06: save story stats before they vanish · 03:00 profile + posts · 04:00 audience · 05:00 watchlist · 06:00 hashtags
const cors=env=>({'Access-Control-Allow-Origin':env.ALLOW_ORIGIN||'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS','Access-Control-Allow-Headers':'content-type'});

/* ---------- AI that looks after itself (v3) ----------
   Free AI models are switched off every few months. So this part tries the usual names first and, when they are gone,
   asks each company which models exist today and uses a free one. No model name here has to be right for ever.
   Keys live only in Cloudflare (Settings, Variables and Secrets): GEMINI_KEY, GROQ_KEY, OPENROUTER_KEY. Binding AI = Workers AI.
   Optional text variables, only if you want to force a model: GEMINI_MODEL, GROQ_MODELS, OR_MODELS, CF_MODEL (comma lists). */
const AI_V=3,AI_ORDER=['gemini','groq','openrouter','cloudflare'],AI_GONE={},AI_LIST={},AI_KEEP=6*36e5;
const aiReady=env=>AI_ORDER.filter(p=>({gemini:env.GEMINI_KEY,groq:env.GROQ_KEY,openrouter:env.OPENROUTER_KEY,cloudflare:env.AI})[p]);
const aiCsv=(...a)=>a.filter(Boolean).join(',').split(',').map(x=>x.trim()).filter(Boolean);
const aiFree=id=>id==='openrouter/free'||String(id).endsWith(':free');
const AI_FIRST={
  gemini:env=>[...aiCsv(env.GEMINI_MODEL),'gemini-flash-latest','gemini-flash-lite-latest'],
  groq:env=>[...aiCsv(env.GROQ_MODEL,env.GROQ_MODELS),'openai/gpt-oss-120b','openai/gpt-oss-20b'],
  openrouter:env=>[...aiCsv(env.OR_MODELS),'openrouter/free'].filter(aiFree),
  cloudflare:env=>[...aiCsv(env.CF_MODEL),'@cf/google/gemma-4-26b-a4b-it','@cf/qwen/qwen3.8-27b','@cf/meta/llama-3.3-70b-instruct-fp8-fast']};
const aiFetch=async(url,opt,ms)=>{const r=await fetch(url,Object.assign({signal:AbortSignal.timeout(Math.max(2000,Math.round(ms)||20000))},opt));
  if(!r.ok){let b='';try{b=(await r.text()).replace(/\s+/g,' ')}catch(e){}const er=new Error(r.status+' '+((b.match(/"message"\s*:\s*"([^"]{0,110})/)||[])[1]||b.slice(0,80)));er.status=r.status;er.gone=r.status===404||r.status===410||(r.status===400&&/decommission|deprecat|not found|does not exist|no longer|retired|not supported/i.test(b));throw er}
  return r.json()};
const aiClean=t=>{t=String(t==null?'':typeof t==='object'?JSON.stringify(t):t).replace(/<think>[\s\S]*?<\/think>/g,'').trim();if(!t)throw new Error('empty answer');return t};
const aiNum=s=>+((String(s).match(/\d+(\.\d+)?/)||['0'])[0]);
// Which models exist today. Kept for 6 hours while this Worker is awake.
async function aiFind(env,p,ms){
  const c=AI_LIST[p];if(c&&Date.now()-c.at<AI_KEEP)return c.list;let L=[];
  if(p==='gemini'){const j=await aiFetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1000',{headers:{'x-goog-api-key':env.GEMINI_KEY}},ms);
    const n=(j.models||[]).filter(m=>(m.supportedGenerationMethods||[]).includes('generateContent')).map(m=>String(m.name).replace(/^models\//,'')).filter(x=>/^gemini-/.test(x)&&!/image|tts|audio|live|embed|robot|computer|transcri|speech|latest/.test(x));
    const rank=x=>(/flash/.test(x)?1e4:0)+(/preview|exp|-\d{3,}/.test(x)?0:5e3)+aiNum(x)*100-(/lite/.test(x)?1:0);L=n.sort((a,b)=>rank(b)-rank(a))}
  if(p==='groq'){const j=await aiFetch('https://api.groq.com/openai/v1/models',{headers:{authorization:'Bearer '+env.GROQ_KEY}},ms);
    const rank=x=>/gpt-oss/.test(x)?3:/qwen/.test(x)?2:/llama/.test(x)?1:0;
    L=(j.data||[]).filter(m=>m.active!==false).map(m=>m.id).filter(x=>!/whisper|guard|tts|orpheus|speech|playai|embed|ocr/i.test(x)).sort((a,b)=>rank(b)-rank(a))}
  if(p==='openrouter'){const j=await aiFetch('https://openrouter.ai/api/v1/models',{},ms);
    L=(j.data||[]).filter(m=>aiFree(m.id)&&m.id!=='openrouter/free'&&!(+((m.pricing||{}).prompt)>0)&&!(+((m.pricing||{}).completion)>0)&&!/guard|safety|embed|code|image|audio/i.test(m.id)).sort((a,b)=>(b.created||0)-(a.created||0)).map(m=>m.id)}
  if(p==='cloudflare'&&env.AI&&env.AI.models){const a=await env.AI.models({task:'Text Generation',per_page:100});
    const old=m=>(m.properties||[]).some(x=>/deprecat/i.test(x.property_id||'')&&Date.parse(x.value)<Date.now()),rank=x=>/gemma/.test(x)?4:/qwen/.test(x)?3:/llama/.test(x)?2:/mistral|gpt-oss/.test(x)?1:0;
    L=(a||[]).filter(m=>!old(m)&&(!m.task||/text generation/i.test(m.task.name||''))).map(m=>String(m.name)).filter(x=>x.startsWith('@cf/')&&!/lora|guard|embed|code/i.test(x)).sort((a,b)=>rank(b)-rank(a))}
  if(L.length)AI_LIST[p]={at:Date.now(),list:L};return L}
// One question to one model. q = {system, msgs, json, max, img, search}
const aiOpen=async(url,key,m,q,ms,extra,more)=>{
  const h=Object.assign({'content-type':'application/json',authorization:'Bearer '+key},extra||{}),base={model:m,messages:[...(q.system?[{role:'system',content:q.system}]:[]),...q.msgs],max_tokens:Math.min(q.max+1024,2560)},plus=Object.assign({temperature:.8},more||{},q.json?{response_format:{type:'json_object'}}:{});
  const go=b=>aiFetch(url,{method:'POST',headers:h,body:JSON.stringify(b)},ms);let j;
  try{j=await go(Object.assign({},base,plus))}catch(e){if(e.status!==400||e.gone)throw e;j=await go(base)}
  return{text:aiClean((((j.choices||[])[0]||{}).message||{}).content)}};
const AI_CALL={
  async gemini(env,m,q,ms){
    const contents=q.msgs.map(x=>({role:x.role==='assistant'?'model':'user',parts:[{text:x.content}]}));if(q.img)contents[contents.length-1].parts.push({inline_data:{mime_type:'image/jpeg',data:q.img}});
    const body=Object.assign({contents,generationConfig:Object.assign({temperature:.8,maxOutputTokens:Math.max(q.max,1024)*2+1024},q.json&&!q.search?{responseMimeType:'application/json'}:{})},q.system?{systemInstruction:{parts:[{text:q.system}]}}:{},q.search?{tools:[{google_search:{}}]}:{});
    const j=await aiFetch('https://generativelanguage.googleapis.com/v1beta/models/'+m+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':env.GEMINI_KEY},body:JSON.stringify(body)},ms);
    const c0=(j.candidates||[])[0]||{},text=aiClean(((c0.content||{}).parts||[]).filter(x=>!x.thought).map(x=>x.text||'').join(''));
    return{text,sources:((c0.groundingMetadata||{}).groundingChunks||[]).map(g=>g.web).filter(Boolean).slice(0,8).map(w=>({uri:w.uri,title:w.title||''}))}},
  groq:(env,m,q,ms)=>aiOpen('https://api.groq.com/openai/v1/chat/completions',env.GROQ_KEY,m,q,ms,null,/gpt-oss/.test(m)?{reasoning_effort:'low'}:null),
  openrouter:(env,m,q,ms)=>aiOpen('https://openrouter.ai/api/v1/chat/completions',env.OPENROUTER_KEY,m,q,ms,{'X-Title':'City Boi'}),
  async cloudflare(env,m,q,ms){let t;const r=await Promise.race([env.AI.run(m,{messages:[...(q.system?[{role:'system',content:q.system}]:[]),...q.msgs],max_tokens:Math.min(q.max+800,2048)}),new Promise((_,no)=>{t=setTimeout(()=>no(new Error('too slow')),ms)})]).finally(()=>clearTimeout(t));
    return{text:aiClean(r&&(r.response||(r.result&&r.result.response)||(((r.choices||[])[0]||{}).message||{}).content))}}};
// Ask: the app's pick first, then the others. o = {prefer, only}. Gives {text,src,model,sources} or null, and fills why[].
async function aiAsk(env,q,o,why){
  o=o||{};why=why||[];const all=o.ms||44000,end=Date.now()+all,rd=aiReady(env),pick=AI_ORDER.includes(o.prefer)?o.prefer:'';
  const order=(q.img||q.search?['gemini']:o.only&&pick?[pick]:[pick,...AI_ORDER]).filter((x,i,a)=>x&&a.indexOf(x)===i&&rd.includes(x));
  for(const p of order){const seen=new Set();let dead=false;
    const go=async L=>{for(const m of L){if(dead||seen.has(m)||seen.size>=5||Date.now()-(AI_GONE[p+m]||0)<AI_KEEP||end-Date.now()<3000)continue;seen.add(m);
      try{const r=await AI_CALL[p](env,m,q,Math.min(q.search||q.img?30000:Math.min(20000,all*.5),end-Date.now()));return Object.assign({src:p,model:m,sources:[]},r)}
      catch(e){why.push(p+' '+String(e&&e.message||e).slice(0,120)+' ('+m+')');if(e&&e.gone||/no such model|not found|deprecat/i.test(String(e&&e.message)))AI_GONE[p+m]=Date.now();if(e&&(e.status===401||/api key/i.test(e.message||'')||/Timeout|Abort/.test(e.name||'')||e.message==='too slow'))dead=true}}return null};
    let r=await go(AI_FIRST[p](env));if(r)return r;
    if(!dead&&end-Date.now()>4000){let L=[];try{L=await aiFind(env,p,Math.min(10000,end-Date.now()))}catch(e){why.push(p+' '+String(e&&e.message||e).slice(0,80)+' (list of models)')}r=await go(L);if(r)return r}}
  return null}
const ready=env=>{const L=aiReady(env);return{gemini:L.includes('gemini'),groq:L.includes('groq'),openrouter:L.includes('openrouter'),cloudflare:L.includes('cloudflare')}};

/* ---------- Instagram through Meta's Graph API (read-only) ----------
   META_TOKEN is a system user token from your business portfolio ("never expires"), with only:
   instagram_basic, instagram_manage_insights, pages_read_engagement, pages_show_list.
   Free Workers allow 50 outside requests per run, so every part (and every hourly job) stays under that. */
const GV=env=>'https://graph.facebook.com/'+(env.GRAPH_V||'v22.0');
const KV={get:async(env,k)=>{try{return JSON.parse(await env.SUBS.get(k)||'null')}catch(e){return null}},put:(env,k,v,ttl)=>env.SUBS.put(k,JSON.stringify(v),ttl?{expirationTtl:ttl}:undefined)};
async function g(env,path,params){const u=new URL(GV(env)+path);for(const[k,v]of Object.entries(params||{}))u.searchParams.set(k,v);u.searchParams.set('access_token',env.META_TOKEN||'');
  const r=await fetch(u);const j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw new Error(String((j.error&&j.error.message)||('meta '+r.status)).slice(0,220));return j}
async function igId(env){if(env.IG_USER_ID)return String(env.IG_USER_ID);const c=await env.SUBS.get('meta:ig');if(c)return c;
  const a=await g(env,'/me/accounts',{fields:'name,instagram_business_account{id,username}',limit:'25'});
  const p=(a.data||[]).find(x=>x.instagram_business_account);if(!p)throw new Error('No Instagram account found. Check the Page is linked to Instagram and assigned to the system user.');
  await env.SUBS.put('meta:ig',p.instagram_business_account.id,{expirationTtl:2592000});return p.instagram_business_account.id}
async function pool(items,n,fn){const out=[];let i=0;await Promise.all(Array.from({length:Math.min(n,items.length)},async()=>{while(i<items.length){const k=i++;out[k]=await fn(items[k])}}));return out}
async function tryMetrics(env,id,groups,extra){for(const met of groups){try{const r=await g(env,'/'+id+'/insights',Object.assign({metric:met},extra||{}));const o={};
  for(const x of r.data||[])o[x.name]=x.values&&x.values[0]?x.values[0].value:(x.total_value||{}).value;return o}catch(e){}}return{}}
const rows=d=>{const b=((((d.data||[])[0]||{}).total_value||{}).breakdowns||[])[0];return((b&&b.results)||[]).map(r=>({k:(r.dimension_values||[]).join(' '),v:r.value})).sort((x,y)=>y.v-x.v).slice(0,12)};

const PARTS={
  async profile(env,ig){
    const me=await g(env,'/'+ig,{fields:'id,username,name,biography,profile_picture_url,followers_count,follows_count,media_count'});
    const now=Math.floor(Date.now()/1000);let acct={};
    for(const met of ['reach,views,accounts_engaged,total_interactions,profile_views,follows_and_unfollows','reach,views,accounts_engaged,total_interactions','reach,accounts_engaged,total_interactions']){
      try{const a=await g(env,'/'+ig+'/insights',{metric:met,period:'day',metric_type:'total_value',since:String(now-29*86400),until:String(now)});acct={};for(const x of a.data||[])acct[x.name]=(x.total_value||{}).value;break}catch(e){acct={error:e.message}}}
    return{me,acct}},
  async posts(env,ig){
    const media=((await g(env,'/'+ig+'/media',{fields:'id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count,thumbnail_url,media_url',limit:'18'})).data||[]).slice(0,18);
    const FULL='views,reach,saved,shares,total_interactions,follows,profile_visits',MID='views,reach,saved,shares,total_interactions';
    await pool(media,5,async m=>{m.caption=String(m.caption||'').slice(0,1000);
      m.ins=await tryMetrics(env,m.id,m.media_product_type==='REELS'?[MID,'reach,saved,total_interactions']:[FULL,MID])});
    return{media}},
  async audience(env,ig){const aud={},jobs=[];
    for(const[name,met,extra]of[['follower','follower_demographics',{period:'lifetime'}],['engaged','engaged_audience_demographics',{period:'lifetime',timeframe:'this_month'}],['reached','reached_audience_demographics',{period:'lifetime',timeframe:'this_month'}]])
      for(const b of ['city','country','age','gender'])jobs.push([name,met,extra,b]);
    await pool(jobs,4,async([name,met,extra,b])=>{const o=aud[name]=aud[name]||{};try{o[b]=rows(await g(env,'/'+ig+'/insights',Object.assign({metric:met,metric_type:'total_value',breakdown:b},extra)))}catch(e){o.err=e.message}});
    return{aud}},
  async stories(env,ig){
    const list=((await g(env,'/'+ig+'/stories',{fields:'id,media_type,media_product_type,permalink,timestamp,thumbnail_url,media_url',limit:'10'})).data||[]).slice(0,10);
    await pool(list,5,async s=>{s.ins=await tryMetrics(env,s.id,['reach,views,replies,shares,total_interactions,follows,profile_visits','reach,views,replies,shares','reach,replies']);
      try{const r=rows(await g(env,'/'+s.id+'/insights',{metric:'navigation',metric_type:'total_value',breakdown:'story_navigation_action_type'}));if(r.length)s.nav=Object.fromEntries(r.map(x=>[x.k,x.v]))}catch(e){}});
    const hist=await KV.get(env,'ig:storyhist')||{},now=Date.now();
    for(const s of list)hist[s.id]={id:s.id,ts:s.timestamp,type:s.media_type,perm:s.permalink,m:s.ins||{},nav:s.nav||null,at:now};
    const keep=Object.values(hist).sort((a,b)=>String(b.ts).localeCompare(String(a.ts))).slice(0,400);await KV.put(env,'ig:storyhist',Object.fromEntries(keep.map(x=>[x.id,x])));
    return{stories:list}}
};
const PART_KEYS=Object.keys(PARTS);
async function buildPart(env,part){let rec;try{const ig=await igId(env);rec={at:Date.now(),data:await PARTS[part](env,ig)}}
  catch(e){const old=await KV.get(env,'ig:p:'+part);rec=old?Object.assign(old,{err:String(e.message||e)}):{at:0,data:{},err:String(e.message||e)}}
  await KV.put(env,'ig:p:'+part,rec,2592000);return rec}
async function bundle(env){const out={at:{},err:{}};for(const p of PART_KEYS){const r=await KV.get(env,'ig:p:'+p);if(!r)continue;Object.assign(out,r.data||{});out.at[p]=r.at;if(r.err)out.err[p]=r.err}
  const h=await KV.get(env,'ig:storyhist')||{};out.storyHist=Object.values(h).sort((a,b)=>String(b.ts).localeCompare(String(a.ts)));out.demo=out.aud&&out.aud.follower||{};return out}

async function lookupUser(env,name){const ig=await igId(env);
  const f=m=>`business_discovery.username(${name}){username,name,biography,website,profile_picture_url,followers_count,follows_count,media_count,media.limit(12){${m}}}`;
  const lite=f('id,caption,like_count,comments_count,timestamp,media_type,permalink,media_url');let j;
  if(await env.SUBS.get('meta:bdlite'))j=await g(env,'/'+ig,{fields:lite});
  else try{j=await g(env,'/'+ig,{fields:f('id,caption,like_count,comments_count,timestamp,media_type,media_product_type,permalink,media_url,thumbnail_url')})}
  catch(e){if(!/field/i.test(String(e.message)))throw e;j=await g(env,'/'+ig,{fields:lite});await env.SUBS.put('meta:bdlite','1',{expirationTtl:2592000})}const u=j.business_discovery||{};u.media=((u.media||{}).data||[]).map(m=>Object.assign(m,{caption:String(m.caption||'').slice(0,1000)}));return u}
async function tagsUsed(env){const o=await KV.get(env,'ig:tagsused')||{},cut=Date.now()-7*864e5;for(const k of Object.keys(o))if(o[k]<cut)delete o[k];return o}
async function lookupTag(env,tag){const ig=await igId(env),used=await tagsUsed(env);
  if(!used[tag]&&Object.keys(used).length>=30)throw Object.assign(new Error('tag limit'),{code:429});
  let id=await env.SUBS.get('ig:tagid:'+tag);
  if(!id){const s=await g(env,'/ig_hashtag_search',{user_id:ig,q:tag});id=((s.data||[])[0]||{}).id;if(!id)throw new Error('Hashtag not found');await env.SUBS.put('ig:tagid:'+tag,id)}
  if(!used[tag]){used[tag]=Date.now();await KV.put(env,'ig:tagsused',used)}
  const fields='id,caption,media_type,like_count,comments_count,permalink,timestamp,media_url';
  const get=async e=>{try{return((await g(env,'/'+id+'/'+e,{user_id:ig,fields,limit:'12'})).data||[]).map(m=>Object.assign(m,{caption:String(m.caption||'').slice(0,1000)}))}catch(x){return[]}};
  const[top,recent]=await Promise.all([get('top_media'),get('recent_media')]);return{tag,top,recent,left:30-Object.keys(used).length}}

async function cached(env,key,fresh,maxAge,fn){const hit=await KV.get(env,key);if(hit&&Date.now()-hit.at<(fresh?10*6e4:maxAge))return hit;
  try{const rec={at:Date.now(),data:await fn()};await KV.put(env,key,rec,2592000);return rec}catch(e){if(e.code===429)throw e;if(hit)return Object.assign(hit,{err:String(e.message||e)});throw e}}

async function hourly(env,t){if(!env.META_TOKEN)return;const h=new Date(t+3*36e5).getUTCHours();
  if(h<3||h>6)await buildPart(env,'stories');
  if(h===3){await buildPart(env,'profile');await buildPart(env,'posts')}
  if(h===4)await buildPart(env,'audience');
  const w=await KV.get(env,'ig:watch')||{};
  if(h===5)for(const u of(w.users||[]).slice(0,20)){try{await cached(env,'ig:u:'+u,true,0,()=>lookupUser(env,u))}catch(e){}}
  if(h===6)for(const tg of(w.tags||[]).slice(0,10)){try{await cached(env,'ig:t:'+tg,true,0,()=>lookupTag(env,tg))}catch(e){}}}

// ---- Cloud save (automatic, no sign-in) ----------------------------------------------------
// PUT  /save/<code>?score=&dev=&seen=[&force=1]  saves the app's data (the code is 24 random hex from the app)
// GET  /save/<code>                               latest copy   ->  {"meta":{...},"data":{...}}
// GET  /save/<code>/days                          end-of-day copies kept for 31 days
// GET  /save/<code>/day/YYYY-MM-DD                one of those copies
// Never lets a copy with clearly less in it, or an older copy from another phone, overwrite the
// cloud without the person agreeing (409). Uses the SUBS KV binding. One KV write per save.
async function cloudSave(req,env,c){
  const u=new URL(req.url),m=u.pathname.match(/^\/save\/([a-f0-9]{24})(?:\/(days|day\/(\d{4}-\d\d-\d\d)))?$/);if(!m)return null;
  const jh={...c,'Access-Control-Allow-Methods':'GET,PUT,OPTIONS','content-type':'application/json','cache-control':'no-store'},J=(o,s)=>new Response(JSON.stringify(o),{status:s||200,headers:jh});
  if(req.method==='OPTIONS')return new Response(null,{headers:jh});
  if(!env.SUBS)return J({error:'no storage'},503);
  const k='save:'+m[1],q=u.searchParams;
  if(req.method==='GET'){
    if(m[2]==='days'){const l=await env.SUBS.list({prefix:k+':'});return J({days:l.keys.map(x=>Object.assign({day:x.name.slice(-10)},x.metadata||{})).sort((a,b)=>b.day.localeCompare(a.day))})}
    const r=await env.SUBS.getWithMetadata(m[3]?k+':'+m[3]:k);if(r.value==null)return J({error:'none'},404);
    return new Response('{"meta":'+JSON.stringify(r.metadata||{})+',"data":'+r.value+'}',{headers:jh})}
  if(req.method==='PUT'){
    const t=await req.text();if(t.length>20e6)return J({error:'too big'},413);try{JSON.parse(t)}catch(e){return J({error:'bad json'},400)}
    const score=+q.get('score')||0,dev=String(q.get('dev')||'').slice(0,64),seen=+q.get('seen')||0,force=q.get('force')==='1';
    const old=await env.SUBS.getWithMetadata(k,{type:'stream'}),om=old.metadata;try{if(old.value)await old.value.cancel()}catch(e){}
    if(om&&!force){
      if(om.dev&&om.dev!==dev&&om.at>seen)return J({error:'other',meta:om},409);
      if(score<(om.score||0)-Math.max(3,Math.round((om.score||0)*.05)))return J({error:'less',meta:om},409)}
    const at=Date.now(),day=new Date(at+3*36e5).toISOString().slice(0,10),meta={at,score,dev,day};
    if(om&&om.day&&om.day!==day){const prev=await env.SUBS.get(k);if(prev)await env.SUBS.put(k+':'+om.day,prev,{metadata:om,expirationTtl:31*86400})}
    await env.SUBS.put(k,t,{metadata:meta});
    return J({ok:true,at})}
  return J({error:'method'},405)}

export default{
  async fetch(req,env){
    const c=cors(env);
    {const sv=await cloudSave(req,env,c);if(sv)return sv}
    if(req.method==='OPTIONS')return new Response(null,{headers:c});
    const url=new URL(req.url),path=url.pathname,fresh=url.searchParams.get('fresh')==='1';
    const gm=path.match(/^\/ig\/([A-Za-z0-9_-]{24,64})(?:\/(user|tag|tags|watch)(?:\/([A-Za-z0-9._]{1,60}))?)?$/);
    if(gm){
      const jh={...c,'content-type':'application/json','cache-control':'no-store'},J=(o,s)=>new Response(JSON.stringify(o),{status:s||200,headers:jh});
      if(!env.META_TOKEN)return J({error:'no token'},503);
      if(!String(env.IG_CODE||'').split(',').map(x=>x.trim()).filter(Boolean).includes(gm[1]))return J({error:'code'},403);
      const kind=gm[2]||'',arg=String(gm[3]||'').toLowerCase();
      try{
        if(kind==='watch'){if(req.method!=='POST')return J({error:'method'},405);const b=await req.json().catch(()=>({}));
          const clean=(a,re)=>[...new Set((Array.isArray(a)?a:[]).map(x=>String(x).toLowerCase().replace(/^[@#]/,'')).filter(x=>re.test(x)))].slice(0,30);
          await KV.put(env,'ig:watch',{users:clean(b.users,/^[a-z0-9._]{1,30}$/),tags:clean(b.tags,/^[a-z0-9_]{1,60}$/),at:Date.now()});return J({ok:true})}
        if(req.method!=='GET')return J({error:'method'},405);
        if(kind==='user'){if(!/^[a-z0-9._]{1,30}$/.test(arg))return J({error:'username'},400);return J(await cached(env,'ig:u:'+arg,fresh,6*36e5,()=>lookupUser(env,arg)))}
        if(kind==='tag'){if(!/^[a-z0-9_]{1,60}$/.test(arg))return J({error:'hashtag'},400);return J(await cached(env,'ig:t:'+arg,fresh,6*36e5,()=>lookupTag(env,arg)))}
        if(kind==='tags'){const u=await tagsUsed(env);return J({left:30-Object.keys(u).length,used:Object.keys(u)})}
        const part=url.searchParams.get('part')||'';
        if(PART_KEYS.includes(part)){const old=await KV.get(env,'ig:p:'+part);if(!old||!old.at||Date.now()-old.at>(fresh?10*6e4:6*36e5))await buildPart(env,part)}
        else for(const p of ['profile','posts']){const old=await KV.get(env,'ig:p:'+p);if(!old||!old.at)await buildPart(env,p)}
        return J(await bundle(env));
      }catch(e){return J({error:String(e.message||e)},e.code===429?429:502)}
    }
    const am=path.match(/^\/ai\/([A-Za-z0-9_-]{24,64})$/);
    if(am&&req.method==='GET')return new Response(JSON.stringify({v:AI_V,ready:ready(env)}),{headers:{...c,'content-type':'application/json','cache-control':'no-store'}});
    if(am&&req.method==='POST'){
      const jh={...c,'content-type':'application/json','cache-control':'no-store'};let b;
      const raw=await req.text();if(raw.length>400000)return new Response('{"error":"too big"}',{status:413,headers:jh});
      try{b=JSON.parse(raw)}catch(e){return new Response('{"error":"bad json"}',{status:400,headers:jh})}
      // City Boi extras: one small photo (base64 JPEG) and Google Search with sources. Gemini only.
      const img=typeof b.image==='string'&&b.image.length<=350000&&/^[A-Za-z0-9+/=]+$/.test(b.image)?b.image:'',search=!!b.search;
      const system=String(b.system||'').slice(0,6000),max=Math.min(Math.max(+b.max||800,100),1500);
      const msgs=(Array.isArray(b.messages)?b.messages:[]).slice(-12).map(m=>({role:m&&m.role==='assistant'?'assistant':'user',content:String((m&&m.content)||'').slice(0,12000)})).filter(m=>m.content);
      if(!msgs.length)return new Response('{"error":"empty"}',{status:400,headers:jh});
      const day=new Date(Date.now()+3*36e5).toISOString().slice(0,10),qk='q:'+am[1]+':'+day,n=+(await env.SUBS.get(qk)||0);
      if(n>=(+env.AI_DAILY||80))return new Response('{"error":"daily limit"}',{status:429,headers:jh});
      await env.SUBS.put(qk,String(n+1),{expirationTtl:172800});
      const why=[],rd=ready(env),pick=AI_ORDER.includes(b.prefer)?b.prefer:'';
      // the app's pick first, then the rest. Photos and web search are Gemini only.
      const a=await aiAsk(env,{system,msgs,json:!!b.json,max,img,search},{prefer:pick,only:!!b.only,ms:40000},why);
      if(!a)return new Response(JSON.stringify({error:'no ai',v:AI_V,why:why.length?why:['Add GEMINI_KEY or a Workers AI binding named AI'],ready:rd}),{status:503,headers:jh});
      const{text,src,model,sources}=a;
      return new Response(JSON.stringify({v:AI_V,text,src,model,sources,ready:rd,picked:pick&&pick!==src?pick:'',left:(+env.AI_DAILY||80)-n-1}),{headers:jh});
    }
    return new Response('City Boi worker ok',{headers:c});
  },
  async scheduled(ev,env,ctx){ctx.waitUntil(hourly(env,ev.scheduledTime||Date.now()).catch(()=>{}))}
};
