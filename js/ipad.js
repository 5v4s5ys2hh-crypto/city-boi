/* iPad: a side menu and two real columns. CSS columns are not used on purpose: Safari cuts or hides glass cards inside
   them. Each block keeps its place while you tap, so nothing jumps. On a phone nothing here changes the page. */
const PAD={min:760,mem:{},
 lay(root,key,keep,c){if(!root||innerWidth<PAD.min||root.querySelector(':scope>.pad2'))return;
  const is=(e,s)=>e&&s&&e.matches(s),K=[...root.children],runs=[];let run=null;
  const next=i=>{for(let j=i;j<K.length;j++)if(K[j].offsetHeight||is(K[j],c.head))return j;return -1};
  for(let i=0;i<K.length;i++){const e=K[i];
   if(run&&run.length&&(!e.offsetHeight||is(e,c.glue)||(is(run[run.length-1][0],c.fold)&&is(e,c.block)&&!is(e,c.fold)))){run[run.length-1].push(e);continue}
   if(is(e,c.head)){ // a heading with one card under it moves as one piece; a heading with several stays above them
    let j=next(i+1);const g=[e];while(j>0&&is(K[j],c.sub)){g.push(K[j]);j=next(j+1)}
    const one=q=>q>0&&is(K[q],c.block)&&!is(K[q],c.fold);let k=-1,z=j,t=0;if(one(j)){t=1;k=next(j+1);while(t<(c.sec||1)&&one(k)){z=k;t++;k=next(k+1)}}if(t&&!one(k)&&!(k>0&&is(K[k],c.block))){j=z;for(let m=i+1;m<=j;m++)if(!g.includes(K[m]))g.push(K[m]);if(!run)runs.push(run=[]);run.push(g);i=j;continue}
    run=null;continue}
   if(!is(e,c.block)){run=null;continue}
   if(!run)runs.push(run=[]);run.push([e])}
  runs.forEach((B,n)=>{if(B.length<2)return;const w=document.createElement('div'),C=[0,1].map(()=>{const d=document.createElement('div');d.className='padc';return d});w.className='pad2';w.append(...C);root.insertBefore(w,B[0][0]);
   const id=key+'/'+n,old=PAD.mem[id];let S;
   if(keep&&old&&old.length===B.length)S=old;
   else if(keep&&old===null)S=null;
   else{B.forEach(b=>C[0].append(...b));const H=B.map(b=>b.reduce((a,e)=>a+e.offsetHeight+14,0)),h=[0,0];let p=1;
    if(H.length===2&&H[0]>H[1]*4)S=null; // one long card and one small line: better under each other, over the full width
    // left, right, left, right, unless one side is clearly longer. The last one always goes to the shorter side.
    else S=H.map((x,i)=>{const d=h[0]-h[1],k=i&&(Math.abs(d)>40||i===H.length-1)?(d<=0?0:1):1-p;p=k;h[k]+=x;return k});
    PAD.mem[id]=S}
   if(!S){w.replaceWith(...B.flat());return}
   B.forEach((b,i)=>C[S[i]].append(...b))})}};
addEventListener('scroll',()=>document.documentElement.classList.toggle('scr',scrollY>8),{passive:true});

const PADC={block:'.card,.topic,details,article',head:'h3,.orgh,span.lbl',sub:'.help,p.muted',glue:'.btn',fold:'.xfold'};
function padGo(keep){const a=$('app');PAD.lay(a,tab,keep,PADC)}
function sideNav(){let s=$('side');if(!s){s=document.createElement('aside');s.id='side';document.body.appendChild(s)}
 s.innerHTML=`<div class="sb"><img src="icons/icon-180.png" alt="">${esc(T('app'))}</div>${TABS.map(t=>`<button class="${tab===t[0]?'on':''}" data-act="tab" data-v="${t[0]}" ${tab===t[0]?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${t[1]}</svg>${esc(T(t[0]))}</button>`).join('')}<button class="sset" data-act="settings"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/></svg>${esc(T('settings'))}</button>`}
{const r0=render;render=function(k){r0(k);sideNav();const y=scrollY;padGo(k);if(k)scrollTo(0,y)};
 let w0=innerWidth>=PAD.min;addEventListener('resize',()=>{const w=innerWidth>=PAD.min;if(w!==w0){w0=w;const e=document.activeElement;if(!(e&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)))render(1)}})}
