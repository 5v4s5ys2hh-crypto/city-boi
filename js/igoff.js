/* v6.9: Instagram linking is off. My stats, the Watchlist (creators and hashtags), the weekly report and the
   home number/watch cards are hidden, and nothing calls Meta any more. All saved data stays in your backup
   (S.ig, S.igStories, S.watch, S.tags, S.reports, S.swipes) and the caption writer still learns from your
   saved old captions and saved swipes. To bring it back: remove this file's <script> tag. */
Object.assign(WORDS.en,{aTrendsTab:'Trends',wSavedTab:'Saved captions'});
Object.assign(WORDS.ar,{aTrendsTab:'الترندات',wSavedTab:'كابشنات محفوظة'});
IG.url=()=>'';                                  // no Meta calls: stats load, watchlist, hashtags, hourly push, weekly report
myNums=()=>'';homeWatch=()=>'';radarCtx=()=>'';               // home cards that showed Instagram numbers
pitchMsg=_pitchMsg;                             // pitches no longer add old Instagram numbers
ASUBS.splice(0,ASUBS.length,['watch','aTrendsTab'],['ag','aAg'],['saves','aSaves']);
if(!ASUBS.some(x=>x[0]===asub))asub='watch';
WSUBS.splice(0,WSUBS.length,['trends','aTrends'],['saved','wSavedTab']);
if(!WSUBS.some(x=>x[0]===wsub))wsub='trends';
const _vAg3=vAg;vAg=function(){if(asub!=='watch')return _vAg3();const chips=ASUBS.map(x=>`<button class="chip${asub===x[0]?' on':''}" data-act="asub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('agencies'))}</div><h2>${esc(T('aTrendsTab'))}</h2></section><div class="chips sticky">${chips}</div>`+vWatch()};
VIEWS.agencies=vAg;
Object.assign(A,{goWatch(v){asub='watch';wsub=WSUBS.some(x=>x[0]===v)?v:'trends';try{localStorage.setItem(KEY+'.asub','watch');localStorage.setItem(KEY+'.wsub',wsub)}catch(e){}A.tab('agencies')},
 goStats(){A.goWatch('trends')}});
