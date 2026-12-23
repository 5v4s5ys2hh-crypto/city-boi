/* City Boi: "Try it on" in My Looks > Colours. Tap any colour and the piece changes to it, washing up from the hem.
   The drawings are our own simple shapes; shading sits on top so every colour keeps its folds. */
const TRY={piece:'over',c:['Olive','#6b6b2e',{ar:'زيتي'}],
 load(){try{const o=JSON.parse(localStorage.getItem(KEY+'.try')||'null');if(o&&/^#[0-9a-f]{6}$/i.test(o.c&&o.c[1]))Object.assign(TRY,o)}catch(e){}},
 keep(){try{localStorage.setItem(KEY+'.try',JSON.stringify({piece:TRY.piece,c:TRY.c}))}catch(e){}},
 L:[['over',{en:'Overshirt',ar:'أوفرشيرت'}],['thobe',{en:'Thobe',ar:'ثوب'}],['cap',{en:'Cap',ar:'كاب'}]],
 /* [filled shapes, dark lines and shadows, light touches] on a 200 x 220 board */
 ART:{
  over:[`<path d="M50 44C37 50 30 64 26 87L13 158c-1 6 1 9 6 10l19 3c5 1 8-1 9-6l12-60z"/><path d="M150 44c13 6 20 20 24 43l13 71c1 6-1 9-6 10l-19 3c-5 1-8-1-9-6l-12-60z"/><path d="M76 30L49 44l8 60-3 86c0 5 3 7 8 7.500 24 2.500 52 2.500 76 0 5-.5 8-2.500 8-7.500l-3-86 8-60-27-14c-12 11-36 11-48 0z"/><path d="M76 30c3-5 10-8 17-8l8 23-19 13z"/><path d="M124 30c-3-5-10-8-17-8l-8 23 19 13z"/>`,
   `<path d="M84 26c8 8 24 8 32 0l-15 20z" fill="#000" fill-opacity=".45" stroke="none"/><path d="M76 30c3-5 10-8 17-8l8 23-19 13zM124 30c-3-5-10-8-17-8l-8 23 19 13z"/><path d="M95 50v147M105 50v147"/><path d="M57 104c-1-22-3-40-8-60M143 104c1-22 3-40 8-60"/><path d="M63 80h25v26c0 3-2 4-4 4H67c-2 0-4-1-4-4zM63 89h25M112 80h25v26c0 3-2 4-4 4h-17c-2 0-4-1-4-4zM112 89h25"/><path d="M15 152l32 6M185 152l-32 6M55 187c30 4 60 4 90 0"/><path d="M66 128c3 18 2 36-2 52M134 124c-3 20-2 38 3 56" stroke-opacity=".28"/>`,
   `<circle cx="100" cy="66" r="2.200"/><circle cx="100" cy="92" r="2.200"/><circle cx="100" cy="118" r="2.200"/><circle cx="100" cy="144" r="2.200"/><circle cx="100" cy="170" r="2.200"/><circle cx="75.500" cy="94" r="1.700"/><circle cx="124.500" cy="94" r="1.700"/>`],
  thobe:[`<path d="M55 36c-10 5-15 16-18 34l-11 66c0 4 1 5 4 6l13 2c3 1 5-1 6-4l12-54z"/><path d="M145 36c10 5 15 16 18 34l11 66c0 4-1 5-4 6l-13 2c-3 1-5-1-6-4l-12-54z"/><path d="M80 25L54 36l7 48-13 120c0 4 2 6 5 6h94c3 0 5-2 5-6l-13-120 7-48-26-11c-11 9-29 9-40 0z"/><path d="M81 26c0-8 8-12 19-12s19 4 19 12c-9 8-29 8-38 0z"/>`,
   `<path d="M88 19c7 4 17 4 24 0 2 2 3 4 3 6-9 5-21 5-30 0 0-2 1-4 3-6z" fill="#000" fill-opacity=".35" stroke="none"/><path d="M81 26c0-8 8-12 19-12s19 4 19 12c-9 8-29 8-38 0z"/><path d="M95 33v72c0 3 2 4 5 4s5-1 5-4V33"/><path d="M61 84c-1-16-3-32-7-48M139 84c1-16 3-32 7-48"/><path d="M114 62h16v20c0 2-1 3-3 3h-10c-2 0-3-1-3-3z"/><path d="M27 134l20 4M173 134l-20 4M49 202h102"/><path d="M76 112c-2 30-6 60-10 88M124 112c2 30 6 60 10 88M100 116v86" stroke-opacity=".26"/>`,
   `<circle cx="100" cy="44" r="2"/><circle cx="100" cy="60" r="2"/><circle cx="100" cy="76" r="2"/><circle cx="100" cy="92" r="2"/>`],
  cap:[`<path d="M42 132c-3-48 20-78 58-78s61 30 58 78c-34-12-82-12-116 0z"/><path d="M42 132c34-13 82-13 116 0 17 7 28 19 25 27-1 3-4 3-8 1-44-18-106-18-150 0-4 2-7 2-8-1-3-8 8-20 25-27z"/><circle cx="100" cy="54" r="5"/>`,
   `<path d="M42 132c34-12 82-12 116 0"/><path d="M100 58c0 22 0 44 0 65M100 56c-18 12-28 36-30 69M100 56c18 12 28 36 30 69" stroke-opacity=".4"/><path d="M30 152c42-17 98-17 140 0" stroke-dasharray="3 3" stroke-opacity=".5"/><path d="M42 132c34-13 82-13 116 0 6 2.500 11 6 15 10-42-14-104-14-146 0 4-4 9-7.500 15-10z" fill="#000" fill-opacity=".22" stroke="none"/>`,
   `<circle cx="84" cy="80" r="1.800"/><circle cx="116" cy="80" r="1.800"/>`]},
 svg(){const g=TRY.piece==='thobe'?x=>`<g transform="translate(23 0) scale(.77 1.03)">${x}</g>`:x=>x,a=TRY.ART[TRY.piece].map(g),c=TRY.c[1];return`<svg id="trysvg" viewBox="0 0 200 220" aria-hidden="true"><defs><clipPath id="tryclip"><circle cx="100" cy="232" r="300"/></clipPath><linearGradient id="tryl" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>
  <g class="t0" fill="${c}">${a[0]}</g><g class="t1" fill="${c}" clip-path="url(#tryclip)">${a[0]}</g><g fill="url(#tryl)">${a[0]}</g><g fill="none" stroke="#000" stroke-opacity=".42" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round">${a[1]}</g><g fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.200" stroke-linejoin="round">${a[0]}</g><g fill="#fff" fill-opacity=".75" stroke="#000" stroke-opacity=".3" stroke-width=".6">${a[2]}</g></svg>`},
 name(){return S.lang==='ar'?TRY.c[2].ar:TRY.c[0]},
 card(){return`<div class="card tryc"><div class="trypic">${TRY.svg()}</div><div class="sp"><span class="lbl">${S.lang==='ar'?'جرّب اللون':'Try it on'}</span><div class="big2">${MO.text('tryn',TRY.name())}</div><div class="help" style="margin:2px 0 10px">${S.lang==='ar'?'اضغط أي لون تحت':'Tap any colour below'}</div>${seg('tryPiece',TRY.piece,TRY.L.map(x=>[x[0],L(x[1])]))}</div></div>`},
 sw(c){return`<button class="swatch${c[1]===TRY.c[1]&&c[0]===TRY.c[0]?' on':''}" data-act="tryCol" data-v="${esc(JSON.stringify([c[0],c[1],{ar:c[2].ar}]))}" style="--c:${c[1]}"><i></i><span>${esc(S.lang==='ar'?c[2].ar:c[0])}</span></button>`},
 n:0,
 wash(to){const s=$('trysvg');if(!s)return;const a=s.querySelector('.t0'),b=s.querySelector('.t1'),k=s.querySelector('#tryclip circle'),my=++TRY.n;a.setAttribute('fill',b.getAttribute('fill'));b.setAttribute('fill',to);
  if(MO.off()){a.setAttribute('fill',to);return}const t0=performance.now(),f=t=>{if(my!==TRY.n)return;const p=Math.min(1,Math.max(0,(t-t0)/620)),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;k.setAttribute('r',12+e*240);if(p<1&&s.isConnected)requestAnimationFrame(f);else{a.setAttribute('fill',to);k.setAttribute('r',300)}};k.setAttribute('r',0);requestAnimationFrame(f);
  setTimeout(()=>{if(my===TRY.n){a.setAttribute('fill',to);k.setAttribute('r',300)}},900)}
};
TRY.load();
Object.assign(A,{
 tryCol(v){let c;try{c=JSON.parse(v)}catch(e){return}TRY.c=c;TRY.keep();document.querySelectorAll('.swatch.on').forEach(x=>x.classList.remove('on'));const b=[...document.querySelectorAll('.swatch[data-act=tryCol]')].filter(x=>x.dataset.v===v);b.forEach(x=>x.classList.add('on'));if(b[0])MO.pop((MO.btn||b[0]).querySelector('i')||b[0]);
  TRY.wash(c[1]);const n=document.querySelector('.tryc .big2');if(n)n.innerHTML=MO.text('tryn',TRY.name())},
 tryPiece(v){if(!TRY.ART[v])return;TRY.piece=v;TRY.keep();render(1);MO.pop($('trysvg'))}
});
