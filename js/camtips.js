/* City Boi: camera settings by light, from @ermerg on TikTok (screenshots Faisal sent).
   The four numbers are theirs; the "On your SX740" lines are notes added for his Canon PowerShot SX740 HS. */

Object.assign(WORDS.en,{
 byLight:'By light',ctFrom:'From @ermerg on TikTok',ctIso:'ISO',ctMode:'Mode',ctAp:'Aperture',ctSh:'Shutter',ctTip:'Tip',ctMine:'On your SX740',
 ctModes:'Av = you pick the aperture. Tv = you pick the shutter. P = the camera picks both. M = you pick everything.'
});
Object.assign(WORDS.ar,{
 byLight:'حسب الإضاءة',ctFrom:'من ‎@ermerg‎ على تيك توك',ctIso:'ISO',ctMode:'الوضع',ctAp:'فتحة العدسة',ctSh:'الغالق',ctTip:'نصيحة',ctMine:'على كاميرتك SX740',
 ctModes:'Av = أنت تختار الفتحة. Tv = أنت تختار الغالق. P = الكاميرا تختار الاثنين. M = أنت تختار كل شي.'
});

// i: ISO, m: mode, a: aperture, s: shutter (null = not given), tip, mine
const CT=[
 {e:'☀️',t:{en:'Bright daylight',ar:'نهار ساطع'},i:'100–200',m:'Av',a:'f/5.6–f/8',s:{en:'Camera picks (about 1/250–1/1000)',ar:'الكاميرا تختار (تقريباً 1/250–1/1000)'},
  tip:{en:'For a little background blur, use a lower f-number (about f/3.3).',ar:'لو تبي الخلفية مغبشة شوي، نزّل الرقم (تقريباً f/3.3).'},
  mine:{en:'f/3.3 only works when you are zoomed all the way out. Zoom in and the lowest number goes up to about f/6.9.',ar:'f/3.3 تشتغل بس وأنت بدون زوم. لما تسوي زوم، أقل رقم يصير تقريباً f/6.9.'}},
 {e:'🌅',t:{en:'Golden hour',ar:'الساعة الذهبية'},i:'100–400',m:'Av / M',a:'f/4–f/5.6',s:{en:'1/60–1/250',ar:'1/60–1/250'},
  tip:{en:'Go a little darker (exposure −0.3 to −1) for richer colours.',ar:'غمّق شوي (التعريض −0.3 إلى −1) عشان الألوان تصير أغنى.'},
  mine:{en:'If your face looks too dark, go back to 0 to +1/3, like the Golden hour card below. Darker is best when the sky matters most.',ar:'إذا وجهك طلع غامق، رجّع 0 إلى +1/3 مثل كرت الساعة الذهبية تحت. الغامق أحسن لما السما هي الأهم.'}},
 {e:'☁️',t:{en:'Cloudy',ar:'غيم'},i:'200–400',m:'Av',a:'f/4–f/5.6',s:{en:'1/125–1/400',ar:'1/125–1/400'},
  tip:{en:'Colours can look flat. Turn on Vivid for more contrast.',ar:'الألوان ممكن تطلع باهتة. شغّل Vivid عشان تباين أكثر.'},
  mine:{en:'Vivid is under FUNC./SET → My Colors → Vivid.',ar:'Vivid تلقاه في FUNC./SET ← My Colors ← Vivid.'}},
 {e:'🏙️',t:{en:'Indoors, good light (malls, cafés)',ar:'داخلي بإضاءة حلوة (مولات، كافيهات)'},i:'400–800',m:'Av / P',a:'f/3.3–f/4.5',s:{en:'Faster than 1/60',ar:'أسرع من 1/60'},
  tip:{en:'Use Auto ISO with a max of 800–1600 if the light keeps changing.',ar:'استخدم ISO تلقائي بحد أعلى 800–1600 إذا الإضاءة تتغير.'},
  mine:{en:'Zoom out for f/3.3. If your menu has no max for Auto ISO, set 800 yourself.',ar:'بدون زوم عشان f/3.3. إذا القائمة ما فيها حد أعلى للـ ISO التلقائي، حط 800 بنفسك.'}},
 {e:'🏠',t:{en:'Indoors, low light',ar:'داخلي بإضاءة ضعيفة'},i:'800–1600',m:'P / M',a:'f/3.3–f/4',s:{en:'1/60 or faster',ar:'1/60 أو أسرع'},
  tip:{en:'Expect a little grain. Keep your hands steady or lean on a wall.',ar:'بيطلع شوي نويز. ثبّت يدك أو اسند على جدار.'},
  mine:{en:'Zoom out all the way so the lens lets in the most light. Keep image stabilisation on.',ar:'بدون زوم أبد عشان العدسة تدخل أكثر ضوء. خل مثبت الصورة شغال.'}},
 {e:'🌃',t:{en:'Night city, handheld',ar:'المدينة بالليل، باليد'},i:'800–1600',m:'P / M',a:'f/3.3–f/4',s:{en:'1/30–1/60',ar:'1/30–1/60'},
  tip:{en:'Hold very still. Lean on a railing or pole.',ar:'اثبت مرة. اسند على درابزين أو عمود.'},
  mine:{en:'Zoom out all the way. For you in the photo too, see the Night and events card below (flash).',ar:'بدون زوم أبد. إذا أنت في الصورة، شوف كرت الليل والفعاليات تحت (الفلاش).'}},
 {e:'🌙',t:{en:'Night on a tripod',ar:'الليل على ترايبود'},i:'100–200',m:'M',a:'f/4–f/8',s:{en:'1–4 seconds (try and see)',ar:'1–4 ثواني (جرّب وشوف)'},
  tip:{en:'Turn image stabilisation off when the camera is on a tripod.',ar:'طفّ مثبت الصورة لما الكاميرا على ترايبود.'},
  mine:{en:'Use the 2-second self-timer so pressing the button doesn’t shake the photo. Find stabilisation in MENU → IS Settings (check the manual).',ar:'استخدم المؤقت ٢ ثانية عشان ضغطة الزر ما تهز الصورة. المثبت تلقاه في MENU ← IS Settings (شيك الدليل).'}},
 {e:'🏞️',t:{en:'Travel landscapes',ar:'مناظر السفر'},i:'100–200',m:'Av',a:'f/5.6–f/8',s:{en:'Usually 1/250 or faster',ar:'غالباً 1/250 أو أسرع'},
  tip:{en:'Use the camera’s Landscape mode for deeper colours.',ar:'استخدم وضع Landscape في الكاميرا عشان ألوان أعمق.'},
  mine:{en:'If your SX740 has no Landscape scene, stay in Av and use My Colors → Vivid.',ar:'إذا كاميرتك ما فيها Landscape، خلك على Av واستخدم My Colors ← Vivid.'}},
 {e:'🧍',t:{en:'Portraits',ar:'بورتريه'},i:{en:'100–200 outside, 400–800 inside',ar:'100–200 برا، 400–800 داخل'},m:'Av',a:'f/3.3–f/4.5',s:{en:'Faster than 1/125',ar:'أسرع من 1/125'},
  tip:{en:'Keep the background far behind you for nicer separation.',ar:'خل الخلفية بعيدة وراك عشان تبرز أكثر.'},
  mine:{en:'This camera can’t blur much. For more blur: step back, zoom in, and stand far from the wall behind you.',ar:'هالكاميرا ما تغبّش كثير. لغباش أكثر: ارجع لورا، سوّ زوم، وابعد عن الجدار اللي وراك.'}},
 {e:'🏃',t:{en:'Movement (walking shots, cars)',ar:'حركة (لقطات المشي، سيارات)'},i:{en:'Auto (max 1600)',ar:'تلقائي (حد 1600)'},m:'Tv',a:{en:'Camera picks',ar:'الكاميرا تختار'},s:{en:'1/500–1/2000',ar:'1/500–1/2000'},
  tip:{en:'Use burst mode and don’t zoom in too much.',ar:'استخدم التصوير المتتابع ولا تسوي زوم كثير.'},
  mine:{en:'Burst is the drive mode: FUNC./SET → Continuous (check the manual). Great for the walking-toward-camera shot.',ar:'المتتابع في وضع التصوير: FUNC./SET ← Continuous (شيك الدليل). ممتاز للقطة المشي للكاميرا.'}}
];
const CTW={e:'🌡️',t:{en:'Weather tips',ar:'نصايح الجو'},s:{
 en:'☀️ Harsh sun: exposure −0.3 so faces don’t wash out. Move into open shade if you can.\n🏜️ Bright sand or desert: exposure +0.3 to +1 (bright sand tricks the camera into going too dark).\n🌧️ Rain or fog: ISO 200–400, My Colors → Vivid.\n❄️ Snow (travel): exposure +0.7, ISO 100–200.',
 ar:'☀️ شمس قوية: التعريض −0.3 عشان الوجه ما يطلع باهت. ادخل الظل إذا تقدر.\n🏜️ رمل أو صحرا: التعريض +0.3 إلى +1 (الرمل الفاتح يخلي الكاميرا تغمّق زيادة).\n🌧️ مطر أو ضباب: ISO 200–400، My Colors ← Vivid.\n❄️ ثلج (سفر): التعريض +0.7، ISO 100–200.'}};

let ctOn=0;
try{ctOn=+localStorage.getItem(KEY+'.ct')||0}catch(e){}
const ctv=v=>typeof v==='string'?v:L(v);

function vByLight(){
 if(!(ctOn>=0&&ctOn<=CT.length))ctOn=0;
 const chips=CT.map((c,i)=>`<button class="chip${ctOn===i?' on':''}" data-act="ctPick" data-v="${i}">${c.e} ${esc(L(c.t))}</button>`).join('')+
  `<button class="chip${ctOn===CT.length?' on':''}" data-act="ctPick" data-v="${CT.length}">${CTW.e} ${esc(L(CTW.t))}</button>`;
 let body;
 if(ctOn===CT.length)body=`<div class="st">${CTW.e} ${esc(L(CTW.t))}</div><pre class="body" dir="auto">${esc(L(CTW.s))}</pre>`;
 else{const c=CT[ctOn];const row=(k,v)=>`<div class="ctr"><span>${esc(T(k))}</span><b dir="auto">${esc(ctv(v))}</b></div>`;
  body=`<div class="st">${c.e} ${esc(L(c.t))}</div><div class="ctg">${row('ctMode',c.m)}${row('ctIso',c.i)}${row('ctAp',c.a)}${row('ctSh',c.s)}</div>
  <p class="ctp"><b>${esc(T('ctTip'))}:</b> ${esc(L(c.tip))}</p>
  <p class="ctp ctm"><b>${esc(T('ctMine'))}:</b> ${esc(L(c.mine))}</p>`}
 return `<span class="lbl" style="margin-top:18px">${esc(T('byLight'))}</span><div class="help" style="margin:2px 0 0">${esc(T('ctFrom'))}</div>
 <div class="chips">${chips}</div><div class="card tile t-mint ct">${body}</div><div class="help">${esc(T('ctModes'))}</div>`}

const _vBCam=vBCam;
vBCam=function(){return vByLight()+_vBCam()};
Object.assign(A,{ctPick(v){ctOn=+v||0;try{localStorage.setItem(KEY+'.ct',ctOn)}catch(e){}render(true)}});

/* Photo recipes: real SX740 photos with the exact settings under them.
   The settings come from creators' posts Faisal sent. The photos are NOT in this public code:
   he adds each screenshot from his own Photos, and it stays on his phone (and his own Drive backup). */
Object.assign(WORDS.en,{
 recipes:'Photo recipes',rcHelp:'Tap a photo box and pick the screenshot from your Photos. It stays on your phone and in your own backup.',
 rcAdd:'Add a recipe',rcName:'What is it? (e.g. Kasbah at sunset)',rcSet:'Settings (e.g. P · ISO 100 · Vivid · Daylight WB · +2/3)',rcBy:'From (e.g. @name on TikTok)',
 rcView:'See big',rcScreen:'Her camera screen with the settings:',rcNote:'My notes (what worked for you)',keepT:'How to save your settings',rcPhoto:'Add the photo',rcGuess:'my guess',lookT:'Where to look',
 wbA:'Auto WB',wbD:'Daylight WB',wbC:'Cloudy WB',viv:'Vivid',fOn:'Flash on',fOff:'Flash off',exp:'Exposure'
});
Object.assign(WORDS.ar,{
 recipes:'وصفات الصور',rcHelp:'اضغط مربع الصورة واختر السكرين شوت من الصور. تبقى في جوالك ونسختك الاحتياطية بس.',
 rcAdd:'أضف وصفة',rcName:'وش هي؟ (مثلاً قصبة وقت الغروب)',rcSet:'الإعدادات (مثلاً P · ISO 100 · Vivid · Daylight WB · +2/3)',rcBy:'من (مثلاً ‎@name‎ على تيك توك)',
 rcView:'كبّر',rcScreen:'شاشة كاميرتها مع الإعدادات:',rcNote:'ملاحظاتي (وش ضبط معك)',keepT:'كيف تحفظ إعداداتك',rcPhoto:'أضف الصورة',rcGuess:'تخميني',lookT:'وين تطالع',
 wbA:'توازن أبيض تلقائي',wbD:'توازن Daylight',wbC:'توازن Cloudy',viv:'Vivid',fOn:'الفلاش شغال',fOff:'الفلاش طافي',exp:'التعريض'
});

const SH={en:'sharon on TikTok (IG stillintransitclub), Canon SX740 HS',ar:'sharon على تيك توك (IG stillintransitclub)، كانون SX740 HS'};
const AR={en:'arianainchima on TikTok, Canon SX740 HS',ar:'arianainchima على تيك توك، كانون SX740 HS'};
// s: settings as [key or literal]; g: items that are my reading/guess
const RC={
 'seed-rc1':{img:'img/rc/rc1.jpg',t:{en:'Bright sun, you in the shot (flash on)',ar:'شمس قوية وأنت في الصورة (فلاش شغال)'},s:['P','ISO 100','viv','wbA','exp 0','fOn'],by:SH,
  why:{en:'The flash fills the shadows on your face in hard sun. Good for outfit shots outside.',ar:'الفلاش يفتّح ظلال الوجه في الشمس القوية. ممتاز لصور اللبس برا.'}},
 'seed-rc2':{img:'img/rc/rc2.jpg',t:{en:'Sunny view, true colours',ar:'منظر مشمس بألوان حقيقية'},s:['P','ISO 100','viv','wbD','exp 0','fOff'],by:SH},
 'seed-rc3':{img:'img/rc/rc3.jpg',t:{en:'Golden light on a wall',ar:'ضوء ذهبي على جدار'},s:['P','ISO 100','viv','wbD','exp +2/3'],by:SH,
  why:{en:'Brighter than normal (+2/3) so the warm wall glows.',ar:'أفتح من العادي (+2/3) عشان الجدار الدافي يلمع.'}},
 'seed-rc4':{img:'img/rc/rc4.jpg',t:{en:'Walking shot, deep blue sky',ar:'لقطة مشي وسما زرقا غامقة'},s:['P','ISO 100','viv','wbC','exp −2/3'],by:SH,
  why:{en:'Darker (−2/3) makes the sky deep blue; Cloudy WB keeps it warm.',ar:'الغامق (−2/3) يخلي السما زرقا غامقة؛ Cloudy يخليها دافية.'}},
 'seed-rc5':{img:'img/rc/rc5.jpg',t:{en:'Rich colours, wide view',ar:'ألوان غنية ومنظر واسع'},s:['P','ISO 100','viv','wbC','exp −2/3'],by:SH},
 'seed-rc6':{img:'img/rc/rc6.jpg',t:{en:'Indoors, sun through the window',ar:'داخلي مع شمس من الشباك'},s:['P','ISO 100','viv','wbD','exp 0'],by:SH},
 'seed-rc7':{img:'img/rc/rc7.jpg',t:{en:'Detail on a table, bright day',ar:'تفاصيل على طاولة، نهار'},s:['P','ISO 100','viv','wbA','exp 0'],by:SH},
 'seed-rc8':{img:'img/rc/rc8.jpg',img2:'img/rc/rc8b.jpg',t:{en:'Evening portrait, flash look',ar:'بورتريه مسائي، لوك الفلاش'},s:['M','1/1600','f/3.5','ISO 100','wbC','viv','fOn'],g:['wbC','viv','fOn'],by:AR,
  why:{en:'Read from her camera screen. Very fast shutter makes the background go dark, the flash keeps you bright. Cloudy, Vivid and flash are my reading of the small icons.',ar:'قريتها من شاشة كاميرتها. الغالق السريع مرة يغمّق الخلفية، والفلاش يخليك واضح. Cloudy وVivid والفلاش قراءتي للأيقونات الصغيرة.'}},
 'seed-rc9':{t:{en:'Soft everyday look',ar:'لوك يومي ناعم'},s:['M','1/400–1/640','f/4.5–f/5','ISO 100','wbC','My Colors: Neutral','Metering: Evaluative','AF: Face+Tracking','4:3'],by:{en:'bibi on TikTok, Canon SX740 HS (read from her camera menus)',ar:'bibi على تيك توك، كانون SX740 HS (من قوايم كاميرتها)'},
  why:{en:'Neutral makes contrast and colour softer. She keeps ISO at 100 whenever she can, and changes the shutter until the light looks right.',ar:'Neutral يخفف التباين والألوان. هي تخلي الـ ISO على 100 كل ما قدرت، وتغيّر الغالق لين الإضاءة تضبط.'}},
 'seed-rc10':{t:{en:'Bright vacation day',ar:'يوم إجازة مشمس'},s:['M','1/1000','f/7.1','ISO 125'],by:{en:'activeaiah on TikTok (shown on a Canon G7X; works on your SX740 too)',ar:'activeaiah على تيك توك (على كانون G7X؛ يشتغل على SX740 بعد)'},
  why:{en:'Too dark? Make the shutter slower: 1/800, then 1/600. Too bright? Faster.',ar:'غامقة؟ خل الغالق أبطأ: 1/800 بعدين 1/600. فاتحة زيادة؟ أسرع.'}}
};
if(!Array.isArray(S.recipes))S.recipes=[];
Object.keys(RC).forEach(id=>{if(!S.recipes.some(x=>x.id===id)&&!S.del[id])S.recipes.push({id,seed:1,img:''})});
const rcTok=k=>WORDS.en[k]?T(k):k.startsWith('exp ')?T('exp')+' '+k.slice(4):k;

const rcPic=r=>r.img||(RC[r.id]&&RC[r.id].img)||'';
function rcCard(r){const d=RC[r.id],pic=rcPic(r);
 const ph=d&&d.img?`<button class="photo rph" data-act="rcView" data-v="${r.id}" aria-label="${esc(T('rcView'))}"><img src="${pic}" alt="" loading="lazy"></button>`
  :`<label class="photo rph">${pic?`<img src="${pic}" alt="">`:`<span>＋ ${esc(T('rcPhoto'))}</span>`}<input type="file" accept="image/*" data-rimg="${r.id}" hidden></label>`;
 const del=`<button class="x" data-act="rcDel" data-v="${r.id}" aria-label="${esc(T('del'))}">✕</button>`;
 if(d){const chips=d.s.map(k=>`<span class="rtag${(d.g||[]).includes(k)?' g':''}" dir="auto">${esc(rcTok(k))}${(d.g||[]).includes(k)?' *':''}</span>`).join('');
  return `<div class="card lazy rcp">${ph}<div class="sp"><div class="row"><div class="tt sp" dir="auto">${esc(L(d.t))}</div>${del}</div>
  <div class="rtags">${chips}</div>${d.why?`<p class="help" style="margin:8px 0 0">${esc(L(d.why))}</p>`:''}${d.g?`<p class="help" style="margin:4px 0 0">* ${esc(T('rcGuess'))}</p>`:''}
  <p class="help rby" dir="auto">${esc(L(d.by))}</p>${inp('recipes.'+r.id+'.note',r.note||'',T('rcNote'))}${pic?`<button class="btn sm" data-act="rcView" data-v="${r.id}">${esc(T('rcView'))}</button>`:''}</div></div>`}
 return `<div class="card lazy rcp">${ph}<div class="sp"><div class="row"><div class="sp">${inp('recipes.'+r.id+'.name',r.name||'',T('rcName'))}</div>${del}</div>
  ${inp('recipes.'+r.id+'.set',r.set||'',T('rcSet'))}${inp('recipes.'+r.id+'.by',r.by||'',T('rcBy'))}${r.img?`<button class="btn sm" data-act="rcView" data-v="${r.id}">${esc(T('rcView'))}</button>`:''}</div></div>`}

const KEEP={en:`Your SX740 has no C (custom) spot on the dial, so it can't store named presets. But it remembers: in P, Tv, Av and M, what you set stays set after you turn the camera off.

Set your base once, in P:
1. Turn the top dial to P.
2. Press FUNC./SET (the middle button on the back wheel).
3. ISO → pick 100 → press FUNC./SET.
4. My Colors → pick Vivid → press FUNC./SET.
5. White balance → Daylight (sun), Cloudy (cloud) or Auto (AWB) → press FUNC./SET.
6. Exposure: press up on the wheel (+/−), turn the wheel to 0, +2/3 or −2/3, press FUNC./SET.
7. Flash: press right on the wheel (⚡) → On or Off.
8. Turn the camera off and on once. Check the icons on the screen are the same.

After that, for each recipe you only change white balance, exposure and flash. ISO 100 and Vivid stay.

M mode recipes (like the evening flash look):
1. Turn the dial to M.
2. Turn the back wheel to set the shutter (1/1600).
3. Press up (+/−) to switch to the aperture, then turn the wheel to f/3.5.
M keeps its own settings too, so P and M work like two saved looks: P for sunny days, M for the evening flash look.

Careful: MENU → Setup (wrench) → Reset All puts everything back to factory. Don't tap it.
Write what worked for you in each recipe's "My notes" box.`,
 ar:`كاميرتك SX740 ما فيها C (مخصص) على القرص، فما تقدر تحفظ إعدادات باسم. بس هي تتذكر: في P وTv وAv وM، اللي تضبطه يبقى بعد ما تطفي الكاميرا.

اضبط الأساس مرة وحدة، على P:
1. لف القرص اللي فوق على P.
2. اضغط FUNC./SET (الزر اللي في نص العجلة ورا).
3. ISO ← اختر 100 ← اضغط FUNC./SET.
4. My Colors ← اختر Vivid ← اضغط FUNC./SET.
5. توازن الأبيض ← Daylight (شمس) أو Cloudy (غيمة) أو Auto (AWB) ← اضغط FUNC./SET.
6. التعريض: اضغط فوق على العجلة (+/−)، لف العجلة على 0 أو +2/3 أو −2/3، اضغط FUNC./SET.
7. الفلاش: اضغط يمين على العجلة (⚡) ← On أو Off.
8. طفّ الكاميرا وشغلها مرة. تأكد إن الأيقونات على الشاشة نفسها.

بعدها، لكل وصفة تغيّر بس توازن الأبيض والتعريض والفلاش. ISO 100 وVivid يبقون.

وصفات وضع M (مثل لوك الفلاش المسائي):
1. لف القرص على M.
2. لف العجلة اللي ورا عشان الغالق (1/1600).
3. اضغط فوق (+/−) عشان تنتقل لفتحة العدسة، ولف العجلة على f/3.5.
M يحفظ إعداداته بعد، فـ P وM مثل لوكين محفوظين: P للأيام المشمسة، وM للوك الفلاش المسائي.

انتبه: MENU ← الإعدادات (المفتاح) ← Reset All يرجّع كل شي للمصنع. لا تضغطه.
اكتب اللي ضبط معك في خانة "ملاحظاتي" في كل وصفة.`};
const LOOK={en:'Someone shooting you: look at the edge of the lens, not straight into its middle.\nSelfie with the screen flipped up: look at the lens, not at yourself on the screen.\nSelfie with a friend: look a little higher, at the top of the camera.\nMirror selfie: look at the mirror, not at the camera.',
 ar:'أحد يصورك: طالع طرف العدسة، مو نصها على طول.\nسيلفي والشاشة مقلوبة لفوق: طالع العدسة، مو نفسك في الشاشة.\nسيلفي مع خويك: طالع أعلى شوي، فوق الكاميرا.\nسيلفي المراية: طالع المراية، مو الكاميرا.'};
const LOOKBY={en:'From user09923 on TikTok (shown on a Canon G7X; your SX740’s front looks different, so the idea is what counts).',ar:'من user09923 على تيك توك (على كانون G7X؛ واجهة SX740 مختلفة، فالفكرة هي المهمة).'};

function vRecipes(){
 return `<span class="lbl" style="margin-top:18px">${esc(T('recipes'))}</span><div class="help" style="margin:2px 0 8px">${esc(T('rcHelp'))}</div>
 ${S.recipes.map(rcCard).join('')}<button class="btn" data-act="rcNew">＋ ${esc(T('rcAdd'))}</button>
 <span class="lbl" style="margin-top:18px">${esc(T('keepT'))}</span><div class="card tile t-butter"><pre class="body" dir="auto" style="margin:0">${esc(L(KEEP))}</pre><p class="help" style="margin:10px 0 0">${esc(S.lang==='ar'?'من activeaiah على تيك توك':'From activeaiah on TikTok')}</p></div>
 <span class="lbl" style="margin-top:18px">${esc(T('lookT'))}</span><div class="card tile t-lilac"><pre class="body" dir="auto" style="margin:0">${esc(L(LOOK))}</pre><p class="help" style="margin:10px 0 0">${esc(L(LOOKBY))}</p></div>`}

const _vBCam2=vBCam;
vBCam=function(){const h=_vBCam2(),i=h.indexOf('<div class="note">');return i<0?h+vRecipes():h.slice(0,i)+vRecipes()+h.slice(i)};
Object.assign(A,{
 rcNew(){add('recipes',{name:'',set:'',by:'',img:''});render(1)},
 rcDel(v){sureDel('recipes',v)},
 rcView(v){const r=find('recipes',v),d=RC[v],pic=r&&rcPic(r);if(!pic)return;
  const tags=d?`<div class="rtags" style="margin-top:12px">${d.s.map(k=>`<span class="rtag" dir="auto">${esc(rcTok(k))}</span>`).join('')}</div>`:'';
  $('sheet').innerHTML=sheet(d?L(d.t):(r.name||T('recipes')),`${tags}<img class="rbig" src="${pic}" alt="">${d&&d.img2?`<p class="help" style="margin:12px 0 0">${esc(T('rcScreen'))}</p><img class="rbig" src="${d.img2}" alt="">`:''}${d?`<p class="help" style="margin:10px 0 0" dir="auto">${esc(L(d.by))}</p>`:''}`)}
});
// bigger than other photos (900px) so "See big" is sharp; about 100 KB each
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset||!t.dataset.rimg||!t.files||!t.files[0])return;const r=find('recipes',t.dataset.rimg);if(!r)return;
 const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  r.img=c.toDataURL('image/jpeg',.8);touch(r);save();render(1)};im.src=fr.result};fr.readAsDataURL(t.files[0])});
