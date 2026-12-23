/* City Boi, Part 3b: the City Boi tab.
   Today (a daily prompt, a challenge and an outfit pick), captions and bio ideas, poses and shot lists,
   and quick offline cards for the Canon PowerShot SX740 HS. */

Object.assign(WORDS.en,{
 bToday:'Today',bCaps:'Captions',bPoses:'Poses',bCam:'Camera',
 dailyPrompt:'Today’s City Boi prompt',challenge:'Today’s challenge',didIt:'I did it',didItDone:'Done ✓',another:'Another one',streak:'Challenges done',
 outfitPick:'Outfit pick',rules:'City Boi’s rules',
 mood:'Mood',english:'English',arabic:'Arabic',shuffle:'Shuffle',saveCap:'Save to Captions',savedCap:'Saved to Content → Captions',bio:'Bio ideas',tags:'Hashtags',
 own:'You already own',toAdd:'Poses to add',look:'Look',feel:'Mood',shotLists:'Shot lists',
 camNote:'Check each setting against Canon’s manual the first time. Menu names can differ slightly. The SX740 HS has no RAW, so get the colour right in the camera.',
 steps:'Steps',checkManual:'check in the manual'
});
Object.assign(WORDS.ar,{
 bToday:'اليوم',bCaps:'كابشنات',bPoses:'وقفات',bCam:'الكاميرا',
 dailyPrompt:'جملة سيتي بوي اليوم',challenge:'تحدي اليوم',didIt:'سويته',didItDone:'تم ✓',another:'غيره',streak:'تحديات خلصتها',
 outfitPick:'اقتراح لبس',rules:'قوانين سيتي بوي',
 mood:'الجو',english:'إنجليزي',arabic:'عربي',shuffle:'لخبط',saveCap:'احفظ في الكابشنات',savedCap:'انحفظ في المحتوى ← الكابشن',bio:'أفكار للبايو',tags:'هاشتاقات',
 own:'وقفات عندك',toAdd:'وقفات تضيفها',look:'وين تطالع',feel:'الإحساس',shotLists:'قوائم اللقطات',
 camNote:'شيك كل إعداد مع دليل كانون أول مرة. أسماء القوائم ممكن تختلف شوي. الـ SX740 HS ما فيه RAW، فخل اللون صح من الكاميرا.',
 steps:'الخطوات',checkManual:'شيك الدليل'
});

const DAILY=[
 {en:'Walk in like you were invited, because you were.',ar:'ادخل كأنك معزوم، لأنك معزوم.'},
 {en:'Never explain the outfit today. If someone asks, smile.',ar:'لا تشرح لبسك اليوم. إذا أحد سأل، ابتسم.'},
 {en:'Shades on until the moment is right.',ar:'النظارة لابسها لين يجي الوقت الصح.'},
 {en:'Every post gets one wink. Today, so does every room.',ar:'كل بوست له غمزة. واليوم كل مكان تدخله بعد.'},
 {en:'Different city, same shades. Own the street you’re on.',ar:'مدينة ثانية، نفس النظارة. خل الشارع اللي أنت فيه لك.'},
 {en:'You’re not lost. The city found you.',ar:'أنت مو ضايع. المدينة لقتك.'},
 {en:'One bold luxury piece. Let everything else stay quiet.',ar:'قطعة فخمة وحدة جريئة. والباقي خله هادي.'},
 {en:'Mysterious but fun. Say less, wink more.',ar:'غامض بس مرح. تكلم أقل، اغمز أكثر.'},
 {en:'The runway never ended. Walk like it.',ar:'الرنواي ما خلص. امشِ كذا.'},
 {en:'Be the guest the brand remembers.',ar:'كن الضيف اللي الماركة تتذكره.'},
 {en:'Wear the “girl brand” like it was made for you.',ar:'البس “ماركة البنات” كأنها مسوية لك.'},
 {en:'Riyadh at night, City Boi at large.',ar:'الرياض بالليل، وسيتي بوي طليق.'},
 {en:'Leave every place with a wink.',ar:'اطلع من كل مكان بغمزة.'},
 {en:'Too hot to handle, too cool to rush.',ar:'حار مرة، ورايق مرة.'}
];
const CHAL=[
 {en:'Keep the shades on until lunch. Take them off for one photo only.',ar:'خل النظارة لين الغدا. شيلها لصورة وحدة بس.'},
 {en:'Post a story with one Arabic word and nothing else.',ar:'نزّل ستوري فيها كلمة عربية وحدة وبس.'},
 {en:'Take one detail shot today: your shoes from above.',ar:'صوّر لقطة تفاصيل اليوم: جزمتك من فوق.'},
 {en:'Try one new pose from the Poses tab.',ar:'جرّب وقفة جديدة من قسم الوقفات.'},
 {en:'Shoot a flat lay before you leave the house.',ar:'صوّر فلات لاي قبل تطلع من البيت.'},
 {en:'Say hi to one brand or agency person, in a DM or in person.',ar:'سلّم على شخص من ماركة أو وكالة، رسالة أو وجهاً لوجه.'},
 {en:'Save 3 posts from creators you like and note why they work.',ar:'احفظ ٣ بوستات من مبدعين تحبهم واكتب ليش ناجحة.'},
 {en:'Do the white vs cream test in daylight.',ar:'سوّ اختبار الأبيض ولا الكريمي في ضوء النهار.'},
 {en:'Wear the powder blue today, near your face.',ar:'البس الأزرق الباودري اليوم، قريب من وجهك.'},
 {en:'Film a 3-second walk toward the camera. Shades on.',ar:'صوّر ٣ ثواني وأنت ماشي للكاميرا. النظارة لابسها.'},
 {en:'Write 3 captions of 6 words or fewer.',ar:'اكتب ٣ كابشنات، كل واحد ٦ كلمات أو أقل.'},
 {en:'Find one new spot in Riyadh to shoot: a door, a wall, a lift.',ar:'لقّ مكان جديد في الرياض للتصوير: باب، جدار، مصعد.'},
 {en:'Get ready with no phone for 20 minutes. Then one mirror photo.',ar:'تجهّز بدون جوال ٢٠ دقيقة. بعدين صورة مراية وحدة.'},
 {en:'Thobe day: thobe, ghutra, statement shades.',ar:'يوم الثوب: ثوب، غترة، نظارة لافتة.'},
 {en:'Take a candid laugh shot. No pose allowed.',ar:'صوّر ضحكة عفوية. ممنوع الوقفة.'},
 {en:'Reply to 5 comments in City Boi’s voice.',ar:'رد على ٥ تعليقات بصوت سيتي بوي.'},
 {en:'Plan this week’s posts in the Calendar.',ar:'خطط بوستات هالأسبوع في الجدول.'},
 {en:'Clean the camera lens and charge the battery. Ready for tonight.',ar:'نظف عدسة الكاميرا واشحن البطارية. جاهز لليلة.'},
 {en:'Pick one silver piece and build the outfit around it.',ar:'اختر قطعة فضة وحدة وابنِ اللبس حولها.'},
 {en:'Walk into one place like you own it. Nobody needs to know.',ar:'ادخل مكان وحد كأنه لك. ما أحد يحتاج يعرف.'}
];
const RULES=[{en:'Never explain the outfit.',ar:'لا تشرح اللبس أبد.'},{en:'Shades on until the moment is right.',ar:'النظارة لابسها لين يجي الوقت الصح.'},{en:'Every post gets one wink.',ar:'كل بوست له غمزة.'},{en:'Walk in like you were invited, because you were.',ar:'ادخل كأنك معزوم، لأنك معزوم.'}];

/* Captions by mood. English in City Boi's voice; Arabic in a Saudi voice. */
const CAPS={
 fit:{en:['Who is he ?!','Miu miu boi','Prada but make it Miumiu','How much Loewe is too much Loewe','Fit check: passed.','Never explaining this one.','Shades did the talking.','Same white tee, new attitude.'],ar:['مين هذا ؟!','الكشخة ما تنشرح','نفس التيشيرت، نفس الهيبة','ميو ميو بوي','لبس اليوم: بدون تعليق']},
 event:{en:['Fresh of the runway','Front row energy.','Invited, obviously.','+966 fashion week diary','Backdrop said hi.','The runway never ended.'],ar:['من الرنواي على طول','معزوم، أكيد','يوميات أسبوع الموضة +966','الصف الأول','الخلفية سلّمت']},
 night:{en:['Riyadh at night, City Boi at large.','Our Uber is outside','Our Uber is outside. Again.','Too hot to handle','Night shift: shades on.'],ar:['الرياض بالليل، سيتي بوي طليق','أوبرنا برا','الليل لنا','حار مرة','سهرة بالنظارة']},
 cafe:{en:['Slow morning before the runway','Coffee first, city second.','Cozy days, loud shades.','Table for one, attitude for two.'],ar:['صباح هادي قبل الرنواي','القهوة أول، المدينة بعدين','رواق ونظارة','طاولة لواحد']},
 travel:{en:['Different city, same shades.','City Boi checked in.','He’s not lost, the city found him.','New city, who dis?','Passport stamped, shades on.'],ar:['مدينة ثانية، نفس النظارة','سيتي بوي وصل','مو ضايع، المدينة لقته','مدينة جديدة، مين ذا؟']},
 thobe:{en:['Thobe days.','+966 hot n fun','Ghutra on, shades on.','Home team.'],ar:['أيام الثوب','+966 حار ومرح','غترة ونظارة','ولد الديرة']},
 mirror:{en:['More mirror selfies','Mirror, mirror.','The lift had good lighting.','Bathroom by design, fit by me.'],ar:['سيلفي مراية زيادة','المراية تعرف','إضاءة المصعد حلوة']},
 selfcare:{en:['Under-eye patches, shades on. Priorities.','Self-care, but make it fashion.','Glow first, go later.'],ar:['لزقات العيون والنظارة. أولويات.','عناية بس بستايل','أتوهج أول، أطلع بعدين']}
};
const MOODS=[['fit',{en:'Fit check',ar:'لبس اليوم'}],['event',{en:'Event',ar:'فعالية'}],['night',{en:'Night out',ar:'طلعة ليل'}],['cafe',{en:'Café',ar:'كافيه'}],['travel',{en:'Travel',ar:'سفر'}],['thobe',{en:'Thobe day',ar:'يوم الثوب'}],['mirror',{en:'Mirror',ar:'مراية'}],['selfcare',{en:'Self-care',ar:'عناية'}]];
const TAGS={fit:'#ootd #mensstyle #riyadhfashion #saudistyle #miumiu',event:'#fashionweek #riyadhevents #saudifashion #frontrow',night:'#riyadhnights #nightout #mensfashion #citylife',cafe:'#riyadhcafe #slowmorning #coffeetime #mensstyle',travel:'#travelstyle #citylife #streetstyle #mensfashion',thobe:'#thobe #saudistyle #ghutra #khaleejistyle',mirror:'#mirrorselfie #fitcheck #mensstyle',selfcare:'#selfcare #mensgrooming #skincare'};
const BIOS=[{en:'City Boi · Riyadh → everywhere 🕶',ar:'سيتي بوي · من الرياض لكل مكان 🕶'},{en:'Never explaining the outfit. Collabs: DM',ar:'ما أشرح اللبس. للتعاون: الخاص'},{en:'Fashion, cities and one wink per post 😉',ar:'موضة ومدن وغمزة لكل بوست 😉'},{en:'+966 hot n fun · men’s style · events',ar:'+966 · ستايل رجالي · فعاليات'}];

const POSES={
 own:[{n:{en:'Peace sign',ar:'علامة السلام'},l:'lens',m:{en:'Playful, friendly',ar:'مرح وودود'}},{n:{en:'Phone covering the face in a mirror',ar:'الجوال يغطي الوجه في المراية'},l:'mirror',m:{en:'Mystery',ar:'غموض'}},{n:{en:'Hand in pocket, wide stance',ar:'يد في الجيب، وقفة واسعة'},l:'past',m:{en:'Confident, relaxed',ar:'واثق ورايق'}},{n:{en:'Chin up with shades',ar:'الذقن مرفوع مع النظارة'},l:'lens',m:{en:'Power',ar:'هيبة'}},{n:{en:'The pout',ar:'البوز'},l:'lens',m:{en:'Cheeky humour',ar:'مزح وشقاوة'}}],
 add:[{n:{en:'Walking toward the camera',ar:'ماشي للكاميرا'},l:'past',m:{en:'Arrival, energy',ar:'وصول وطاقة'}},{n:{en:'Looking back over the shoulder',ar:'تطالع ورا من فوق الكتف'},l:'lens',m:{en:'Mystery, a tease',ar:'غموض ولعب'}},{n:{en:'Sitting low on stairs or a ledge, legs wide',ar:'جالس تحت على درج أو حافة، الرجول مفتوحة'},l:'away',m:{en:'Cool, editorial',ar:'كول ومجلة'}},{n:{en:'Leaning on a wall, one foot up',ar:'مسند على جدار، رجل مرفوعة'},l:'down',m:{en:'Effortless',ar:'بدون مجهود'}},{n:{en:'Lying on grass or a bed, shot from above',ar:'منسدح على عشب أو سرير، تصوير من فوق'},l:'lens',m:{en:'Soft, playful',ar:'ناعم ومرح'}},{n:{en:'Black-and-white close-up',ar:'قريب بالأبيض والأسود'},l:'lens',m:{en:'Intense',ar:'قوي'}},{n:{en:'Walking past the camera, looking away',ar:'ماشي جنب الكاميرا وتطالع بعيد'},l:'away',m:{en:'Candid, paparazzi',ar:'عفوي، باباراتزي'}},{n:{en:'Hand on collar, or adjusting shades or cap',ar:'يد على الياقة، أو تعدل النظارة أو الكاب'},l:'down',m:{en:'Detail, polish',ar:'تفاصيل وأناقة'}},{n:{en:'Candid laugh',ar:'ضحكة عفوية'},l:'away',m:{en:'Warm, real',ar:'دافي وحقيقي'}}]
};
const LOOKW={lens:{en:'At the lens',ar:'على العدسة'},past:{en:'Just past the lens',ar:'جنب العدسة'},down:{en:'Down',ar:'تحت'},away:{en:'Away',ar:'بعيد'},mirror:{en:'At the mirror',ar:'على المراية'}};
const SHOTS=[
 [{en:'Fit check',ar:'لبس اليوم'},{en:'1. Full look, wide stance, from chest height, zoomed in a little.\n2. Walking toward the camera.\n3. Detail: shades, chain, shoes.\n4. Over-the-shoulder look back.\n5. The wink.',ar:'١. اللبس كامل، وقفة واسعة، من مستوى الصدر مع زوم بسيط.\n٢. ماشي للكاميرا.\n٣. تفاصيل: نظارة، سلسال، جزمة.\n٤. نظرة ورا من فوق الكتف.\n٥. الغمزة.'}],
 [{en:'Product',ar:'منتج'},{en:'1. Product alone, top-down, window light.\n2. In your hand, close.\n3. On you, the full look.\n4. Detail of the logo or texture.\n5. You using it, candid.',ar:'١. المنتج لحاله، من فوق، ضوء الشباك.\n٢. في يدك، قريب.\n٣. عليك، اللبس كامل.\n٤. تفاصيل الشعار أو الخامة.\n٥. وأنت تستخدمه، عفوي.'}],
 [{en:'Café',ar:'كافيه'},{en:'1. The cup and your hand, from above.\n2. You at the table, looking away.\n3. The place: door, sign, light.\n4. Candid laugh.\n5. Walking out, shades on.',ar:'١. الكوب ويدك، من فوق.\n٢. أنت على الطاولة، تطالع بعيد.\n٣. المكان: الباب، اللوحة، الإضاءة.\n٤. ضحكة عفوية.\n٥. طالع والنظارة لابسها.'}],
 [{en:'Night out',ar:'طلعة ليل'},{en:'1. Flash full look against a wall.\n2. In the car or lift, mirror.\n3. City lights behind you, slow flash.\n4. Detail: watch, rings, shades.\n5. Walking away, look back.',ar:'١. اللبس كامل بالفلاش على جدار.\n٢. في السيارة أو المصعد، مراية.\n٣. أضواء المدينة وراك، فلاش بطيء.\n٤. تفاصيل: ساعة، خواتم، نظارة.\n٥. ماشي بعيد وتلتفت.'}],
 [{en:'Event',ar:'فعالية'},{en:'1. You at the backdrop, chin up.\n2. The venue sign or entrance.\n3. A detail of the décor or the brand.\n4. Candid with people, looking away.\n5. Leaving: the wink.',ar:'١. أنت عند الخلفية، الذقن مرفوع.\n٢. لوحة المكان أو المدخل.\n٣. تفاصيل الديكور أو الماركة.\n٤. عفوي مع الناس، تطالع بعيد.\n٥. وأنت طالع: الغمزة.'}]
];
const CAM=[
 {t:{en:'Sunset colours',ar:'ألوان الغروب'},s:{en:'Mode dial to P.\nPress FUNC./SET → White balance → Cloudy (warmer) or Shade (warmest).\nFUNC./SET → My Colors → Vivid or Positive Film (check in the manual).\nExposure −1/3 to −2/3 so the sky keeps its colour.\nTap or half-press to focus on your face.',ar:'حط القرص على P.\nاضغط FUNC./SET ← توازن الأبيض ← Cloudy (أدفى) أو Shade (أدفى شي).\nFUNC./SET ← My Colors ← Vivid أو Positive Film (شيك الدليل).\nالتعريض −1/3 إلى −2/3 عشان السما تحتفظ بلونها.\nركّز على وجهك.'}},
 {t:{en:'Golden hour',ar:'الساعة الذهبية'},s:{en:'The hour before sunset. Sun behind you or to the side.\nP mode, White balance → Daylight (keeps the gold) or Cloudy.\nExposure 0 to +1/3 so your face stays bright.\nZoom in a little for a softer background.',ar:'الساعة اللي قبل الغروب. الشمس وراك أو على جنب.\nوضع P، توازن الأبيض ← Daylight (يحافظ على الذهبي) أو Cloudy.\nالتعريض 0 إلى +1/3 عشان وجهك يكون منور.\nزوم بسيط عشان الخلفية تنعم.'}},
 {t:{en:'Warm film look',ar:'لوك الفيلم الدافي'},s:{en:'Your one colour edit starts here.\nP mode, White balance → Cloudy.\nMy Colors → Neutral (softer colour, check in the manual).\nExposure −1/3.\nThen the same warm film filter on every photo in your editing app.',ar:'تعديل اللون الموحد يبدأ من هنا.\nوضع P، توازن الأبيض ← Cloudy.\nMy Colors ← Neutral (ألوان أنعم، شيك الدليل).\nالتعريض −1/3.\nبعدين نفس فلتر الفيلم الدافي على كل صورة في تطبيق التعديل.'}},
 {t:{en:'Night and events',ar:'الليل والفعاليات'},s:{en:'For the flash night look: flash On, stand close to a wall.\nFor city lights behind you: flash Slow Synchro, hold very still.\nISO as low as the light allows (Auto with a low max, or 400 to 800).\nSteady the camera on a table or lean on a wall.',ar:'للوك الليل بالفلاش: الفلاش On، قف قريب من جدار.\nلأضواء المدينة وراك: الفلاش Slow Synchro، اثبت مرة.\nالـ ISO أقل ما يمكن (Auto بحد منخفض، أو 400 إلى 800).\nثبّت الكاميرا على طاولة أو اسند على جدار.'}},
 {t:{en:'Outfit shots',ar:'صور اللبس'},s:{en:'Step back and zoom in a little (about 2x to 3x): less distortion, longer legs.\nCamera at chest height, not above your head.\nP mode, exposure 0.',ar:'ارجع لورا وسوّ زوم بسيط (تقريباً 2x إلى 3x): تشويه أقل ورجول أطول.\nالكاميرا بمستوى الصدر، مو فوق راسك.\nوضع P، التعريض 0.'}},
 {t:{en:'Products and flat lays',ar:'المنتجات والفلات لاي'},s:{en:'Window light, no direct sun.\nShoot straight from above.\nWhite balance → Daylight, My Colors → Off.\nThe camera switches to close-up focus by itself in Auto; check the flower icon.',ar:'ضوء الشباك، بدون شمس مباشرة.\nصوّر من فوق على طول.\nتوازن الأبيض ← Daylight، My Colors ← Off.\nفي Auto الكاميرا تحوّل للتركيز القريب لحالها؛ شيك أيقونة الوردة.'}},
 {t:{en:'Reels',ar:'الريلز'},s:{en:'4K 30p for the sharpest picture, or Full HD 60p to slow it down later.\nKeep image stabilisation on.\nFor sound, record a voice-over on your phone if needed.',ar:'4K 30p لأوضح صورة، أو Full HD 60p عشان تبطّئه بعدين.\nخل مثبت الصورة شغال.\nللصوت، سجّل التعليق بالجوال إذا احتجت.'}},
 {t:{en:'Shooting yourself',ar:'تصوّر نفسك'},s:{en:'Flip the screen up to see your pose.\nUse the self-timer (10 seconds), or Canon’s Camera Connect app on your phone as a remote over Wi-Fi or Bluetooth.\nPut the camera on a small tripod at chest height.',ar:'اقلب الشاشة لفوق عشان تشوف وقفتك.\nاستخدم المؤقت (١٠ ثواني)، أو تطبيق Camera Connect من كانون على جوالك كريموت عبر الواي فاي أو البلوتوث.\nحط الكاميرا على ترايبود صغير بمستوى الصدر.'}}
];

if(!S.cb||typeof S.cb!=='object')S.cb={};
let bsub='today',chOff=0,mood='fit',capLang=null,capSeed=0;
try{bsub=localStorage.getItem(KEY+'.bsub')||'today'}catch(e){}
const BSUBS=[['today','bToday'],['caps','bCaps'],['poses','bPoses'],['cam','bCam']];
if(!BSUBS.some(x=>x[0]===bsub))bsub='today';
const dayN=()=>Math.floor((Date.now()+3*36e5)/864e5); // Riyadh day number
const pickD=(arr,off)=>arr[((dayN()+(off||0))%arr.length+arr.length)%arr.length];

function vCity(){
 const chips=BSUBS.map(x=>`<button class="chip${bsub===x[0]?' on':''}" data-act="bsub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('cityboi'))}</div><h2>${esc(T((BSUBS.find(x=>x[0]===bsub)||BSUBS[0])[1]))}</h2></section>
 <div class="chips sticky">${chips}</div>${({today:vBToday,caps:vBCaps,poses:vBPoses,cam:vBCam})[bsub]()}`}

function vBToday(){const d=ds(new Date()),done=!!(S.cb.done&&S.cb.done[d]&&chOff===0),n=Object.keys(S.cb.done||{}).length;
 return `<div class="card tile t-butter tilt" data-act="tiltOn"><span class="lbl">${esc(T('dailyPrompt'))}</span><div class="big">${esc(L(pickD(DAILY)))}</div><div class="help" style="margin:6px 0 0">${esc(T('tiltHint'))}</div></div>
 <div class="card tile t-pink"><span class="lbl">${esc(T('challenge'))}</span><div class="big2">${MO.text('chal',L(pickD(CHAL,chOff*7)))}</div>
  <div class="row wrap" style="margin-top:12px"><button class="btn sm" data-act="chDone">${esc(done?T('didItDone'):T('didIt'))}</button><button class="btn alt sm" data-act="chNext">${esc(T('another'))}</button><span class="sp"></span><span class="help" style="margin:0">${esc(T('streak'))}: ${MO.num('chn',n,'i')}</span></div></div>
 <div class="card tile t-mint"><span class="lbl">${esc(T('outfitPick'))}</span><div class="big2">${esc(L(pickD(COMBOS)))}</div></div>
 <div class="card tile t-lilac"><span class="lbl">${esc(T('rules'))}</span><ul class="soon">${RULES.map(r=>`<li>${esc(L(r))}</li>`).join('')}</ul></div>`}

function vBCaps(){const lang=capLang||S.lang,list=CAPS[mood][lang]||CAPS[mood].en,shown=list.map((c,i)=>list[(i+capSeed)%list.length]);
 return `<span class="lbl" style="margin-top:14px">${esc(T('mood'))}</span><div class="opts">${MOODS.map(m=>`<button class="chip sm${mood===m[0]?' on':''}" data-act="moodPick" data-v="${m[0]}">${esc(L(m[1]))}</button>`).join('')}</div>
 <div class="seg" style="margin-top:12px">${[['en',T('english')],['ar',T('arabic')]].map(o=>`<button class="${lang===o[0]?'on':''}" data-act="capLang" data-v="${o[0]}">${esc(o[1])}</button>`).join('')}</div>
 <div class="card">${shown.map(c=>`<div class="brow"><span class="sp capline" dir="auto">${esc(c)}</span><button class="btn alt xs" data-act="capLineCopy" data-v="${esc(c)}">${esc(T('copy'))}</button><button class="btn alt xs" data-act="capLineSave" data-v="${esc(c)}">＋</button></div>`).join('')}
  <button class="link" data-act="capShuffle">↻ ${esc(T('shuffle'))}</button></div>
 <div class="card"><span class="lbl">${esc(T('tags'))}</span><div class="capt tags" dir="ltr">${esc(TAGS[mood])}</div><button class="btn alt sm" data-act="capLineCopy" data-v="${esc(TAGS[mood])}" style="margin-top:8px">${esc(T('copy'))}</button></div>
 <div class="card tile t-lilac"><span class="lbl">${esc(T('bio'))}</span>${BIOS.map(b=>`<div class="brow"><span class="sp" dir="auto">${esc(L(b))}</span><button class="btn alt xs" data-act="capLineCopy" data-v="${esc(L(b))}">${esc(T('copy'))}</button></div>`).join('')}</div>
 ${promptBtn('captions')}`}

function vBPoses(){const card=(p,tint)=>`<div class="pose lazy">${poseArt(POSEKEY[p.n.en])}<div class="sp"><div class="tt" dir="auto">${esc(L(p.n))}</div><div class="help" style="margin:2px 0 0">${esc(T('look'))}: ${esc(L(LOOKW[p.l]))} · ${esc(T('feel'))}: ${esc(L(p.m))}</div></div></div>`;
 return `<span class="lbl" style="margin-top:14px">${esc(T('own'))}</span><div class="card tile t-mint">${POSES.own.map(p=>card(p)).join('')}</div>
 <span class="lbl" style="margin-top:18px">${esc(T('toAdd'))}</span><div class="card">${POSES.add.map(p=>card(p)).join('')}</div>
 <span class="lbl" style="margin-top:18px">${esc(T('shotLists'))}</span>${SHOTS.map((s,i)=>`<div class="card${i%2?'':' tile t-butter'}"><div class="st">${esc(L(s[0]))}</div><pre class="body" dir="auto">${esc(L(s[1]))}</pre></div>`).join('')}`}

function vBCam(){return `<div class="note">${esc(T('camNote'))}</div>`+CAM.map((c,i)=>`<div class="card lazy${i<3?' tile t-'+['butter','pink','lilac'][i]:''}"><div class="camh">${camArt(i)}<div class="st sp">${esc(L(c.t))}</div></div><pre class="body" dir="auto">${esc(L(c.s))}</pre></div>`).join('')}

VIEWS.cityboi=vCity;

Object.assign(A,{
 bsub(v){bsub=v;try{localStorage.setItem(KEY+'.bsub',v)}catch(e){}render()},
 chDone(){const d=ds(new Date());S.cb.done=S.cb.done||{};if(S.cb.done[d])delete S.cb.done[d];else S.cb.done[d]=1;chOff=0;S.cb.mod=now();save();render(1)},
 chNext(){chOff++;render(1)},
 moodPick(v){mood=v;capSeed=0;render(1)},
 capLang(v){capLang=v;render(1)},
 capShuffle(){capSeed+=3;render(1)},
 capLineCopy(v){copyText(v)},
 capLineSave(v){add('captions',{video:'',text:v,keywords:'',tags:TAGS[mood]||'',status:'draft'});SAFE.toast(T('savedCap'),'success')}
});
