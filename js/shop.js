/* City Boi: Ounass. Quick links (Google searches inside ounass.sa, so they never break), your own shortcuts,
   an AI "what's new" brief with sources, and a price watch on your wishlist. Nothing reads Ounass's site:
   you type the prices you see. */

Object.assign(WORDS.en,{
 ounass:'Ounass',ouHome:'Open Ounass',ouNew:'Men’s new in',ouSale:'Men’s sale',ouSearch:'Search Ounass',ouSearchPh:'e.g. Loewe shirt',
 ouBrands:'Your brands',addBrandOu:'Add a brand',brandPh:'Brand name',ouShort:'Your shortcuts',addShort:'Add a shortcut',shortHelp:'Open any Ounass page, copy its link, paste it here.',shortName:'Name',
 ouNote:'Links search Ounass Saudi through Google, so they always open real Ounass pages.',ouAI:'✦ What’s new at Ounass for you',
 price:'Price now',want:'I’d pay',sar:'SAR',drop:'down',save:'save',atPrice:'At your price!',firstSeen:'first seen',watch:'Price watch',watchHelp:'Type the price you see when you check. The app tracks drops for you.',
 priceUp:'up'
});
Object.assign(WORDS.ar,{
 ounass:'أُناس',ouHome:'افتح أُناس',ouNew:'جديد الرجال',ouSale:'تخفيضات الرجال',ouSearch:'ابحث في أُناس',ouSearchPh:'مثلاً قميص لويفي',
 ouBrands:'ماركاتك',addBrandOu:'أضف ماركة',brandPh:'اسم الماركة',ouShort:'اختصاراتك',addShort:'أضف اختصار',shortHelp:'افتح أي صفحة في أُناس، انسخ الرابط، والصقه هنا.',shortName:'الاسم',
 ouNote:'الروابط تبحث في أُناس السعودية عبر قوقل، فتفتح دايماً صفحات حقيقية من أُناس.',ouAI:'✦ وش الجديد في أُناس لك',
 price:'السعر الحين',want:'أدفع',sar:'ر.س',drop:'نزل',save:'توفر',atPrice:'وصل سعرك!',firstSeen:'أول سعر',watch:'مراقبة السعر',watchHelp:'اكتب السعر اللي تشوفه كل ما تشيك. التطبيق يتابع النزول لك.',
 priceUp:'زاد'
});

const OU='ounass.sa';
const ouQ=q=>'https://www.google.com/search?q='+encodeURIComponent('site:'+OU+' '+q);
['shopBrands','shopLinks'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});
if(!S.shopBrands.length&&!S.del['seed-ob1'])S.shopBrands=['Loewe','Prada','Miu Miu','Bottega Veneta','Jacquemus'].map((n,i)=>({id:'seed-ob'+(i+1),seed:1,name:n}));

function vOunass(){const b=S.shopBrands,l=S.shopLinks;
 return`<div class="card tile t-pink ou"><div class="row"><span class="lbl sp" style="margin:0">${esc(T('ounass'))}</span><a class="link" href="https://www.${OU}/" target="_blank" rel="noopener">${esc(T('ouHome'))} ↗</a></div>
 <div class="qo" style="margin-top:10px"><a class="qbtn q-butter" href="${ouQ('men new arrivals')}" target="_blank" rel="noopener">${esc(T('ouNew'))}<span>↗</span></a><a class="qbtn q-mint" href="${ouQ('men sale')}" target="_blank" rel="noopener">${esc(T('ouSale'))}<span>↗</span></a></div>
 <form class="catch" data-form="ouSearch"><input class="in" id="ouIn" placeholder="${esc(T('ouSearchPh'))}" autocomplete="off" enterkeyhint="search"><button class="btn" type="submit">${esc(T('ouSearch'))}</button></form>
 <span class="lbl" style="margin-top:14px">${esc(T('ouBrands'))}</span><div class="kws">${b.map(x=>`<span class="kw ouk"><a href="${ouQ(x.name+' men')}" target="_blank" rel="noopener">${esc(x.name)} ↗</a><button data-act="ouBrandDel" data-v="${x.id}" aria-label="${esc(T('del'))}">✕</button></span>`).join('')}<button class="kw kwb" data-act="ouBrandAdd">＋ ${esc(T('addBrandOu'))}</button></div>
 ${l.length?`<span class="lbl" style="margin-top:14px">${esc(T('ouShort'))}</span><div class="kws">${l.map(x=>`<span class="kw ouk"><a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.name||'Ounass')} ↗</a><button data-act="ouLinkDel" data-v="${x.id}" aria-label="${esc(T('del'))}">✕</button></span>`).join('')}</div>`:''}
 <button class="link" data-act="ouLinkAdd">＋ ${esc(T('addShort'))}</button>
 <div class="help" style="margin:6px 0 0">${esc(T('ouNote'))}</div></div>
 <button class="btn gold wide" data-act="ouAI">${esc(T('ouAI'))}</button>${ouLast()}
 <div class="note">${esc(T('watch'))}: ${esc(T('watchHelp'))}</div>`}

function ouLast(){let o=null;try{o=JSON.parse(AI.ls('brief_ounass')||'null')}catch(e){}
 return o?`<div class="card lazy"><span class="lbl">${esc(T('lastRun'))}: ${esc(fmtDay(ds(new Date(o.at))))}</span><div class="aitext" dir="auto">${fmt(o.text)}</div>${srcs(o.sources)}</div>`:''}

/* price watch on each wishlist item */
const money=n=>n==null||n===''||isNaN(n)?'':Number(n).toLocaleString(S.lang==='ar'?'ar-SA-u-nu-latn':'en-US',{maximumFractionDigits:0})+' '+T('sar');
function wishExtra(w){const first=w.hist&&w.hist.length?w.hist[0].p:null,now_=w.price,want=w.want;let badge='';
 if(now_!=null&&now_!==''&&first!=null&&+now_!==+first){const d=+first-+now_,pc=Math.round(Math.abs(d)/first*100);badge=d>0?`<span class="vb v-yes">↓ ${pc}% · ${esc(T('save'))} ${money(d)}</span>`:`<span class="vb v-rethink">↑ ${pc}% ${esc(T('priceUp'))}</span>`}
 if(now_!==''&&now_!=null&&want!==''&&want!=null&&+now_<=+want)badge+=`<span class="vb v-almost">🎯 ${esc(T('atPrice'))}</span>`;
 return`<div class="prices"><label><span>${esc(T('price'))}</span><input class="in" type="number" inputmode="decimal" min="0" data-wp="${w.id}" value="${esc(now_??'')}" placeholder="${esc(T('sar'))}"></label><label><span>${esc(T('want'))}</span><input class="in" type="number" inputmode="decimal" min="0" data-wt="${w.id}" value="${esc(want??'')}" placeholder="${esc(T('sar'))}"></label></div>
 <div class="row wrap" style="gap:6px;margin-top:4px">${badge}${first!=null?`<span class="help" style="margin:0">${esc(T('firstSeen'))}: ${money(first)}</span>`:''}${w.link?`<a class="link" href="${esc(w.link)}" target="_blank" rel="noopener" style="margin-inline-start:auto">${esc(T('open'))} ↗</a>`:''}</div>`}
document.addEventListener('change',e=>{const t=e.target,id=t.dataset.wp||t.dataset.wt;if(!id)return;const w=find('wish',id);if(!w)return;const v=t.value===''?'':Math.max(0,+t.value);
 if(t.dataset.wt){w.want=v}else{w.price=v;if(v!==''){w.hist=w.hist||[];const d=ryToday(),last=w.hist[w.hist.length-1];if(last&&last.d===d)last.p=v;else w.hist.push({d,p:v});if(w.hist.length>60)w.hist.splice(1,1)}}
 touch(w);save();render(1)});

/* show the Ounass card at the top of Looks → What to buy */
const _vBuy=vBuy;vBuy=function(){return vOunass()+_vBuy()};

document.addEventListener('submit',e=>{if(e.target.dataset.form!=='ouSearch')return;e.preventDefault();const v=($('ouIn')||{}).value||'';if(!v.trim())return;window.open(ouQ(v.trim()),'_blank','noopener')});

async function ouBrief(){const run=aiOpen(T('ouAI').replace('✦ ',''));const brands=S.shopBrands.map(b=>b.name).join(', ');
 const user=who()+'\n\n'+looksCtx()+`\n\nSearch Ounass Saudi Arabia (ounass.sa) for men's pieces that are new this season or currently discounted, from these brands: ${brands}. Prefer pieces in my colours and shapes. Reply with up to 8 lines in this form:\n- Brand · piece · price in SAR (say "sale" and the old price if discounted) · one short reason it suits me\nOnly list pieces you actually found in the search results, and say if a price may be out of date. Then one line "Skip:" naming anything popular there that doesn't suit me.`;
 try{const j=await AI.call('You are a personal shopper. Never invent products or prices; only report what the search results show.',user,{search:true,max:1100});
  AI.ls('brief_ounass',JSON.stringify({at:Date.now(),text:j.text,sources:j.sources||[]}));aiFill(run,`<div class="aitext" dir="auto">${fmt(j.text)}</div>${srcs(j.sources)}${foot(j)}`);render(1)}
 catch(e){aiFill(run,fbNote(e)+`<div class="qo"><a class="qbtn q-butter" href="${ouQ('men new arrivals')}" target="_blank" rel="noopener">${esc(T('ouNew'))}<span>↗</span></a><a class="qbtn q-mint" href="${ouQ('men sale')}" target="_blank" rel="noopener">${esc(T('ouSale'))}<span>↗</span></a></div>`)}}

Object.assign(A,{
 ouAI(){ouBrief()},
 ouBrandAdd(){open_(sheet(T('addBrandOu'),`<form data-form="ouBrand"><input class="in" id="ouBrandIn" placeholder="${esc(T('brandPh'))}" autocomplete="off"><button class="btn wide" type="submit" style="margin-top:12px">${esc(T('add'))}</button></form>`))},
 ouBrandDel(v){forget(S.shopBrands,v);save();render(1)},
 ouLinkAdd(){open_(sheet(T('addShort'),`<p class="help">${esc(T('shortHelp'))}</p><form data-form="ouLink"><input class="in" id="ouLinkName" placeholder="${esc(T('shortName'))}" autocomplete="off"><input class="in" id="ouLinkUrl" placeholder="https://www.ounass.sa/…" inputmode="url" autocapitalize="off" autocomplete="off" style="margin-top:8px"><button class="btn wide" type="submit" style="margin-top:12px">${esc(T('add'))}</button></form>`))},
 ouLinkDel(v){forget(S.shopLinks,v);save();render(1)}
});
document.addEventListener('submit',e=>{const f=e.target.dataset.form;if(f!=='ouBrand'&&f!=='ouLink')return;e.preventDefault();
 if(f==='ouBrand'){const v=(($('ouBrandIn')||{}).value||'').trim();if(!v)return;add('shopBrands',{name:v});S.shopBrands.push(S.shopBrands.shift())}
 else{let u=(($('ouLinkUrl')||{}).value||'').trim(),n=(($('ouLinkName')||{}).value||'').trim();if(!u)return;if(!/^https?:\/\//i.test(u))u='https://'+u;if(!/^https:\/\/([a-z0-9-]+\.)*ounass\.(sa|ae|com|kw|qa|bh|om)(\/|$)/i.test(u)){SAFE.toast(S.lang==='ar'?'هذا مو رابط أُناس':'That isn’t an Ounass link','error');return}add('shopLinks',{name:n||'Ounass',url:u});S.shopLinks.push(S.shopLinks.shift())}
 save();$('sheet').innerHTML='';render(1)});
