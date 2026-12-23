/* City Boi, Part 3a: the Looks tab.
   Style profile, My Looks (colours, face shape, glasses, jewellery, grooming), what to buy and the outfit log.
   Guide text lives here in English and Arabic. What Faisal changes is saved in S.profile, S.looks and the lists. */

Object.assign(WORDS.en,{
 lProf:'Profile',lCol:'Colours',lFace:'Face',lGlass:'Glasses',lJew:'Jewellery',lGroom:'Grooming',lBuy:'What to buy',lFits:'Outfits',
 firstGuess:'First guess from your photos. Confirm it in daylight with no filter.',
 inOneLine:'In one line',editThis:'Edit',resetText:'Back to the original',
 nearFace:'Best near your face',accent:'Your accent',testFirst:'Test before buying',bottoms:'For trousers and shoes',combos:'Outfit combos',
 colourCard:'Show my colour card',seasonT:'Your season',seasonIs:'Deep Autumn',seasonWhy:'Your palette is deep, warm and rich, slightly muted: that’s Deep Autumn. Deep Winter is the close neighbour. Daylight mirror test: if pure black, bright white and icy pink look sharper on you than cream, camel and olive, lean Winter.',sNeutral:'Neutrals (your base)',sGreen:'Greens',sRed:'Reds and oranges',sGold:'Yellows and golds',sBlue:'Blues and purples',sBold:'Accents for one bold piece',sThobe:'Winter thobe colours',sWinter:'If you’re Deep Winter instead',colourCardNote:'Hold this up next to the piece in the shop.',
 whiteCream:'White or cream?',whiteCreamHow:'In daylight with no filter, hold a stark white tee under your chin, then a cream one. Whichever makes your skin look clearer wins.',
 white:'White',cream:'Cream',notYet:'Not tested yet',winnerIs:'Winner',
 metalTitle:'Your metals',metalIs:'Silver and white gold',
 faceCheck:'Face shape check',faceHow:'Take a photo straight on in daylight, hair pulled back, no filter. Then answer three questions.',
 q1:'Which part is widest?',q2:'How long is your face?',q3:'How is your jaw?',
 aForehead:'Forehead',aCheek:'Cheekbones',aJaw:'Jaw',aSame:'About the same',
 aLonger:'Clearly longer than wide',aEqual:'About as long as wide',
 aSoft:'Soft and rounded',aSharp:'Sharp and angular',aPoint:'Narrow, pointed chin',
 yourShape:'Your face shape',notChecked:'Not checked yet. Until then, City Boi uses the first guess: between oval and round.',
 redo:'Check again',means:'What it means',
 suits:'Suits you',avoid:'Avoid',lensCols:'Lens colours for you',rx:'Prescription glasses',sun:'Sunglasses',
 savedFrames:'Frames I like',addFrame:'Save a frame',frameName:'Name or brand',link:'Link',photo:'Photo',addPhoto:'Add a photo',noFrames:'No frames saved yet.',
 chain:'Chain',rings:'Rings',watch:'Watch',earrings:'Earrings',howMuch:'How much is too much',
 hair:'Haircut',moustache:'Moustache and beard',caps:'Caps and hats',
 gap:'Gap-fillers',tryThis:'Styles to try',skip:'Skip these',addWish:'Add to wishlist',added:'On your wishlist',
 wishlist:'Wishlist',wishItem:'Item',why:'Why',got:'Got it',noWish:'Your wishlist is empty. Add items from the lists above.',
 buyNote:'Only colours and shapes from My Looks. Items, not prices: check the shop yourself.',
 newOutfit:'Log an outfit',pieces:'What you wore',felt:'Felt like City Boi?',noFits:'No outfits logged yet. Add a photo after you get dressed.',
 photoNote:'Photos are shrunk to about 480 px, so they stay light and fit in your backup.',
 profNote:'From 18 of your Instagram posts. Tap Edit on any part to change it. It keeps learning when you add outfits (AI photo check comes in Part 5).'
});
Object.assign(WORDS.ar,{
 lProf:'ستايلك',lCol:'الألوان',lFace:'الوجه',lGlass:'النظارات',lJew:'الإكسسوارات',lGroom:'العناية',lBuy:'وش تشتري',lFits:'لبسك',
 firstGuess:'تخمين أول من صورك. تأكد منه في ضوء النهار بدون فلتر.',
 inOneLine:'بسطر واحد',editThis:'عدّل',resetText:'رجّع الأصل',
 nearFace:'أحسن شي قريب من وجهك',accent:'لونك المميز',testFirst:'جرّبه قبل تشتري',bottoms:'للبناطيل والجزم',combos:'تنسيقات',
 colourCard:'اعرض بطاقة ألواني',seasonT:'فصلك',seasonIs:'خريف غامق',seasonWhy:'ألوانك غامقة ودافية وغنية وهادية شوي: هذا الخريف الغامق. الشتاء الغامق قريب منه. جرّب قدام المراية في ضوء النهار: إذا الأسود الصافي والأبيض الناصع والوردي الثلجي طلعوا أحلى عليك من الكريمي والجملي والزيتي، فأنت أقرب للشتاء.',sNeutral:'المحايدة (أساسك)',sGreen:'الأخضر',sRed:'الأحمر والبرتقالي',sGold:'الأصفر والذهبي',sBlue:'الأزرق والبنفسجي',sBold:'لقطعة وحدة جريئة',sThobe:'ألوان الثياب الشتوية',sWinter:'إذا طلعت شتاء غامق',colourCardNote:'ارفعها جنب القطعة في المحل.',
 whiteCream:'أبيض ولا كريمي؟',whiteCreamHow:'في ضوء النهار بدون فلتر، حط تيشيرت أبيض صافي تحت ذقنك، بعدين كريمي. اللي يخلي بشرتك أصفى هو الفايز.',
 white:'أبيض',cream:'كريمي',notYet:'ما جربته للحين',winnerIs:'الفايز',
 metalTitle:'معادنك',metalIs:'فضة وذهب أبيض',
 faceCheck:'فحص شكل الوجه',faceHow:'صوّر وجهك من قدام في ضوء النهار، الشعر لورا، بدون فلتر. بعدين جاوب ثلاث أسئلة.',
 q1:'وش أعرض جزء؟',q2:'كم طول وجهك؟',q3:'كيف فكك؟',
 aForehead:'الجبهة',aCheek:'عظام الخد',aJaw:'الفك',aSame:'تقريباً نفس الشي',
 aLonger:'أطول من عرضه بوضوح',aEqual:'طوله تقريباً مثل عرضه',
 aSoft:'ناعم ومدور',aSharp:'حاد وزوايا',aPoint:'ذقن ضيق ومدبب',
 yourShape:'شكل وجهك',notChecked:'ما فحصته للحين. لين تفحصه، سيتي بوي يستخدم التخمين الأول: بين البيضاوي والمدور.',
 redo:'افحص مرة ثانية',means:'وش يعني',
 suits:'يناسبك',avoid:'تجنّب',lensCols:'ألوان العدسات لك',rx:'نظارات طبية',sun:'نظارات شمسية',
 savedFrames:'إطارات عجبتني',addFrame:'احفظ إطار',frameName:'الاسم أو الماركة',link:'الرابط',photo:'صورة',addPhoto:'أضف صورة',noFrames:'ما حفظت إطارات للحين.',
 chain:'السلسال',rings:'الخواتم',watch:'الساعة',earrings:'الأقراط',howMuch:'كم كثير كثير',
 hair:'قصة الشعر',moustache:'الشنب واللحية',caps:'الكابات والقبعات',
 gap:'قطع ناقصتك',tryThis:'ستايلات جرّبها',skip:'خلك منها',addWish:'أضف لقائمة الرغبات',added:'في قائمتك',
 wishlist:'قائمة الرغبات',wishItem:'القطعة',why:'ليش',got:'اشتريتها',noWish:'قائمتك فاضية. أضف من القوائم فوق.',
 buyNote:'ألوان وأشكال من إطلالتي بس. قطع بدون أسعار: شيك المحل بنفسك.',
 newOutfit:'سجّل لبسة',pieces:'وش لبست',felt:'حسيت إنك سيتي بوي؟',noFits:'ما سجلت لبس للحين. أضف صورة بعد ما تلبس.',
 photoNote:'الصور تتصغر لحوالي ٤٨٠ بكسل عشان تكون خفيفة وتدخل في النسخة الاحتياطية.',
 profNote:'من ١٨ بوست في انستقرامك. اضغط عدّل على أي جزء عشان تغيره. يتعلم أكثر لما تضيف لبسك (فحص الصور بالذكاء الاصطناعي في الجزء ٥).'
});
const L=o=>o==null?'':typeof o==='string'?o:(o[S.lang]||o.en);

/* ---------- guide content ---------- */
const PROFILE_DEF=[
 ['line',{en:'Big, relaxed shapes in clean basics, with one playful luxury piece and statement shades.',ar:'قصّات كبيرة ومريحة بقطع أساسية نظيفة، مع قطعة فخمة مرحة ونظارة لافتة.'}],
 ['shape',{en:'Volume on top and bottom: boxy oversized tees, big blazers, bombers, very wide jeans or trousers that pool over the shoes. Rarely slim.',ar:'حجم فوق وتحت: تيشيرتات واسعة مربعة، بليزرات كبيرة، بومبر، جينز أو بناطيل واسعة مرة تنزل على الجزمة. نادراً ضيق.'}],
 ['colours',{en:'White tee, light-wash blue denim, black, tan or camel. Powder blue is the accent. Bright colour is rare (a green bag, a gold or orange lens).',ar:'تيشيرت أبيض، جينز أزرق فاتح، أسود، بيج أو جملي. الأزرق الباودري هو لونك المميز. الألوان الفاقعة نادرة (شنطة خضرا، عدسة ذهبية أو برتقالية).'}],
 ['brands',{en:'Miu Miu most of all (caps, a cowboy hat, a jacket: wearing a “girl brand” with confidence is the most “him” thing), Loewe, Prada, Jacquemus, Bottega. Chunky runners and chunky derbies.',ar:'ميو ميو أكثر شي (كابات، قبعة كاوبوي، جاكيت: لبس “ماركة بنات” بثقة هو أكثر شي يشبهك)، لويفي، برادا، جاكموس، بوتيغا. سنيكرز ضخمة وديربي ضخمة.'}],
 ['sig',{en:'Sunglasses (wraparound, shield, tinted, white frames), caps, moustache, peace sign, pout, mirror selfies.',ar:'نظارات (ملتفة، درع، ملونة، إطار أبيض)، كابات، شنب، علامة السلام، البوز، سيلفي المراية.'}],
 ['layer',{en:'A white tee under almost everything. White tee + powder-blue shirt + tan bomber is one of your strongest looks.',ar:'تيشيرت أبيض تحت كل شي تقريباً. تيشيرت أبيض + قميص أزرق باودري + بومبر بيج من أقوى لبساتك.'}],
 ['where',{en:'Luxury boutiques, event backdrops (fashion weeks, Bvlgari), hotel lifts, design-led bathrooms.',ar:'بوتيكات فخمة، خلفيات الفعاليات (أسابيع الموضة، بولغري)، مصاعد الفنادق، حمامات بتصميم حلو.'}],
 ['works',{en:'Attitude and mystery: shades on, face partly hidden, strong pose. Top three by views: “Who is he ?!” (22.2K), “Fresh of the runway” (20.6K), Istanbul street mirror selfie (19.8K). Event backdrops do well; plain boutique mirror selfies do less.',ar:'الهيبة والغموض: النظارة لابسها، الوجه نصه مخفي، وقفة قوية. أعلى ثلاث مشاهدات: “Who is he ?!” (22.2K)، “Fresh of the runway” (20.6K)، سيلفي مراية في شارع بإسطنبول (19.8K). خلفيات الفعاليات تنجح؛ سيلفي المراية العادي في البوتيك أقل.'}]
];
const PKEY={line:{en:'In one line',ar:'بسطر واحد'},shape:{en:'Shape',ar:'القصّة'},colours:{en:'Colours',ar:'الألوان'},brands:{en:'Brands',ar:'الماركات'},sig:{en:'Signatures',ar:'بصمتك'},layer:{en:'Layering',ar:'الطبقات'},where:{en:'Where you shoot',ar:'وين تصوّر'},works:{en:'What performs best',ar:'وش ينجح أكثر'}};

const COLS={
 face:[['Camel','#c19a6b',{ar:'جملي'}],['Tan','#d2b48c',{ar:'بيج'}],['Olive','#708238',{ar:'زيتي'}],['Chocolate','#5c3a21',{ar:'بني شوكولا'}],['Rust','#b7410e',{ar:'صدئي'}],['Burgundy','#800020',{ar:'عنابي'}],['Cream','#f3ead3',{ar:'كريمي'}],['Navy','#1f2a44',{ar:'كحلي'}],['Black','#141414',{ar:'أسود'}]],
 accent:[['Powder blue','#b0cbe6',{ar:'أزرق باودري'}]],
 test:[['Mint','#b8e2c8',{ar:'نعناعي'}],['Lilac','#cdb7e6',{ar:'ليلكي'}],['Baby pink','#f4c6d0',{ar:'وردي فاتح'}],['Greyish beige','#c8bfb2',{ar:'بيج رمادي'}]],
 bottoms:[['Light-wash denim','#a9bdd6',{ar:'جينز فاتح'}],['White','#fafafa',{ar:'أبيض'}],['Stone','#d6cdbd',{ar:'حجري'}],['Grey','#9a9a9a',{ar:'رمادي'}],['Black','#141414',{ar:'أسود'}]]
};
/* v6.1: Faisal's season palette (Deep Autumn), added from his list */
const SEASON=[
 ['sNeutral',[['Espresso brown','#3b2418','بني إسبريسو'],['Coffee brown','#5a3d2b','بني قهوة'],['Taupe','#8b7d6b','توب'],['Warm charcoal','#45403b','فحمي دافي'],['Stone','#cfc4b0','حجري'],['Oatmeal','#d8cbb0','شوفاني'],['Ivory and cream','#f3ead3','عاجي وكريمي'],['Khaki','#b5a27a','كاكي'],['Dark denim navy','#22304a','كحلي جينز غامق']]],
 ['sGreen',[['Olive','#6b6b2e','زيتي'],['Khaki green','#7d7a4f','أخضر كاكي'],['Forest green','#2e4a2e','أخضر غابة'],['Bottle green','#1f4433','أخضر قنينة'],['Moss','#6b7445','طحلبي'],['Deep teal','#1f5257','تيل غامق'],['Petrol blue-green','#1d4f5c','أزرق بترولي']]],
 ['sRed',[['Burgundy','#6d1a2a','عنابي'],['Oxblood','#4f1418','دم الغزال'],['Brick red','#8f3b2b','أحمر طوبي'],['Rust','#a14a22','صدئي'],['Terracotta','#b45f3e','تيراكوتا'],['Burnt orange','#c2581f','برتقالي محروق'],['Paprika','#a8361f','بابريكا']]],
 ['sGold',[['Mustard','#c09a2b','خردلي'],['Ochre','#b9822b','أوكر'],['Antique gold','#a8873d','ذهبي عتيق'],['Honey','#c8923a','عسلي'],['Caramel','#a8672f','كراميل']]],
 ['sBlue',[['Navy','#1f2a44','كحلي'],['Ink blue','#1b2b4b','أزرق حبري'],['Slate blue','#4f6378','أزرق إردوازي'],['Denim blue','#3f5f86','أزرق جينز'],['Aubergine','#3d1f33','باذنجاني'],['Plum','#5b2a45','برقوقي']]],
 ['sBold',[['Tomato red','#c8341f','أحمر طماطم'],['Emerald','#11704f','زمردي'],['Turquoise','#1e9a92','فيروزي'],['Saffron','#e0a21c','زعفراني']]],
 ['sThobe',[['Espresso','#3b2418','إسبريسو'],['Bottle green','#1f4433','أخضر قنينة'],['Oxblood or burgundy','#5c1620','دم الغزال أو عنابي'],['Ink navy','#1b2640','كحلي حبري'],['Camel','#c19a6b','جملي'],['Taupe-grey','#8a8279','توب رمادي'],['Dark olive','#4b4d24','زيتي غامق']]],
 ['sWinter',[['Pure black','#0d0d0d','أسود صافي'],['Bright white','#ffffff','أبيض ناصع'],['Royal blue','#2d4fb3','أزرق ملكي'],['Cobalt','#0047ab','كوبالت'],['True red','#c8102e','أحمر صريح'],['Emerald','#11704f','زمردي'],['Fuchsia','#c8247d','فوشي'],['Icy pink','#f3d6e4','وردي ثلجي']]]
].map(([k,list])=>[k,list.map(([en,hex,ar])=>[en,hex,{ar}])]);
const COMBOS=[
 {en:'White tee + powder-blue shirt + tan bomber + light denim',ar:'تيشيرت أبيض + قميص أزرق باودري + بومبر بيج + جينز فاتح'},
 {en:'Cream wide trousers + chocolate knit + white sneakers',ar:'بنطلون كريمي واسع + تريكو بني + سنيكرز بيضا'},
 {en:'Black from top to toe + one camel piece',ar:'أسود من فوق لتحت + قطعة جملية وحدة'},
 {en:'Olive overshirt + white tee + light denim + silver chain',ar:'أوفرشيرت زيتي + تيشيرت أبيض + جينز فاتح + سلسال فضة'},
 {en:'Navy blazer + cream tee + stone trousers',ar:'بليزر كحلي + تيشيرت كريمي + بنطلون حجري'},
 {en:'Burgundy jacket + black trousers + white tee',ar:'جاكيت عنابي + بنطلون أسود + تيشيرت أبيض'},
 {en:'Thobe + ghutra + statement shades + one luxury piece',ar:'ثوب + غترة + نظارة لافتة + قطعة فخمة وحدة'}
];
/* Face shapes: what suits each one. */
const SHAPES={
 oval:{n:{en:'Oval',ar:'بيضاوي'},m:{en:'Balanced: slightly longer than wide, with a soft jaw. Most frames and cuts suit you; keep some structure.',ar:'متوازن: أطول شوي من عرضه وفكه ناعم. أغلب الإطارات والقصات تناسبك؛ خل فيها شوية زوايا.'},
  g:{en:'Rectangle, square, geometric, wraparound and shield. As wide as the widest part of your face.',ar:'مستطيل، مربع، هندسي، ملتف ودرع. بعرض أعرض جزء في وجهك.'},x:{en:'Frames much narrower than your face.',ar:'إطارات أضيق بكثير من وجهك.'},
  h:{en:'Height or texture on top with shorter sides: textured quiff, short taper.',ar:'ارتفاع أو تكستشر فوق والجوانب أقصر: كويف بتكستشر، تيبر قصير.'},c:{en:'Most caps; structured ones with some height look sharpest.',ar:'أغلب الكابات؛ الكابات المهيكلة بشوية ارتفاع أحلى.'}},
 round:{n:{en:'Round',ar:'مدور'},m:{en:'About as long as wide, with soft curves. Angles and height add structure and length.',ar:'طوله قريب من عرضه ومنحنياته ناعمة. الزوايا والارتفاع يعطونه شكل وطول.'},
  g:{en:'Rectangle, square, geometric, wraparound and shield. As wide as your face or a little wider.',ar:'مستطيل، مربع، هندسي، ملتف ودرع. بعرض وجهك أو أعرض شوي.'},x:{en:'Very small round frames: they make the face look rounder.',ar:'الإطارات المدورة الصغيرة مرة: تخلي الوجه يبان أدور.'},
  h:{en:'Height on top, short sides, no heavy fringe: textured quiff, pushed-up crop.',ar:'ارتفاع فوق، جوانب قصيرة، بدون غرة ثقيلة: كويف بتكستشر، شعر مرفوع.'},c:{en:'Structured caps with height and a brim, the cowboy hat. Skip flat or tight hats.',ar:'كابات مهيكلة بارتفاع وحافة، وقبعة الكاوبوي. خلك من القبعات المسطحة أو الضيقة.'}},
 square:{n:{en:'Square',ar:'مربع'},m:{en:'Forehead, cheekbones and jaw about the same width, strong jaw. Softer shapes balance it.',ar:'الجبهة والخد والفك بنفس العرض تقريباً، والفك قوي. الأشكال الأنعم توازنه.'},
  g:{en:'Rounded rectangles, aviators, softer shields.',ar:'مستطيلات بحواف مدورة، أفياتور، درع أنعم.'},x:{en:'Very boxy, sharp square frames.',ar:'إطارات مربعة حادة مرة.'},
  h:{en:'Soft texture on top, a bit of length; avoid very flat sides.',ar:'تكستشر ناعم فوق مع شوية طول؛ تجنب الجوانب المسطحة مرة.'},c:{en:'Rounded crowns and soft brims.',ar:'كابات بتاج مدور وحافة ناعمة.'}},
 oblong:{n:{en:'Long',ar:'طويل'},m:{en:'Clearly longer than wide. Width and depth balance the length.',ar:'أطول من عرضه بوضوح. العرض والعمق يوازنون الطول.'},
  g:{en:'Deep, wide frames; oversized squares; bold wraparounds.',ar:'إطارات عميقة وعريضة؛ مربعات كبيرة؛ ملتفة جريئة.'},x:{en:'Small, shallow frames.',ar:'إطارات صغيرة ورفيعة.'},
  h:{en:'Some width at the sides, no extra height on top; a fringe works.',ar:'شوية عرض على الجوانب، بدون ارتفاع زيادة فوق؛ الغرة تمشي.'},c:{en:'Lower crowns, wider brims.',ar:'تاج أقصر وحافة أعرض.'}},
 heart:{n:{en:'Heart',ar:'قلب'},m:{en:'Wider forehead, narrow pointed chin. Balance the top with weight lower down.',ar:'جبهة أعرض وذقن ضيق مدبب. وازن الفوق بوزن تحت.'},
  g:{en:'Bottom-heavy frames, aviators, rounder rectangles.',ar:'إطارات أثقل من تحت، أفياتور، مستطيلات أدور.'},x:{en:'Top-heavy or very wide browline frames.',ar:'إطارات ثقيلة فوق أو عريضة مرة عند الحاجب.'},
  h:{en:'Medium length, some volume at the sides; skip very tall styles.',ar:'طول متوسط مع شوية حجم على الجوانب؛ خلك من الستايلات العالية مرة.'},c:{en:'Mid-height caps; don’t push them too far back.',ar:'كابات ارتفاعها وسط؛ لا ترجعها لورا مرة.'}},
 diamond:{n:{en:'Diamond',ar:'ماسي'},m:{en:'Cheekbones widest, narrower forehead and chin. Soften the cheekbones.',ar:'عظام الخد أعرض شي، والجبهة والذقن أضيق. نعّم الخدود.'},
  g:{en:'Oval or rimless shapes, browline frames.',ar:'أشكال بيضاوية أو بدون إطار، إطارات الحاجب.'},x:{en:'Narrow frames that sit on the cheekbones.',ar:'إطارات ضيقة تجلس على الخد.'},
  h:{en:'Fuller fringe or textured top that adds width at the forehead.',ar:'غرة أكثف أو تكستشر فوق يضيف عرض للجبهة.'},c:{en:'Caps with a fuller crown.',ar:'كابات بتاج أعرض.'}}
};
const GUESS=['oval','round'];
function faceShape(){return S.looks.face||''}
function shapeAdvice(){const f=faceShape();if(f)return SHAPES[f];const a=SHAPES.oval,b=SHAPES.round;
 return{n:{en:'Between oval and round (first guess)',ar:'بين البيضاوي والمدور (تخمين أول)'},m:b.m,g:b.g,x:b.x,h:b.h,c:b.c}}
function shapeFrom(a){const[w,l,j]=a;
 if(w==='forehead')return'heart';if(w==='cheek'&&j==='point')return'diamond';if(j==='point')return w==='same'?'heart':'diamond';
 if(l==='longer')return j==='sharp'?'oblong':'oval';
 if(j==='sharp')return'square';return w==='cheek'?'oval':'round'}

const LENS={en:'Brown and amber, grey-green (G-15) and dark grey are easy every day. A powder-blue or gold tint is your statement lens, one at a time.',ar:'البني والعنبري، والرمادي المخضر (G-15) والرمادي الغامق سهلين لكل يوم. العدسة الزرقا الباودري أو الذهبية هي عدستك اللافتة، وحدة بالمرة.'};
const RX={en:'For prescription glasses, pick a thinner version of the same shapes: rectangle or square acetate in black, tortoise or clear, or a silver metal geometric frame that matches your jewellery.',ar:'للنظارات الطبية، اختر نسخة أنحف من نفس الأشكال: مستطيل أو مربع أسيتات أسود أو صدفي أو شفاف، أو إطار هندسي فضي معدني يمشي مع إكسسواراتك.'};
const JEW=[
 ['chain',{en:'Silver or white gold, about 50 to 55 cm so it sits on the collarbone over a white tee. Medium thickness (3 to 5 mm).',ar:'فضة أو ذهب أبيض، طوله حوالي ٥٠ إلى ٥٥ سم عشان يجلس على الترقوة فوق التيشيرت الأبيض. سماكة متوسطة (٣ إلى ٥ مم).'}],
 ['rings',{en:'One or two chunky silver rings: index or little finger. A signet or a plain thick band.',ar:'خاتم أو خاتمين فضة ضخمة: السبابة أو الخنصر. خاتم ختم أو حلقة سميكة سادة.'}],
 ['watch',{en:'Medium to large face (40 to 44 mm). Steel bracelet, or a black strap with a silver case.',ar:'وجه متوسط لكبير (٤٠ إلى ٤٤ مم). سوار ستيل، أو سير أسود مع كيس فضي.'}],
 ['earrings',{en:'Optional: a small silver hoop or stud, one ear.',ar:'اختياري: حلق فضة صغير أو ستد، في إذن وحدة.'}],
 ['howMuch',{en:'Three pieces you can see, at most, and your shades count as one. Shades day: chain or rings, not both.',ar:'ثلاث قطع تنشاف بالكثير، والنظارة تنحسب وحدة. يوم النظارة: سلسال أو خواتم، مو الاثنين.'}]
];
const GROOM={moustache:{en:'Your moustache is a signature: keep it defined and even, trimmed every week, with a clean line above the lip. Short, tidy stubble along the jaw adds definition.',ar:'شنبك بصمتك: خله واضح ومتساوي، قصّه كل أسبوع، مع خط نظيف فوق الشفة. لحية خفيفة مرتبة على الفك تعطي تحديد.'}};

/* What to buy: only colours and shapes from My Looks. */
const BUY={
 gap:[{en:'Wide trousers in cream, stone or grey, light fabric for Riyadh heat',ar:'بنطلون واسع كريمي أو حجري أو رمادي، قماش خفيف لحر الرياض'},{en:'One statement jacket in burgundy, olive or chocolate',ar:'جاكيت لافت واحد عنابي أو زيتي أو بني'},{en:'A sleek black loafer or slim boot, to contrast the chunky shoes',ar:'لوفر أسود أنيق أو بوت نحيف، عكس الجزم الضخمة'},{en:'Silver chain, 50 to 55 cm, medium thickness',ar:'سلسال فضة، ٥٠ إلى ٥٥ سم، سماكة متوسطة'},{en:'A chunky silver ring',ar:'خاتم فضة ضخم'},{en:'Heavyweight boxy white tees (you can’t have too many)',ar:'تيشيرتات بيضا ثقيلة مربعة (ما تكثر أبد)'},{en:'A cream tee for the white vs cream test',ar:'تيشيرت كريمي لاختبار الأبيض ولا الكريمي'}],
 try:[{en:'Chocolate suede overshirt',ar:'أوفرشيرت شامواه بني'},{en:'Olive bomber',ar:'بومبر زيتي'},{en:'Rust knit polo',ar:'بولو تريكو صدئي'},{en:'Navy wide pleated trousers',ar:'بنطلون كحلي واسع بكسرات'},{en:'Rectangle sunglasses in black or tortoise',ar:'نظارة شمسية مستطيلة سودا أو صدفية'},{en:'Structured cap in cream or navy',ar:'كاب مهيكل كريمي أو كحلي'}],
 skip:[{en:'Slim and skinny fits',ar:'القصات الضيقة والسكيني'},{en:'Pale pastel tops right at the face (mint, lilac, baby pink) until you’ve tested them',ar:'التوبات الباستيل الفاتحة عند الوجه (نعناعي، ليلكي، وردي فاتح) لين تجربها'},{en:'Greyish beige tees',ar:'تيشيرتات بيج رمادي'},{en:'Tiny round frames',ar:'إطارات مدورة صغيرة مرة'},{en:'Gold-tone hardware (you wear silver)',ar:'إكسسوارات ذهبية اللون (أنت تلبس فضة)'}]
};

['outfits','wish','frames'].forEach(k=>{if(!Array.isArray(S[k]))S[k]=[]});
if(!S.profile||typeof S.profile!=='object')S.profile={};
if(!S.looks||typeof S.looks!=='object')S.looks={};
['line','shape','colours','brands','sig','layer','where','works'].forEach(k=>{if(S.profile[k]==null)S.profile[k]=''});

/* Profile and My Looks answers are plain fields: data-o="profile.key" or data-o="looks.key" saves as you type. */
document.addEventListener('input',e=>{const o=e.target.dataset.o;if(!o)return;const[a,k]=o.split('.');S[a][k]=e.target.value;S[a].mod=now();saveSoon()});

/* Photos: shrink to about 480 px before saving. */
function shrink(file,cb){const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,480/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);cb(c.toDataURL('image/jpeg',.8))};im.src=r.result};r.readAsDataURL(file)}
document.addEventListener('change',e=>{const t=e.target;if(!t.dataset.img||!t.files||!t.files[0])return;const[col,id]=t.dataset.img.split('.'),it=find(col,id);if(!it)return;
 shrink(t.files[0],u=>{it.img=u;touch(it);save();const p=t.closest('.photo');if(p)p.innerHTML=`<img src="${u}" alt="">`;})});

/* ---------- views ---------- */
let lsub='col';try{lsub=localStorage.getItem(KEY+'.lsub')||'col'}catch(e){}
const LSUBS=[['col','lCol'],['face','lFace'],['glass','lGlass'],['buy','lBuy'],['fits','lFits']]; // Profile, Jewellery and Grooming removed (v6.0)
if(!LSUBS.some(x=>x[0]===lsub))lsub='col';
const sw_=(c,big)=>`<span class="swatch${big?' big':''}" style="--c:${c[1]}"><i></i><span>${esc(S.lang==='ar'?c[2].ar:c[0])}</span></span>`;
const guide=(t,body,tint)=>`<div class="card${tint?' tile t-'+tint:''}"><span class="lbl">${esc(t)}</span><div dir="auto">${body}</div></div>`;

function vLooks(){
 const chips=LSUBS.map(x=>`<button class="chip${lsub===x[0]?' on':''}" data-act="lsub" data-v="${x[0]}">${esc(T(x[1]))}</button>`).join('');
 return `<section class="hero"><div class="kick">${esc(T('looks'))}</div><h2>${esc(T((LSUBS.find(x=>x[0]===lsub)||LSUBS[0])[1]))}</h2></section>
 <div class="chips sticky">${chips}</div>${({prof:vProf,col:vCol,face:vFace,glass:vGlass,jew:vJew,groom:vGroom,buy:vBuy,fits:vFits})[lsub]()}`}

function vProf(){
 return `<div class="note">${esc(T('profNote'))}</div>`+PROFILE_DEF.map(([k,d],i)=>`<div class="card${i===0?' tile t-mint':''}"><div class="row"><span class="lbl sp" style="margin:0">${esc(L(PKEY[k]))}</span><button class="link" data-act="profEdit" data-v="${k}">${esc(T('editThis'))}</button></div><div class="${i===0?'big2':''}" dir="auto" style="margin-top:6px">${esc(S.profile[k]||L(d))}</div></div>`).join('')}

function vCol(){const w=S.looks.wc||'';
 return `<div class="card tile t-lilac"><span class="lbl">${esc(T('seasonT'))}</span><div class="big2">${esc(T('seasonIs'))}</div><div class="help" style="margin:6px 0 0">${esc(T('seasonWhy'))}</div></div>
 ${TRY.card()}
 ${SEASON.map(([k,list])=>guide(T(k),`<div class="sws">${list.map(c=>TRY.sw(c)).join('')}</div>`)).join('')}
 <div class="note">${esc(T('firstGuess'))}</div>
 ${guide(T('nearFace'),`<div class="sws">${COLS.face.map(c=>TRY.sw(c)).join('')}</div>`)}
 ${guide(T('accent'),`<div class="sws">${COLS.accent.map(c=>TRY.sw(c)).join('')}</div><div class="help">${esc(S.lang==='ar'?'يمشي معك لأنه يعطي تباين مع ملامحك الغامقة. خله للقمصان والكابات.':'It works because it contrasts with your dark features. Keep it to shirts and caps.')}</div>`)}
 ${guide(T('bottoms'),`<div class="sws">${COLS.bottoms.map(c=>TRY.sw(c)).join('')}</div>`)}
 ${guide(T('testFirst'),`<div class="sws">${COLS.test.map(c=>TRY.sw(c)).join('')}</div><div class="help">${esc(S.lang==='ar'?'ممكن تطفي لونك إذا كانت قريبة من وجهك. جربها قدام مراية في ضوء النهار.':'They may wash you out right at the face. Try them in a mirror in daylight.')}</div>`)}
 <button class="btn gold wide" data-act="colourCard">${esc(T('colourCard'))}</button>
 ${guide(T('whiteCream'),`<div class="help">${esc(T('whiteCreamHow'))}</div><div class="seg">${[['white',T('white')],['cream',T('cream')]].map(o=>`<button class="${w===o[0]?'on':''}" data-act="wcPick" data-v="${o[0]}">${esc(o[1])}</button>`).join('')}</div><div class="help">${esc(w?T('winnerIs')+': '+T(w):T('notYet'))}</div>`)}
 ${guide(T('metalTitle'),`<b>${esc(T('metalIs'))}</b><div class="help">${esc(S.lang==='ar'?'يمشون مع الجلد الأسود والإكسسوارات الفضية في ستايلك.':'They match the black leather and silver hardware in your style.')}</div>`)}
 ${guide(T('combos'),`<ul class="soon">${COMBOS.map(c=>`<li>${esc(L(c))}</li>`).join('')}</ul>`,'butter')}`}

let faceQ=null;
function vFace(){const f=faceShape(),a=shapeAdvice();
 const q=(n,key,opts)=>`<span class="lbl" style="margin-top:16px">${esc(T(key))}</span><div class="opts">${opts.map(o=>`<button class="chip sm${faceQ&&faceQ[n]===o[0]?' on':''}" data-act="faceA" data-v="${n}:${o[0]}">${esc(T(o[1]))}</button>`).join('')}</div>`;
 const quiz=faceQ?`<div class="card">${q(0,'q1',[['forehead','aForehead'],['cheek','aCheek'],['jaw','aJaw'],['same','aSame']])}${q(1,'q2',[['longer','aLonger'],['equal','aEqual']])}${q(2,'q3',[['soft','aSoft'],['sharp','aSharp'],['point','aPoint']])}
  <button class="btn wide" data-act="faceSave" ${faceQ.every(Boolean)?'':'disabled'}>${esc(T('save'))}</button></div>`:'';
 const mine=f?[f]:GUESS;
 return `<div class="card tile t-mint"><span class="lbl">${esc(T('yourShape'))}</span><div class="facehero">${faceArt(f||'oval',1)}<div class="sp"><div class="big2">${esc(L(a.n))}</div>${f?'':`<div class="help">${esc(T('notChecked'))}</div>`}</div></div></div>
 <div class="card"><span class="lbl">${esc(T('sixShapes'))}</span><div class="help">${esc(T('shapesHint'))}</div><div class="faces">${Object.keys(SHAPES).map(k=>`<div class="fc${mine.includes(k)?' on':''}">${faceArt(k)}<span>${esc(L(SHAPES[k].n))}</span></div>`).join('')}</div></div>
 ${faceQ?'':`<div class="card"><span class="lbl">${esc(T('faceCheck'))}</span><div class="help">${esc(T('faceHow'))}</div><button class="btn" data-act="faceStart">${esc(f?T('redo'):T('faceCheck'))}</button></div>`}${quiz}
 ${guide(T('means'),esc(L(a.m)))}${guide(T('suits')+' · '+T('lGlass'),esc(L(a.g)))}${guide(T('avoid'),esc(L(a.x)))}${guide(T('hair'),esc(L(a.h)))}${guide(T('caps'),esc(L(a.c)))}`}

function vGlass(){const a=shapeAdvice();
 const frames=S.frames.map(f=>`<div class="frame lazy"><label class="photo">${f.img?`<img src="${f.img}" alt="">`:`<span>＋ ${esc(T('addPhoto'))}</span>`}<input type="file" accept="image/*" data-img="frames.${f.id}" hidden></label><div class="sp">${inp('frames.'+f.id+'.name',f.name,T('frameName'))}${inp('frames.'+f.id+'.link',f.link,T('link'),'url')}</div><button class="x" data-act="frameDel" data-v="${f.id}" aria-label="${esc(T('del'))}">✕</button></div>`).join('');
 return `${guide(T('sun')+' · '+T('suits'),esc(L(a.g)),'mint')}${glassGrid()}${guide(T('avoid'),esc(L(a.x)))}${guide(T('lensCols'),esc(L(LENS)))}${guide(T('rx'),esc(L(RX)))}
 <span class="lbl" style="margin-top:18px">${esc(T('savedFrames'))}</span>${frames?`<div class="card">${frames}</div>`:empty(T('noFrames'))}<button class="btn alt wide" data-act="frameNew">+ ${esc(T('addFrame'))}</button>`}

function vJew(){return `${guide(T('metalTitle'),`<div class="big2">${esc(T('metalIs'))}</div>`,'lilac')}`+JEW.map(([k,d])=>guide(T(k),esc(L(d)),k==='howMuch'?'butter':'')).join('')}
function vGroom(){const a=shapeAdvice();return guide(T('moustache'),esc(L(GROOM.moustache)),'pink')+guide(T('hair'),esc(L(a.h)))+guide(T('caps'),esc(L(a.c)))}

function vBuy(){const has=t=>S.wish.some(w=>w.item===t);
 const list=(k,tint)=>`<div class="card${tint?' tile t-'+tint:''}"><span class="lbl">${esc(T(k==='gap'?'gap':k==='try'?'tryThis':'skip'))}</span>${BUY[k].map(x=>`<div class="brow"><span class="sp" dir="auto">${esc(L(x))}</span>${k==='skip'?'':has(L(x))?`<span class="help" style="margin:0">✓</span>`:`<button class="btn alt xs" data-act="wishAdd" data-v="${esc(L(x))}">＋</button>`}</div>`).join('')}</div>`;
 const wl=S.wish.map(w=>`<div class="todo lazy${w.got?' done':''}"><button class="ck" data-act="wishGot" data-v="${w.id}" aria-label="${esc(T('got'))}">${w.got?'✓':''}</button><div class="sp">${inp('wish.'+w.id+'.item',w.item,T('wishItem'))}${inp('wish.'+w.id+'.link',w.link||'',T('link'),'url')}${typeof wishExtra==='function'?wishExtra(w):''}</div><button class="x" data-act="wishDel" data-v="${w.id}" aria-label="${esc(T('del'))}">✕</button></div>`).join('');
 return `<div class="note">${esc(T('buyNote'))}</div>${list('gap','mint')}${list('try','lilac')}${list('skip','pink')}
 <span class="lbl" style="margin-top:18px">${esc(T('wishlist'))}</span>${wl?`<div class="card">${wl}</div>`:empty(T('noWish'))}<button class="btn alt wide" data-act="wishAdd" data-v="">+ ${esc(T('wishItem'))}</button>`}

function vFits(){
 const list=S.outfits.map(o=>`<div class="card lazy fit"><label class="photo">${o.img?`<img src="${o.img}" alt="">`:`<span>＋ ${esc(T('addPhoto'))}</span>`}<input type="file" accept="image/*" data-img="outfits.${o.id}" hidden></label>
  <div class="sp"><div class="kick">${esc(fmtDay(o.date))}</div>${ta('outfits.'+o.id+'.pieces',o.pieces,T('pieces'),3)}
  <div class="row" style="margin-top:8px"><button class="chip sm${o.felt?' on':''}" data-act="fitFelt" data-v="${o.id}">${esc(T('felt'))} ${o.felt?'✓':''}</button><span class="sp"></span><button class="x" data-act="fitDel" data-v="${o.id}" aria-label="${esc(T('del'))}">✕</button></div></div></div>`).join('');
 return `<div class="note">${esc(T('photoNote'))}</div><button class="btn wide" data-act="fitNew">+ ${esc(T('newOutfit'))}</button>${list||empty(T('noFits'))}`}

VIEWS.looks=vLooks;

Object.assign(A,{
 lsub(v){lsub=v;faceQ=null;try{localStorage.setItem(KEY+'.lsub',v)}catch(e){}render()},
 profEdit(v){const d=PROFILE_DEF.find(x=>x[0]===v);if(!d)return;if(!S.profile[v])S.profile[v]=L(d[1]);
  open_(sheet(L(PKEY[v]),`<textarea class="in" data-o="profile.${v}" rows="8" dir="auto">${esc(S.profile[v])}</textarea><button class="btn alt wide" data-act="profReset" data-v="${v}">${esc(T('resetText'))}</button>`))},
 profReset(v){S.profile[v]='';S.profile.mod=now();save();$('sheet').innerHTML='';render(1)},
 colourCard(){const all=[...COLS.face,...COLS.accent];open_(`<div class="sheet card-sheet" data-act="closeSheet"><div><div class="row"><h2 class="sp">${esc(T('nearFace'))}</h2><button class="iconbtn" data-act="closeSheet" aria-label="${esc(T('close'))}">✕</button></div><p class="help">${esc(T('colourCardNote'))}</p><div class="sws big">${all.map(c=>sw_(c,1)).join('')}</div><span class="lbl">${esc(T('bottoms'))}</span><div class="sws big">${COLS.bottoms.map(c=>sw_(c,1)).join('')}</div>${SEASON.filter(x=>x[0]!=='sWinter').map(([k,l])=>`<span class="lbl">${esc(T(k))}</span><div class="sws big">${l.map(c=>sw_(c,1)).join('')}</div>`).join('')}</div></div>`)},
 wcPick(v){S.looks.wc=S.looks.wc===v?'':v;S.looks.mod=now();save();render(1)},
 faceStart(){faceQ=[null,null,null];render(1)},
 faceA(v){const[n,a]=v.split(':');faceQ[+n]=a;render(1)},
 faceSave(){if(!faceQ||!faceQ.every(Boolean))return;S.looks.face=shapeFrom(faceQ);S.looks.faceAns=faceQ.join(',');S.looks.mod=now();faceQ=null;save();render(1);SAFE.toast(L(SHAPES[S.looks.face].n),'success')},
 frameNew(){add('frames',{name:'',link:'',img:''});render(1)},
 frameDel(v){sureDel('frames',v)},
 wishAdd(v){add('wish',{item:v||'',link:'',got:false});SAFE.toast(T('added'),'success');render(1)},
 wishGot(v){const w=find('wish',v);if(!w)return;w.got=!w.got;touch(w);save();render(1)},
 wishDel(v){forget(S.wish,v);save();render(1)},
 fitNew(){add('outfits',{date:ds(new Date()),pieces:'',img:'',felt:false});render(1)},
 fitFelt(v){const o=find('outfits',v);if(!o)return;o.felt=!o.felt;touch(o);save();render(1)},
 fitDel(v){sureDel('outfits',v)}
});
