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
