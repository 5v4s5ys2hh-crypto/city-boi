// City Boi's own Cloudflare Worker. Separate from Big Plans: nothing here is shared.
// Routes:  POST /ai/<device code>   AI helper (Gemini first, Cloudflare Workers AI as backup)
//          GET  /ig/<code>          My stats (Instagram), only for codes listed in IG_CODE
// Secrets (Settings → Variables and Secrets): GEMINI_KEY, and later IG_TOKEN, IG_CODE.
// Bindings: KV namespace named SUBS (required), Workers AI named AI (optional backup).
// Optional variables: AI_DAILY (default 80 per device per day), ALLOW_ORIGIN, GEMINI_MODEL, CF_MODEL.
// Cron trigger (optional, for My stats): "0 3 * * *" keeps the Instagram token fresh.
const cors=env=>({'Access-Control-Allow-Origin':env.ALLOW_ORIGIN||'*','Access-Control-Allow-Methods':'POST,GET,OPTIONS','Access-Control-Allow-Headers':'content-type'});

const GEM_MODELS=env=>[env.GEMINI_MODEL,'gemini-flash-latest','gemini-2.5-flash','gemini-flash-lite-latest','gemini-2.5-flash-lite'].filter((x,i,a)=>x&&a.indexOf(x)===i);
async function gemini(env,model,system,msgs,json,max,img,search){
  const contents=msgs.map(m=>({role:m.role==='assistant'?'model':'user',parts:[{text:m.content}]}));
  if(img)contents[contents.length-1].parts.push({inline_data:{mime_type:'image/jpeg',data:img}});
  const body={systemInstruction:{parts:[{text:system}]},contents,generationConfig:Object.assign({temperature:.8,maxOutputTokens:Math.max(max,1024)*2},json&&!search?{responseMimeType:'application/json'}:{})};
  if(search)body.tools=[{google_search:{}}];
  const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/'+model+':generateContent',{method:'POST',headers:{'content-type':'application/json','x-goog-api-key':env.GEMINI_KEY},body:JSON.stringify(body)});
  if(!r.ok)throw new Error('gemini '+r.status);const j=await r.json(),c0=(j.candidates||[])[0]||{},p=(c0.content||{}).parts||[];
  const t=p.filter(x=>!x.thought).map(x=>x.text||'').join('').trim();if(!t)throw new Error('gemini empty');
  const sources=(((c0.groundingMetadata||{}).groundingChunks)||[]).map(g=>g.web).filter(Boolean).slice(0,8).map(w=>({uri:w.uri,title:w.title||''}));
  return{t,sources}}
async function cfai(env,system,msgs,max){const r=await env.AI.run(env.CF_MODEL||'@cf/meta/llama-3.1-8b-instruct',{messages:[{role:'system',content:system},...msgs],max_tokens:Math.min(max,1200)});
  const t=(r&&(r.response||r.result&&r.result.response))||'';if(!String(t).trim())throw new Error('cf empty');return String(t).trim()}

// City Boi: your own Instagram stats (Instagram API with Instagram Login; no Facebook Page needed).
// Secrets: IG_TOKEN (long-lived token from your Meta app) and IG_CODE (your City Boi device code(s), comma-separated).
// The token is renewed by the hourly cron every 6 days and kept in KV, so it doesn't run out after 60 days.
const IGV='https://graph.instagram.com/v22.0';
async function igTok(env){try{const o=JSON.parse(await env.SUBS.get('ig:tok')||'null');if(o&&o.base===String(env.IG_TOKEN||'').slice(-12)&&o.t)return o.t}catch(e){}return env.IG_TOKEN||''}
async function igGet(env,path,params){const u=new URL(IGV+path);for(const[k,v]of Object.entries(params||{}))u.searchParams.set(k,v);u.searchParams.set('access_token',await igTok(env));
  const r=await fetch(u);const j=await r.json().catch(()=>({}));if(!r.ok||j.error)throw new Error(String((j.error&&j.error.message)||('instagram '+r.status)).slice(0,200));return j}
async function igStats(env){
  const me=await igGet(env,'/me',{fields:'user_id,username,name,account_type,profile_picture_url,followers_count,follows_count,media_count'});
  const media=((await igGet(env,'/me/media',{fields:'id,caption,media_type,media_product_type,permalink,timestamp,like_count,comments_count,thumbnail_url,media_url',limit:'12'})).data||[]).slice(0,12);
  for(const m of media){m.caption=String(m.caption||'').slice(0,140);m.ins={};let ins=null;
    for(const met of ['views,reach,saved,shares,total_interactions','reach,saved,total_interactions']){try{ins=await igGet(env,'/'+m.id+'/insights',{metric:met});break}catch(e){}}
    if(ins)for(const x of ins.data||[])m.ins[x.name]=x.values&&x.values[0]?x.values[0].value:(x.total_value||{}).value}
  const now=Math.floor(Date.now()/1000),acct={};
  try{const a=await igGet(env,'/me/insights',{metric:'reach,views,accounts_engaged,total_interactions',period:'day',metric_type:'total_value',since:String(now-29*86400),until:String(now)});for(const x of a.data||[])acct[x.name]=(x.total_value||{}).value}catch(e){acct.error=e.message}
  const demo={};for(const b of ['country','city','age','gender']){try{const d=await igGet(env,'/me/insights',{metric:'follower_demographics',period:'lifetime',metric_type:'total_value',breakdown:b});
    const rows=((((d.data||[])[0]||{}).total_value||{}).breakdowns||[])[0];demo[b]=((rows&&rows.results)||[]).map(r=>({k:(r.dimension_values||[]).join(' '),v:r.value})).sort((x,y)=>y.v-x.v).slice(0,6)}catch(e){}}
  return{at:Date.now(),me,media,acct,demo}}
async function igRefresh(env,now){if(!env.IG_TOKEN)return;const last=+(await env.SUBS.get('ig:ref')||0);if(now-last<6*864e5)return;await env.SUBS.put('ig:ref',String(now));
  try{const r=await fetch('https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token='+encodeURIComponent(await igTok(env)));const j=await r.json();
    if(j&&j.access_token)await env.SUBS.put('ig:tok',JSON.stringify({t:j.access_token,base:String(env.IG_TOKEN).slice(-12),at:now}))}catch(e){}}

export default{
  async fetch(req,env){
    const c=cors(env);
    if(req.method==='OPTIONS')return new Response(null,{headers:c});
    const path=new URL(req.url).pathname;
    const gm=path.match(/^\/ig\/([A-Za-z0-9_-]{24,64})$/);
    if(gm&&req.method==='GET'){
      const jh={...c,'content-type':'application/json','cache-control':'no-store'};
      if(!env.IG_TOKEN)return new Response('{"error":"no token"}',{status:503,headers:jh});
      if(!String(env.IG_CODE||'').split(',').map(x=>x.trim()).filter(Boolean).includes(gm[1]))return new Response('{"error":"code"}',{status:403,headers:jh});
      const fresh=new URL(req.url).searchParams.get('fresh')==='1',hit=await env.SUBS.get('ig:cache');
      if(hit){const age=Date.now()-(JSON.parse(hit).at||0);if(age<(fresh?10*6e4:3*36e5))return new Response(hit,{headers:jh})}
      try{const out=JSON.stringify(await igStats(env));await env.SUBS.put('ig:cache',out,{expirationTtl:1209600});return new Response(out,{headers:jh})}
      catch(e){if(hit)return new Response(hit,{headers:jh});return new Response(JSON.stringify({error:String(e.message||e)}),{status:502,headers:jh})}
    }
    const am=path.match(/^\/ai\/([A-Za-z0-9_-]{24,64})$/);
    if(am&&req.method==='POST'){
      const jh={...c,'content-type':'application/json','cache-control':'no-store'};let b;
      const raw=await req.text();if(raw.length>400000)return new Response('{"error":"too big"}',{status:413,headers:jh});
      try{b=JSON.parse(raw)}catch(e){return new Response('{"error":"bad json"}',{status:400,headers:jh})}
      // City Boi extras: one small photo (base64 JPEG) and Google Search with sources. Gemini only.
      const img=typeof b.image==='string'&&b.image.length<=350000&&/^[A-Za-z0-9+/=]+$/.test(b.image)?b.image:'',search=!!b.search;
      const system=String(b.system||'').slice(0,6000),max=Math.min(Math.max(+b.max||800,100),1500);
      const msgs=(Array.isArray(b.messages)?b.messages:[]).slice(-12).map(m=>({role:m&&m.role==='assistant'?'assistant':'user',content:String((m&&m.content)||'').slice(0,6000)})).filter(m=>m.content);
      if(!msgs.length)return new Response('{"error":"empty"}',{status:400,headers:jh});
      const day=new Date(Date.now()+3*36e5).toISOString().slice(0,10),qk='q:'+am[1]+':'+day,n=+(await env.SUBS.get(qk)||0);
      if(n>=(+env.AI_DAILY||80))return new Response('{"error":"daily limit"}',{status:429,headers:jh});
      await env.SUBS.put(qk,String(n+1),{expirationTtl:172800});
      let text='',src='',why=[],sources=[];
      if(env.GEMINI_KEY)for(const m of GEM_MODELS(env)){try{const g=await gemini(env,m,system,msgs,!!b.json,max,img,search);text=g.t;sources=g.sources;src='gemini';break}catch(e){why.push(m+': '+e.message)}}
      if(!text&&env.AI&&!img&&!search){try{text=await cfai(env,system,msgs,max);src='cloudflare'}catch(e){why.push('cloudflare: '+e.message)}}
      if(!text)return new Response(JSON.stringify({error:'no ai',why:env.GEMINI_KEY||env.AI?why:['Add GEMINI_KEY or a Workers AI binding named AI']}),{status:503,headers:jh});
      return new Response(JSON.stringify({text,src,sources,left:(+env.AI_DAILY||80)-n-1}),{headers:jh});
    }
    return new Response('City Boi worker ok',{headers:c});
  },
  async scheduled(ev,env){try{await igRefresh(env,ev.scheduledTime||Date.now())}catch(e){}}
};
