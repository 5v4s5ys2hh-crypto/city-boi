/* City Boi: drawings (face shapes, glasses, poses, camera icons) and motion.
   All drawings are hand-made SVG in the app's palette, so they belong to the app. */

Object.assign(WORDS.en,{sixShapes:'The 6 face shapes',shapesHint:'Yours is highlighted.',frameShapes:'Frame shapes for you',avoidShape:'Skip',tiltHint:'Tap the card, then tilt your phone'});
Object.assign(WORDS.ar,{sixShapes:'أشكال الوجه الستة',shapesHint:'شكلك هو المظلل.',frameShapes:'أشكال الإطارات اللي تناسبك',avoidShape:'تجنب',tiltHint:'اضغط الكرت وحرّك جوالك'});

const svgw=(vb,body,cls)=>`<svg class="art ${cls||''}" viewBox="${vb}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;

/* ---------- face shapes ---------- */
const FACE_PATH={
 oval:'M30 6C43 6 50 20 50 37C50 56 41 70 30 70C19 70 10 56 10 37C10 20 17 6 30 6Z',
 round:'M30 9C45 9 53 22 53 38C53 55 44 67 30 67C16 67 7 55 7 38C7 22 15 9 30 9Z',
 square:'M15 8H45Q51 8 51 15V52Q51 64 40 67H20Q9 64 9 52V15Q9 8 15 8Z',
 oblong:'M22 4H38Q47 4 47 12V56Q47 72 30 72Q13 72 13 56V12Q13 4 22 4Z',
 heart:'M30 7C47 7 53 15 53 25C53 42 42 58 33 67Q30 70 27 67C18 58 7 42 7 25C7 15 13 7 30 7Z',
 diamond:'M30 4Q41 5 45 20Q55 33 46 47Q40 64 30 71Q20 64 14 47Q5 33 15 20Q19 5 30 4Z'
};
/* features: shades and his signature moustache */
const FACE_FEAT='<path d="M17 33h11v3q0 5-5.5 5T17 36zM32 33h11v3q0 5-5.5 5T32 36zM28 34.5h4" fill="currentColor" stroke-width="1.6"/><path d="M23 52q3.5-3 7-1 3.5-2 7 1" stroke-width="2.2"/>';
function faceArt(k,big){return svgw('0 0 60 76',`<path d="${FACE_PATH[k]}" fill="var(--fill,transparent)" pathLength="1" class="ln"/>${FACE_FEAT}`,'face'+(big?' big draw':''))}

/* ---------- glasses ---------- */
const GL={
 rect:'<rect x="6" y="11" width="38" height="20" rx="4" pathLength="1" class="ln"/><rect x="56" y="11" width="38" height="20" rx="4" pathLength="1" class="ln"/><path d="M44 17q6-4 12 0"/>',
 square:'<rect x="8" y="7" width="34" height="28" rx="5" pathLength="1" class="ln"/><rect x="58" y="7" width="34" height="28" rx="5" pathLength="1" class="ln"/><path d="M42 15q8-5 16 0"/>',
 geo:'<path d="M14 8H36L44 20L36 33H14L6 20Z" pathLength="1" class="ln"/><path d="M64 8H86L94 20L86 33H64L56 20Z" pathLength="1" class="ln"/><path d="M44 18q6-4 12 0"/>',
 wrap:'<path d="M4 14Q26 6 46 12Q50 14 54 12Q74 6 96 14L92 24Q76 36 56 26Q50 22 44 26Q24 36 8 24Z" pathLength="1" class="ln"/>',
 shield:'<path d="M5 10Q50 2 95 10L92 22Q86 34 66 32Q55 31 50 24Q45 31 34 32Q14 34 8 22Z" pathLength="1" class="ln"/><path d="M14 13Q50 7 86 13" stroke-width="1.4" opacity=".5"/>',
 aviator:'<path d="M8 10H42Q46 10 44 20Q40 34 26 34Q10 34 7 20Q5 10 8 10Z" pathLength="1" class="ln"/><path d="M58 10H92Q95 10 93 20Q90 34 74 34Q60 34 56 20Q54 10 58 10Z" pathLength="1" class="ln"/><path d="M42 10H58M44 16q6-3 12 0"/>',
 softrect:'<rect x="6" y="9" width="38" height="24" rx="11" pathLength="1" class="ln"/><rect x="56" y="9" width="38" height="24" rx="11" pathLength="1" class="ln"/><path d="M44 17q6-4 12 0"/>',
 deep:'<rect x="6" y="5" width="38" height="31" rx="6" pathLength="1" class="ln"/><rect x="56" y="5" width="38" height="31" rx="6" pathLength="1" class="ln"/><path d="M44 14q6-4 12 0"/>',
 brow:'<path d="M6 10H44M56 10H94" stroke-width="5"/><path d="M8 12Q8 32 25 32Q42 32 42 12M58 12Q58 32 75 32Q92 32 92 12" pathLength="1" class="ln"/><path d="M44 13q6-4 12 0"/>',
 oval:'<ellipse cx="25" cy="20" rx="19" ry="13" pathLength="1" class="ln"/><ellipse cx="75" cy="20" rx="19" ry="13" pathLength="1" class="ln"/><path d="M44 18q6-4 12 0"/>',
 tiny:'<circle cx="34" cy="20" r="9" pathLength="1" class="ln"/><circle cx="66" cy="20" r="9" pathLength="1" class="ln"/><path d="M43 18q7-4 14 0"/>',
 narrow:'<rect x="12" y="15" width="30" height="11" rx="3" pathLength="1" class="ln"/><rect x="58" y="15" width="30" height="11" rx="3" pathLength="1" class="ln"/><path d="M42 19q8-4 16 0"/>',
 boxy:'<rect x="5" y="5" width="39" height="31" rx="1" pathLength="1" class="ln"/><rect x="56" y="5" width="39" height="31" rx="1" pathLength="1" class="ln"/><path d="M44 12H56"/>',
 topheavy:'<path d="M3 8H45M55 8H97" stroke-width="7"/><path d="M8 11Q10 28 25 28Q40 28 42 11M58 11Q60 28 75 28Q90 28 92 11" pathLength="1" class="ln"/>'
};
const GLN={rect:{en:'Rectangle',ar:'مستطيل'},square:{en:'Square',ar:'مربع'},geo:{en:'Geometric',ar:'هندسي'},wrap:{en:'Wraparound',ar:'ملتف'},shield:{en:'Shield',ar:'درع'},aviator:{en:'Aviator',ar:'أفياتور'},softrect:{en:'Rounded rectangle',ar:'مستطيل مدور'},deep:{en:'Deep and wide',ar:'عميق وعريض'},brow:{en:'Browline',ar:'إطار الحاجب'},oval:{en:'Oval',ar:'بيضاوي'},tiny:{en:'Tiny round',ar:'مدور صغير'},narrow:{en:'Small and narrow',ar:'صغير وضيق'},boxy:{en:'Sharp boxy',ar:'مربع حاد'},topheavy:{en:'Heavy on top',ar:'ثقيل فوق'}};
const GLFOR={oval:[['rect','square','geo','wrap','shield'],['narrow']],round:[['rect','square','geo','wrap','shield'],['tiny']],square:[['softrect','aviator','oval','shield'],['boxy']],
 oblong:[['deep','square','wrap'],['narrow']],heart:[['aviator','softrect','oval'],['topheavy']],diamond:[['oval','brow','softrect'],['narrow']]};
function glassArt(k){return svgw('0 0 100 40',GL[k],'gl draw')}
function glassGrid(){const f=faceShape()||'round',[ok,no]=GLFOR[f];
 const cell=(k,bad)=>`<div class="glc${bad?' bad':''}">${glassArt(k)}<span>${esc(L(GLN[k]))}</span></div>`;
 return `<div class="card"><span class="lbl">${esc(T('frameShapes'))}</span><div class="glg">${ok.map(k=>cell(k)).join('')}</div><span class="lbl" style="margin-top:14px">${esc(T('avoidShape'))}</span><div class="glg">${no.map(k=>cell(k,1)).join('')}</div></div>`}

/* ---------- pose figures (60 x 90): head, neck, hip, arms [elbow, hand], legs [knee, foot], extras ---------- */
const PF={
 peace:{h:[30,12],n:[30,21],p:[30,49],a:[[21,34,20,47],[39,23,43,9]],l:[[27,66,25,84],[33,66,35,84]],x:'peace'},
 phone:{h:[30,12],n:[30,21],p:[30,49],a:[[21,34,22,47],[40,26,33,15]],l:[[27,66,25,84],[34,66,37,84]],x:'phone'},
 pocket:{h:[30,12],n:[30,21],p:[30,49],a:[[19,34,25,47],[39,34,41,47]],l:[[22,66,15,84],[38,66,45,84]]},
 chin:{h:[31,11],n:[30,21],p:[30,49],a:[[21,34,22,47],[39,34,38,47]],l:[[27,66,25,84],[33,66,35,84]],x:'chin'},
 pout:{h:[30,12],n:[30,21],p:[30,49],a:[[19,32,25,44],[39,34,40,47]],l:[[27,66,25,84],[33,66,35,84]],x:'pout'},
 walk:{h:[30,12],n:[30,21],p:[30,49],a:[[22,33,25,45],[39,32,37,44]],l:[[26,66,25,84],[35,63,38,76]],x:'walk'},
 shoulder:{h:[33,12],n:[30,21],p:[29,49],a:[[22,34,23,46],[37,33,36,45]],l:[[27,66,26,84],[32,66,34,84]],x:'look'},
 stairs:{h:[30,28],n:[30,37],p:[30,62],a:[[19,49,26,58],[41,49,34,58]],l:[[14,58,17,80],[46,58,43,80]],x:'stairs'},
 wall:{h:[38,12],n:[37,21],p:[35,49],a:[[29,32,40,36],[31,35,41,33]],l:[[34,66,33,84],[27,63,42,70]],x:'wall'},
 lying:{h:[30,14],n:[30,23],p:[30,51],a:[[17,17,26,8],[43,17,34,8]],l:[[25,68,21,85],[35,68,41,85]],x:'grass'},
 bw:{close:1,x:'bw'},
 past:{h:[30,12],n:[30,21],p:[30,49],a:[[24,33,22,45],[36,33,40,44]],l:[[24,65,17,81],[35,65,40,84]],x:'past'},
 collar:{h:[30,12],n:[30,21],p:[30,49],a:[[20,34,22,47],[42,25,36,12]],l:[[27,66,25,84],[33,66,35,84]]},
 laugh:{h:[32,11],n:[30,21],p:[30,49],a:[[21,33,29,40],[39,34,40,47]],l:[[27,66,25,84],[33,66,35,84]],x:'laugh'}
};
const POSEKEY={'Peace sign':'peace','Phone covering the face in a mirror':'phone','Hand in pocket, wide stance':'pocket','Chin up with shades':'chin','The pout':'pout','Walking toward the camera':'walk','Looking back over the shoulder':'shoulder','Sitting low on stairs or a ledge, legs wide':'stairs','Leaning on a wall, one foot up':'wall','Lying on grass or a bed, shot from above':'lying','Black-and-white close-up':'bw','Walking past the camera, looking away':'past','Hand on collar, or adjusting shades or cap':'collar','Candid laugh':'laugh'};
function poseArt(k){const f=PF[k];if(!f)return'';
 const shades=(x,y)=>`<path d="M${x-6} ${y-1}h5v1.5q0 2.5-2.5 2.5T${x-6} ${y+.5}zM${x+1} ${y-1}h5v1.5q0 2.5-2.5 2.5T${x+1} ${y+.5}z" fill="var(--tink)" stroke-width="1"/>`;
 if(f.close)return svgw('0 0 60 90',`<rect x="4" y="6" width="52" height="78" rx="8" fill="#2b2b28" stroke="none"/><circle cx="30" cy="38" r="15" fill="#d9d6cc" stroke="#f2efe6"/><path d="M19 36h9v2.5q0 4-4.5 4T19 38.5zM32 36h9v2.5q0 4-4.5 4T32 38.5z" fill="#151512" stroke="none"/><path d="M25 48q2.5-2 5-.5 2.5-1.5 5 .5" stroke="#151512" stroke-width="1.6"/><path d="M8 84Q10 60 30 58Q50 60 52 84" stroke="#f2efe6"/>`,'pose-a');
 const P=(a)=>a.join(' ');let s='';
 if(f.x==='stairs')s+='<path d="M2 66H22V74H40V82H58" stroke-width="1.6" opacity=".45"/>';
 if(f.x==='wall')s+='<path d="M47 2V88" stroke-width="3" opacity=".35"/>';
 if(f.x==='grass')s+='<path d="M4 88l2-5 2 5M12 88l2-6 2 6M44 88l2-6 2 6M52 88l2-5 2 5M6 30l2-5 2 5M50 30l2-5 2 5" stroke-width="1.4" opacity=".5"/>';
 if(f.x==='phone')s+='<rect x="8" y="2" width="44" height="86" rx="6" stroke-width="1.4" opacity=".35"/>';
 s+=`<path d="M${P(f.n)}L${P(f.p)}" stroke-width="5"/>`;
 f.a.forEach(a=>s+=`<path d="M${P(f.n)}L${a[0]} ${a[1]}L${a[2]} ${a[3]}"/>`);
 f.l.forEach(l=>s+=`<path d="M${P(f.p)}L${l[0]} ${l[1]}L${l[2]} ${l[3]}"/>`);
 s+=`<circle cx="${f.h[0]}" cy="${f.h[1]}" r="7.5" fill="var(--butter)"/>`;
 if(f.x!=='phone')s+=shades(f.h[0],f.h[1]);
 const hand=f.a[1];
 if(f.x==='peace')s+=`<path d="M${hand[2]} ${hand[3]}l-3-6M${hand[2]} ${hand[3]}l2-6" stroke-width="2"/>`;
 if(f.x==='phone')s+=`<rect x="${f.h[0]-5}" y="${f.h[1]-8}" width="10" height="15" rx="2" fill="var(--tink)" stroke-width="1.2"/>`;
 if(f.x==='chin')s+=`<path d="M44 6l4-3M46 12l5-1" stroke-width="1.6" opacity=".6"/>`;
 if(f.x==='pout')s+=`<circle cx="${f.h[0]}" cy="${f.h[1]+4.5}" r="1.6" fill="var(--pink)" stroke-width="1"/>`;
 if(f.x==='walk'||f.x==='past')s+='<path d="M6 40h8M4 48h10M6 56h8" stroke-width="1.6" opacity=".5"/>';
 if(f.x==='look')s+=`<path d="M42 6q6 4 2 10" stroke-width="1.6" opacity=".6"/><path d="M44 16l-1-3.5 3.5 .5" stroke-width="1.6" opacity=".6"/>`;
 if(f.x==='laugh')s+='<path d="M44 6l3-2M45 11h4M43 16l3 2" stroke-width="1.6" opacity=".6"/>';
 return svgw('0 0 60 90',s,'pose-a')}

/* ---------- camera icons ---------- */
const CAMI=[
 '<path d="M6 32H58"/><path d="M16 32a16 16 0 0 1 32 0" fill="var(--pink)"/><path d="M32 6v5M12 14l4 4M52 14l-4 4M4 24h5M55 24h5" stroke-width="2"/><path d="M14 40h36M22 47h20" stroke-width="2" opacity=".5"/>',
 '<circle cx="32" cy="26" r="11" fill="var(--butter)"/><path d="M32 6v5M32 41v5M12 26h5M47 26h5M18 12l3.5 3.5M46 12l-3.5 3.5M18 40l3.5-3.5M46 40l-3.5-3.5" stroke-width="2"/>',
 '<rect x="8" y="10" width="48" height="32" rx="3" fill="var(--mint)"/><path d="M8 18h48M8 34h48" stroke-width="1.6"/><path d="M13 13v2M21 13v2M29 13v2M37 13v2M45 13v2M53 13v2M13 37v2M21 37v2M29 37v2M37 37v2M45 37v2M53 37v2" stroke-width="1.6"/><path d="M28 22v9l7-4.5z" fill="currentColor" stroke-width="1"/>',
 '<path d="M24 8a16 16 0 1 0 18 22A13 13 0 0 1 24 8Z" fill="var(--lilac)"/><path d="M48 6l-6 11h6l-6 11" stroke-width="2.4"/>',
 '<rect x="16" y="4" width="32" height="44" rx="3" stroke-width="1.6" opacity=".45"/><circle cx="32" cy="13" r="4" fill="var(--butter)"/><path d="M32 17v14M32 21l-7 7M32 21l7 7M32 31l-5 13M32 31l5 13"/>',
 '<rect x="8" y="8" width="20" height="16" rx="2" fill="var(--pink)"/><circle cx="44" cy="16" r="8" fill="var(--butter)"/><rect x="10" y="30" width="16" height="16" rx="8" fill="var(--mint)"/><path d="M36 32h16v12H36z" fill="var(--lilac)"/>',
 '<rect x="6" y="10" width="40" height="32" rx="5" fill="var(--pink)"/><path d="M46 20l12-7v26l-12-7" /><path d="M21 19v14l11-7z" fill="currentColor" stroke-width="1"/>',
 '<circle cx="32" cy="28" r="17" fill="var(--mint)"/><path d="M27 6h10M32 6v5M32 28V19M32 28l6 4" stroke-width="2.4"/>'
];
const camArt=i=>svgw('0 0 64 52',CAMI[i]||'','cam-i');

/* ---------- motion ---------- */
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
window.slideDir=0;
const order=(list,from,to)=>{const a=list.indexOf(from),b=list.indexOf(to);return a<0||b<0||a===b?0:(b>a?1:-1)};
(function(){
 const wrap=(name,get)=>{const f=A[name];if(!f)return;A[name]=function(v){window.slideDir=get(v);return f.apply(this,arguments)}};
 wrap('tab',v=>order(TABS.map(t=>t[0]),tab,v));
 wrap('sub',v=>order(SUBS,csub,v));
 wrap('lsub',v=>order(LSUBS.map(x=>x[0]),lsub,v));
 wrap('bsub',v=>order(BSUBS.map(x=>x[0]),bsub,v));
 const done=A.chDone;A.chDone=function(){const was=!!(S.cb.done&&S.cb.done[ds(new Date())]);const b=document.querySelector('[data-act=chDone]');const r=b&&b.getBoundingClientRect();done.apply(this,arguments);if(!was&&r)confetti(r.left+r.width/2,r.top+r.height/2)};
})();

function confetti(x,y){if(calm())return;const cols=['#e7db7d','#e1bbca','#c4dc9e','#c8c6ea','#151512'],box=document.createElement('div');box.className='confetti';document.body.appendChild(box);
 for(let i=0;i<34;i++){const s=document.createElement('i'),a=Math.random()*Math.PI*2,d=70+Math.random()*120,w=6+Math.random()*6;
  s.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${w*(Math.random()<.5?1:.45)}px;background:${cols[i%cols.length]};border-radius:${Math.random()<.4?'50%':'2px'}`;box.appendChild(s);
  s.animate([{transform:'translate(-50%,-50%) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d-60}px) rotate(${Math.random()*720-360}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d+80}px) rotate(${Math.random()*720}deg)`,opacity:0}],{duration:1100+Math.random()*500,easing:'cubic-bezier(.2,.7,.3,1)',fill:'forwards'})}
 if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}
 setTimeout(()=>box.remove(),1800)}

/* Tilt: follows your finger on the card, and your phone's movement once you tap it (iPhone asks once). */
let gyro=false;
function tiltSet(el,rx,ry){el.style.transform=`perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg)`;el.style.setProperty('--gx',(50+ry*3)+'%');el.style.setProperty('--gy',(50-rx*3)+'%')}
document.addEventListener('pointermove',e=>{if(calm()||gyro)return;const el=e.target.closest&&e.target.closest('.tilt');if(!el)return;const r=el.getBoundingClientRect();tiltSet(el,((e.clientY-r.top)/r.height-.5)*-10,((e.clientX-r.left)/r.width-.5)*12)});
document.addEventListener('pointerleave',e=>{const el=e.target.closest&&e.target.closest('.tilt');if(el&&!gyro)el.style.transform=''},true);
document.addEventListener('pointerup',()=>{if(!gyro)document.querySelectorAll('.tilt').forEach(el=>el.style.transform='')});
function onOri(e){const el=document.querySelector('.tilt');if(!el||e.beta==null)return;const rx=Math.max(-10,Math.min(10,(e.beta-45)/3)),ry=Math.max(-10,Math.min(10,e.gamma/3));tiltSet(el,-rx,ry)}
A.tiltOn=function(){if(calm()||gyro)return;const D=window.DeviceOrientationEvent;if(!D)return;
 const go=()=>{gyro=true;addEventListener('deviceorientation',onOri)};
 if(typeof D.requestPermission==='function')D.requestPermission().then(r=>{if(r==='granted')go()}).catch(()=>{});else go()};
