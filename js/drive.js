/* City Boi: keeping data safe (adapted from Big Plans).
   - Saved on the phone first. Backed up to a hidden Google Drive folder that only this app can see.
   - City Boi's Drive files all start with "cityboi-", so they never mix with Big Plans' files.
   - A copy with less in it never overwrites a fuller one without asking.
   - Notices when another copy (for example Safari) wrote to Drive, and offers to merge.
   - Keeps one Drive version per day for 30 days and one per week (Sundays) for a year.
   - Restore shows what is inside first, can merge instead of replace, and can be undone.
   - Export / import a backup file (a copy outside Google), with a monthly reminder. */
/* City Boi is separate from Big Plans. One time only (v5.6): if backup was already running on the
   Google ID it used to borrow, keep a copy of that ID in City Boi's own setting so backups don't stop.
   After that nothing is read from Big Plans. Replace it any time with City Boi's own Client ID. */
try{if(!localStorage.getItem(KEY+'.gdcid')&&!localStorage.getItem(KEY+'.cidsep')){const o=localStorage.getItem('planner27_v1.gdcid');if(o&&localStorage.getItem(KEY+'.gdon')==='1')localStorage.setItem(KEY+'.gdcid',o)}localStorage.setItem(KEY+'.cidsep','1')}catch(e){}
const GD={
 own:()=>{try{return localStorage.getItem(KEY+'.gdcid')||''}catch(e){return''}},
 sharedCid:()=>'',
 cid:()=>GD.own(),
 on:()=>{try{return localStorage.getItem(KEY+'.gdon')==='1'}catch(e){return false}},
 tok:null,exp:0,timer:null,first:0,pending:false,last:'',lastBody:'',fid:'',need:false,conflict:null,
 seen:0,
 msg(t,quiet){GD.last=t;if(!quiet&&!/…$/.test(t))SAFE.toast(t,/^(Could not|تعذر)/.test(t)?'error':/^(Backed up|انحفظ)/.test(t)?'success':'info');const e=$('gdmsg');if(e)e.textContent=t},
 load(){return new Promise((res,rej)=>{if(window.google&&google.accounts&&google.accounts.oauth2)return res();const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=res;s.onerror=()=>rej(new Error(S.lang==='ar'?'يبدو إنك بدون نت':'You look offline'));document.head.appendChild(s)})},
 auth(interactive){if(GD.tok&&Date.now()<GD.exp-60000)return Promise.resolve(GD.tok);if(!GD.cid())return Promise.reject(new Error(T('driveNoId')));
  if(!(window.google&&google.accounts&&google.accounts.oauth2))return GD.load().then(()=>GD.auth(interactive));
  return new Promise((res,rej)=>{const c=google.accounts.oauth2.initTokenClient({client_id:GD.cid(),scope:'https://www.googleapis.com/auth/drive.appdata',prompt:interactive?'':'none',
   callback:r=>{if(r.access_token){GD.tok=r.access_token;GD.exp=Date.now()+(+r.expires_in||3600)*1000;res(GD.tok)}else rej(new Error(r.error||'Sign-in was not completed'))},
   error_callback:e=>rej(new Error(e&&e.type==='popup_failed_to_open'?'the sign-in window was blocked. Open City Boi in Safari (not the Home Screen icon), allow pop-ups, and try again':(e&&e.type)||'Sign-in was blocked'))});c.requestAccessToken()})},
 async api(url,opt,i){const t=await GD.auth(i);const r=await fetch(url,Object.assign({},opt||{},{headers:Object.assign({Authorization:'Bearer '+t},(opt&&opt.headers)||{})}));if(!r.ok)throw new Error('Drive said '+r.status);return r},
 async findName(name,i){const r=await GD.api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q='+encodeURIComponent("name='"+name+"'")+'&fields=files(id,modifiedTime,appProperties)',null,i);const j=await r.json();return(j.files&&j.files[0])||null},
 find(i){return GD.findName('cityboi-backup.json',i)},
 async meta(id,i){const r=await GD.api('https://www.googleapis.com/drive/v3/files/'+id+'?fields=id,modifiedTime,appProperties',null,i);return r.json()},
 props(extra){const c=SAFE.counts(S);return Object.assign({dev:SAFE.dev(),score:String(SAFE.score(c)),items:String(c.items),notes:String(c.notes),v:'1'},extra||{})},
 async upFile(name,body,extra,id,i){const b='cb'+Date.now(),n='\r\n',meta=id?{appProperties:GD.props(extra)}:{name,parents:['appDataFolder'],appProperties:GD.props(extra)};
  const mp='--'+b+n+'Content-Type: application/json; charset=UTF-8'+n+n+JSON.stringify(meta)+n+'--'+b+n+'Content-Type: application/json'+n+n+body+n+'--'+b+'--';
  if(!id){const f=await GD.findName(name,i);if(f)id=f.id}
  const r=await GD.api('https://www.googleapis.com/upload/drive/v3/files'+(id?'/'+id:'')+'?uploadType=multipart&fields=id,modifiedTime',{method:id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:mp},i);return r.json()},
 async remoteScore(f,i){const ap=f.appProperties||{};if(ap.score!=null)return+ap.score;const r=await GD.api('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media',null,i);return SAFE.score(SAFE.counts(await r.json()))},
 /* i = tapped by the person. force = they already agreed to overwrite. */
 async push(i,force){const body=JSON.stringify(S);if(body===GD.lastBody&&!i){GD.pending=false;return}
  if(SAFE.empty(S)&&!force){GD.pending=false;if(i)SAFE.toast(S.lang==='ar'?'ما فيه شي ينحفظ للحين، فنسختك في درايف ما تغيرت.':'Nothing to back up yet, so your Drive backup was left as it is.','info');return}
  let f=GD.fid?await GD.meta(GD.fid,i).catch(e=>{if(/ 404$/.test(e.message)){GD.fid='';return null}throw e}):null;if(!f)f=await GD.find(i);
  if(f&&!force){const ap=f.appProperties||{},mt=Date.parse(f.modifiedTime)||0;
   if(ap.dev&&ap.dev!==SAFE.dev()&&mt>GD.seen){GD.conflict={other:1,id:f.id};GD.pending=false;if(tab==='home')render(1);return}
   if(SAFE.lessThan(SAFE.score(SAFE.counts(S)),await GD.remoteScore(f,i))){GD.conflict={other:0,id:f.id};GD.pending=false;if(tab==='home')render(1);return}}
  const res=await GD.upFile('cityboi-backup.json',body,{},f&&f.id,i);GD.fid=res.id||GD.fid;GD.seen=Date.parse(res.modifiedTime)||Date.now();SAFE.ls('seen',String(GD.seen));
  GD.lastBody=body;GD.pending=false;GD.conflict=null;SAFE.ls('gdlast',String(Date.now()));
  GD.msg((S.lang==='ar'?'انحفظ في درايف الساعة ':'Backed up to Drive at ')+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}),!i);
  GD.version(body).catch(()=>{})},
 /* One version file per day, refreshed at most every 30 minutes; old ones pruned. */
 async version(body){const d=ds(new Date()),last=+(SAFE.ls('verAt')||0);if(SAFE.ls('verDay')===d&&Date.now()-last<18e5)return;
  await GD.upFile('cityboi-'+d+'.json',body,{day:d});SAFE.ls('verDay',d);SAFE.ls('verAt',String(Date.now()));
  if(SAFE.ls('pruned')!==d){SAFE.ls('pruned',d);const L=await GD.versions(false),now=new Date(d+'T00:00:00');
   for(const f of L){const fd=new Date(f.day+'T00:00:00'),age=(now-fd)/864e5;if(age>30&&!(fd.getDay()===0&&age<=366))await GD.api('https://www.googleapis.com/drive/v3/files/'+f.id,{method:'DELETE'},false).catch(()=>{})}}},
 async versions(i){const r=await GD.api('https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&pageSize=500&q='+encodeURIComponent("name contains 'cityboi-2'")+'&fields=files(id,name,modifiedTime,appProperties)',null,i);const j=await r.json();
  return(j.files||[]).map(f=>({id:f.id,day:(f.name.match(/(\d{4}-\d\d-\d\d)/)||[])[1],mt:f.modifiedTime,ap:f.appProperties||{}})).filter(f=>f.day).sort((a,b)=>b.day.localeCompare(a.day))},
 async pull(){const head=`<div class="row"><h2 class="sp">${esc(T('restore'))}</h2><button class="iconbtn" data-act="closeSheet" aria-label="${esc(T('close'))}">✕</button></div>`;
  $('sheet').innerHTML=`<div class="sheet" data-act="closeSheet"><div>${head}<div class="help">${esc(T('loading'))}</div></div></div>`;
  const[f,L]=await Promise.all([GD.find(true),GD.versions(true).catch(()=>[])]);
  const loc=S.lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB',fmtT=t=>new Date(t).toLocaleString(loc,{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),
   sub=ap=>ap.items!=null?`${ap.items} ${T('items')} · ${ap.notes||0} ${T('notes')}`:'',
   row=(id,t,s)=>`<button class="vrow" data-act="safeOpen" data-v="${id}"><b>${esc(t)}</b><span class="help">${esc(s)}</span></button>`;
  $('sheet').innerHTML=`<div class="sheet" data-act="closeSheet"><div>${head}<p class="help">${esc(T('pick'))}</p>
  ${f?row(f.id,T('latest')+' · '+fmtT(f.modifiedTime),sub(f.appProperties||{})):`<div class="help">${esc(T('noMain'))}</div>`}
  ${L.length?`<span class="lbl">${esc(T('daily'))}</span>`+L.map(v=>row(v.id,new Date(v.day+'T12:00:00').toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'}),sub(v.ap))).join(''):''}</div></div>`},
 async open(id){const r=await GD.api('https://www.googleapis.com/drive/v3/files/'+id+'?alt=media',null,true);SAFE.preview(await r.json(),'Google Drive')},
 sched(){if(!GD.on())return;GD.pending=true;const now=Date.now();if(!GD.first)GD.first=now;clearTimeout(GD.timer);GD.timer=setTimeout(()=>{GD.timer=0;GD.first=0;GD.sync()},Math.max(0,Math.min(2000,GD.first+15000-now)))},
 async sync(){if(!GD.on()||!GD.pending||!navigator.onLine)return;if(typeof CS!=='undefined'&&CS.ok()&&!(GD.tok&&Date.now()<GD.exp-60000)){GD.pending=false;return}try{await GD.push(false);GD.setNeed(false)}catch(e){GD.msg(T('signExpired'),true);GD.setNeed(true)}},
 setNeed(v){if(GD.need===v)return;GD.need=v;if(tab==='home')render(1)},
 check(){if(!GD.on()||!navigator.onLine||(GD.tok&&Date.now()<GD.exp-60000))return;if(typeof CS!=='undefined'&&CS.ok()){GD.setNeed(false);return}GD.auth(false).then(()=>{GD.setNeed(false);if(GD.pending)GD.sync()}).catch(()=>GD.setNeed(true))}
};

const SAFE={
 ls(k,v){try{if(v===undefined)return localStorage.getItem(KEY+'.'+k);if(v===null)localStorage.removeItem(KEY+'.'+k);else localStorage.setItem(KEY+'.'+k,v)}catch(e){return null}},
 dev(){let d=SAFE.ls('dev');if(!d){d=uid()+uid();SAFE.ls('dev',d)}return d},
 /* What a copy holds: saved items (anything with an id that isn't an untouched starter item) and filled-in notes. */
 counts(o){let items=0,notes=0;const SKIP={v:1,lang:1,theme:1,name:1,handle:1,del:1,lastExport:1,lastSound:1,design:1,look:1,lookPair:1,motion:1,bar:1};
  const walk=(x,top)=>{if(Array.isArray(x)){x.forEach(y=>{if(y&&typeof y==='object'&&y.seed&&!y.mod)return;if(y&&typeof y==='object'&&y.id!=null)items++;walk(y)});return}
   if(x&&typeof x==='object'){for(const k in x){if(top&&SKIP[k])continue;const v=x[k];if(typeof v==='string'&&v.trim().length>2&&!/^(data:|https?:)/.test(v)&&k!=='id')notes++;else walk(v)}}};
  walk(o||S,true);return{items,notes}},
 score(c){return c.items*2+c.notes},
 empty(o){return SAFE.score(SAFE.counts(o))===0},
 lessThan(local,remote){return local<remote-Math.max(3,Math.round(remote*0.05))},
 ago(t){if(!t)return T('never');const m=Math.round((Date.now()-t)/6e4);if(m<1)return T('justNow');if(m<60)return m+' '+T('minAgo');const h=Math.round(m/60);if(h<24)return h+' '+T('hAgo');const d=Math.round(h/24);return d+' '+(d===1?T('dayAgo'):T('daysAgo'))},
 clone(o){return JSON.parse(JSON.stringify(o))},

 /* Merge two copies without losing anything: lists join by id (newest edit wins), filled fields win over
    empty ones, two different long texts are both kept, and anything deleted on either side stays deleted. */
 merge(L,R){
  const isE=v=>v==null||v===''||v===0||v===false||(Array.isArray(v)&&v.every(isE))||(typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>isE(v[k])));
  const t=x=>(x&&(x.mod||x.ts))||0;
  const byId=(a,b)=>{const m=new Map();a.forEach(x=>m.set(x.id,x));b.forEach(x=>{const l=m.get(x.id);if(!l)m.set(x.id,x);else if(t(x)>t(l))m.set(x.id,x)});return[...m.values()]};
  const deep=(l,r,key)=>{
   if(r===undefined)return l;if(isE(l))return SAFE.clone(r);if(isE(r))return l;
   if(Array.isArray(l)&&Array.isArray(r)){const ids=x=>x&&typeof x==='object'&&x.id!=null;
    if(l.every(ids)&&r.every(ids))return byId(l,r);
    if(l.every(x=>typeof x!=='object')&&r.every(x=>typeof x!=='object'))return[...new Set([...l,...r])];
    const n=Math.max(l.length,r.length),o=[];for(let i=0;i<n;i++)o.push(deep(l[i],r[i],key));return o}
   if(typeof l==='object'&&typeof r==='object'&&!Array.isArray(l)&&!Array.isArray(r)){const o={};new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>o[k]=k==='del'?Object.assign({},r[k],l[k]):deep(l[k],r[k],k));return o}
   if(typeof l==='string'&&typeof r==='string'&&l!==r&&l.length>40&&r.length>40){if(l.includes(r))return l;if(r.includes(l))return r;return l+'\n\n— '+(S.lang==='ar'?'من نسختك الثانية':'from your other copy')+' —\n'+r}
   return l};
  const out=deep(SAFE.clone(L),SAFE.clone(R),'');const del=out.del||{};
  const prune=x=>{if(Array.isArray(x)){for(let i=x.length-1;i>=0;i--){const y=x[i];if(y&&y.id!=null&&del[y.id]&&del[y.id]>=t(y))x.splice(i,1);else prune(y)}}else if(x&&typeof x==='object')for(const k in x)if(k!=='del')prune(x[k])};
  prune(out);return out},

 /* Keep a copy of this phone's data before any restore, merge or import, so it can be undone. */
 async keepUndo(){const body=JSON.stringify(S);let ok=false;try{localStorage.setItem(KEY+'.undo',body);ok=true}catch(e){}
  if(GD.on())try{await GD.upFile('cityboi-undo.json',body,{kind:'undo'});ok=true}catch(e){}
  if(!ok)throw new Error(S.lang==='ar'?'ما قدرنا نحفظ نسخة أمان أول، فما تغير شي. صدّر ملف نسخة وجرب مرة ثانية.':'Could not keep a safety copy first, so nothing was changed. Export a backup file, then try again.');
  SAFE.ls('undoAt',String(Date.now()))},
 async undo(){let body=SAFE.ls('undo');if(!body&&GD.on()){const f=await GD.findName('cityboi-undo.json',true);if(f){const r=await GD.api('https://www.googleapis.com/drive/v3/files/'+f.id+'?alt=media',null,true);body=await r.text()}}
  if(!body)throw new Error('No safety copy found');
  if(!(await SAFE.ask(T('undoBtn')+'?',T('undoHelp'),T('undoTitle'))))return;
  S=Object.assign(DEF(),JSON.parse(body));save();GD.lastBody='';GD.seen=0;SAFE.ls('seen',null);$('sheet').innerHTML='';render();SAFE.toast('✓','success')},
 ask(title,desc,ok){return window.PlannerGlass?PlannerGlass.confirm({title,description:desc,confirm:ok}):Promise.resolve(confirm(title+'\n\n'+desc))},
 toast(t,k){try{if(window.PlannerGlass)PlannerGlass.toast(t,k||'info');else{const e=$('gdmsg');if(e)e.textContent=t;else alert(t)}}catch(e){}},

 pending:null,
 preview(o,label){if(!o||typeof o!=='object'||o.v==null||!o.del){SAFE.toast(S.lang==='ar'?'هذا مو ملف نسخة حق سيتي بوي':'That is not a City Boi backup','error');return}
  SAFE.pending={o};const a=SAFE.counts(S),b=SAFE.counts(o);
  $('sheet').innerHTML=`<div class="sheet" data-act="closeSheet"><div><div class="row"><h2 class="sp">${esc(T('checkRestore'))}</h2><button class="iconbtn" data-act="closeSheet" aria-label="${esc(T('close'))}">✕</button></div>
  <p class="help">${esc(label)}</p><table class="cmp"><tr><th></th><th>${esc(T('thisPhone'))}</th><th>${esc(T('theBackup'))}</th></tr><tr><td>${esc(T('items'))}</td><td>${a.items}</td><td>${b.items}</td></tr><tr><td>${esc(T('notes'))}</td><td>${a.notes}</td><td>${b.notes}</td></tr></table>
  <div class="help">${esc(T('mergeHelp'))}</div>
  <button class="btn wide" data-act="safeApply" data-v="merge">${esc(T('mergeRec'))}</button><button class="btn alt wide" data-act="safeApply" data-v="replace">${esc(T('replace'))}</button></div></div>`},
 async apply(how){const p=SAFE.pending;if(!p)return;try{await SAFE.keepUndo()}catch(e){SAFE.toast(e.message,'error');return}
  const keep={lang:S.lang,theme:S.theme,design:S.design,look:S.look,lookPair:S.lookPair,motion:S.motion,bar:S.bar},next=how==='replace'?SAFE.clone(p.o):SAFE.merge(S,p.o);
  S=Object.assign(DEF(),next,how==='replace'?{}:keep);SAFE.pending=null;save();GD.lastBody='';
  if(GD.on()){GD.seen=Date.now();SAFE.ls('seen',String(GD.seen));GD.conflict=null;GD.pending=true;try{await GD.push(true,1)}catch(e){}}
  $('sheet').innerHTML='';render();SAFE.toast(how==='replace'?(S.lang==='ar'?'تم الاسترجاع':'Restored from the backup'):(S.lang==='ar'?'تم الدمج. ما ضاع شي.':'Merged. Nothing was lost.'),'success')},

 async exportFile(){const name='CityBoi-backup-'+ds(new Date())+'.json',body=JSON.stringify({app:'city-boi',v:1,at:new Date().toISOString(),data:S}),blob=new Blob([body],{type:'application/json'});let done=false;
  try{const f=new File([blob],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:name});done=true}}catch(e){if(e&&e.name==='AbortError')return}
  if(!done){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
  S.lastExport=Date.now();save();if(tab==='home')render(1);SAFE.toast(S.lang==='ar'?'ملف النسخة جاهز. احفظه في الملفات أو iCloud Drive.':'Backup file ready. Keep it in Files or iCloud Drive.','success')},
 importFile(file){const r=new FileReader();r.onload=()=>{try{const j=JSON.parse(r.result);SAFE.preview(j&&j.app==='city-boi'?j.data:j,file.name)}catch(e){SAFE.toast(S.lang==='ar'?'ما قدرنا نقرأ الملف':'Could not read that file','error')}};r.readAsText(file)},

 saveFailed:0,
 onSaveError(){if(Date.now()-SAFE.saveFailed<60000)return;SAFE.saveFailed=Date.now();SAFE.toast(T('full'),'error');if(tab==='home')setTimeout(()=>render(1),50)},
 banners(){let h=(typeof CS!=='undefined'?CS.banner():'');const st=SAFE.status();
  if(SAFE.saveFailed)h+=`<div class="card warn"><b>${esc(T('full'))}</b></div>`;
  if(GD.on()&&GD.need)h+=`<div class="card row"><div class="sp">${esc(T('signExpired'))}</div><button class="btn sm" data-act="gdReconnect">${esc(T('reconnect'))}</button></div>`;
  if(GD.conflict)h+=`<div class="card warn"><b>${esc(GD.conflict.other?T('conflictOther'):T('conflictMore'))}</b><div class="help">${esc(T('conflictHelp'))}</div><div class="row wrap"><button class="btn sm" data-act="safeConflict" data-v="merge">${esc(T('checkMerge'))}</button><button class="btn alt sm" data-act="safeConflict" data-v="mine">${esc(T('keepMine'))}</button></div></div>`;
  const ex=S.lastExport||0;if(!SAFE.empty(S)&&Date.now()-ex>30*864e5)h+=`<div class="card row"><div class="sp">${esc(ex?T('exportMonth'):T('exportNudge'))}</div><button class="btn sm" data-act="safeExport">${esc(T('export'))}</button></div>`;
  return h+`<button class="bkst ${st.c}" data-act="settings">${esc(st.t)}</button>`},
 status(){const cs=typeof CS!=='undefined'&&CS.status();if(cs)return cs;if(!GD.on())return{c:'bad',t:T('bkOff')};if(GD.conflict)return{c:'bad',t:T('bkPaused')};if(GD.need)return{c:'bad',t:T('bkSign')};
  const t=+SAFE.ls('gdlast')||0;if(!t)return{c:'mid',t:T('bkNot')};return{c:Date.now()-t>864e5?'bad':'ok',t:T('bkDone')+' · '+SAFE.ago(t)}}
};
GD.seen=+(SAFE.ls('seen')||0);

Object.assign(A,{
 safeApply(v){SAFE.apply(v)},
 safeExport(){SAFE.exportFile()},
 safeImport(){const i=$('impf');if(i)i.click()},
 async safeUndo(){try{await SAFE.undo()}catch(e){SAFE.toast(e.message,'error')}},
 async safeOpen(v){try{await GD.open(v)}catch(e){SAFE.toast('Could not open that backup: '+e.message,'error')}},
 async gdRestore(){try{await GD.pull()}catch(e){$('sheet').innerHTML='';GD.msg('Could not load backups: '+e.message)}},
 async safeConflict(v){const c=GD.conflict;if(!c)return;
  if(v==='merge'){try{await GD.open(c.id)}catch(e){SAFE.toast('Could not load the Drive backup: '+e.message,'error')}return}
  if(await SAFE.ask(S.lang==='ar'?'تستبدل نسخة درايف بهالجوال؟':'Overwrite the Drive backup with this phone?',S.lang==='ar'?'نسخة درايف فيها أشياء مو موجودة هنا. النسخ اليومية القديمة تبقى في درايف.':'The Drive backup has things this phone doesn’t. Yesterday’s and older daily versions stay in Drive, so you can still get them back.',S.lang==='ar'?'استبدل':'Overwrite')){GD.conflict=null;try{await GD.push(true,1);render(1)}catch(e){SAFE.toast('Could not back up: '+e.message,'error')}}},
 async gdBack(){GD.msg('…');try{await GD.push(true);GD.setNeed(false);if(GD.conflict){$('sheet').innerHTML='';render(1)}}catch(e){GD.msg('Could not back up: '+e.message)}},
 gdReconnect(){GD.auth(true).then(()=>{GD.setNeed(false);GD.pending=true;return GD.sync()}).catch(e=>SAFE.toast('Could not reconnect: '+e.message,'error'))},
 async gdConnect(){const inp=$('gdcid'),v=inp&&inp.value.trim();if(v&&v!==GD.own()){GD.tok=null;GD.exp=0;GD.fid='';GD.seen=0}if(v)try{localStorage.setItem(KEY+'.gdcid',v)}catch(e){}GD.msg('…');
  try{await GD.auth(true);localStorage.setItem(KEY+'.gdon','1');const old=await GD.find(true);
   if(old){GD.seen=0;if(!SAFE.empty(S))GD.conflict={other:1,id:old.id};await GD.open(old.id)}
   else{await GD.push(true);$('sheet').innerHTML=settings()}render(1)}catch(e){GD.msg('Could not connect: '+e.message)}}
});
document.addEventListener('change',e=>{if(e.target.id==='impf'&&e.target.files[0]){SAFE.importFile(e.target.files[0]);e.target.value=''}});
document.addEventListener('input',e=>{if(e.target.id==='gdcid')GD.load().catch(()=>{})});
addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){if(SAVE_T)save();GD.sync()}else GD.check()});
addEventListener('online',()=>GD.sync());
try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{})}catch(e){}
