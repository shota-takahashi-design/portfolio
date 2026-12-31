{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,seg=(p,a,b)=>clamp((p-a)/(b-a)),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const T={"mobileMax":900,"master":{"_note":"D1-4 Crafted Integration。11×11の格子。形は reference/master-symbol.svg、意味と使い方は visual-identity.md","grid":11,"shape":3,"gap":1,"radius":3,"rightTop":5,"limeDiameter":3},"intro":{"_note":"B「めぐる」。初回だけ自動で再生。lime は光が灯る区間（0〜1）","durationMs":2800,"lime":[0.76,1],"catchUpRate":3},"light":{"m":[1,1,1,0],"d":0.2},"mobileSpread":0.7,"morph":{"_note":"図形が切り替わるスクロール量（画面の高さに対する割合）。mobile は下限。前の文章が隠れ始めてから、次の文章がそろうまでの間に切り替える","desktop":0.2,"mobile":0.07},"switchLine":{"_note":"分類が切り替わる基準線（画面の上からの割合）","desktop":0.5,"mobile":0.8},"budget":{"desktop":3000000,"mobile":1500000},"maxDPR":2},MOTION=document.documentElement.classList.contains('motion');
let vw=innerWidth,vh=innerHeight;const mobile=()=>vw<=T.mobileMax;
const progress=e=>{const r=e.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-vh))};
const frames=[];let queued=false;
const tick=()=>{queued=false;frames.forEach(f=>f())},ask=()=>{if(!queued){queued=true;requestAnimationFrame(tick)}};
addEventListener('scroll',ask,{passive:true});
const measure=()=>{vw=document.documentElement.clientWidth;vh=innerHeight;ask()};addEventListener('resize',measure);measure();
if(window.ResizeObserver)new ResizeObserver(measure).observe(document.documentElement);
document.fonts?.ready.then(()=>dispatchEvent(new Event('resize')));
const hd=$('.hd'),toned=$$('[data-tone]:not(.hd)'),secs=['philosophy','works','about','career'].map(i=>document.getElementById(i));
frames.push(()=>{const y=hd.offsetHeight+1;let tone='light';for(const e of toned){const r=e.getBoundingClientRect();if(r.top<=y&&r.bottom>y)tone=e.dataset.tone}
 if(hd.dataset.tone!==tone)hd.dataset.tone=tone;let cur='';for(const s of secs)if(s.getBoundingClientRect().top<=Math.min(vh*.45,120))cur=s.id;if(foot.getBoundingClientRect().top<=vh*.5)cur='';
 $$('[data-nav]').forEach(a=>a.dataset.nav===cur?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))});
document.addEventListener('click',e=>{const m=$('.menu');if(m.open&&(!m.contains(e.target)||e.target.closest('nav a')))m.open=false});
addEventListener('keydown',e=>{const m=$('.menu');if(e.key==='Escape'&&m.open){m.open=false;$('summary',m).focus()}});
let cv=$('.shape');const slots=Object.fromEntries($$('[data-slot]').map(e=>[e.dataset.slot,e]));
const INK=[20,20,20],CAN=[244,244,239],LIME=[199,245,66];
const RAD={s:[0,0,0,0],c:[.5,.5,.5,.5],L:[.5,.5,.5,.5],tl:[1,0,0,0],tr:[0,1,0,0],br:[0,0,1,0],bl:[0,0,0,1]};
const memo={};
function state(str){if(str==='master')return memo.master??={cells:master(1),asp:1};if(memo[str])return memo[str];const rows=str.split('/').map(r=>r.trim().split(/\s+/)),w=rows[0].length,h=rows.length,f=[];rows.forEach((r,y)=>r.forEach((t,x)=>{if(t!=='.')f.push({t,x:x/w,y:y/w,u:1/w,r:RAD[t],l:t==='L'?1:0,k:(t==='br'||t==='bl')&&[rows[y-1]?.[x],rows[y+1]?.[x]].every(n=>(n??'.')==='.')?1:0})}));
 const main=f.find(c=>c.l)||f.find(c=>c.t==='c'&&w===3)||f[0],rest=f.filter(c=>c!==main),out=[main];for(let i=1;i<16;i++)out.push(rest.length?rest[(i-1)%rest.length]:main);return memo[str]={cells:out,asp:h/w}}
const master=(()=>{const{grid:N,shape:b,gap:g,rightTop:rt,limeDiameter:d}=T.master,m=(N-2*g-b)/2,sx=m+g,rx=sx+b+g,my=b+g,mh=(N-my-g)/2,by=N-mh,R=Math.min(m,(N-rt)/2),soft=t=>t*t*(3-2*t);
 const c=(x,y,W,H,r=[0,0,0,0],l=0)=>{const u=Math.max(W,4e-4),h=Math.max(H,4e-4);return{x:x/N,y:y/N,u:u/N,h:h/N,r:r.map(v=>Math.min(Math.max(v,0),u,h)/u),l,k:0}};
 const x0=m/2,x1=N-m/2,y0=my+b/2,y1=N-d/2,q=(y1-y0)/2,a=x1-q,A=a-x0,B=Math.PI*q,path=z=>{const l=z*(2*A+B);if(l<A)return[x0+l,y0];if(l<A+B){const o=(l-A)/q-Math.PI/2;return[a+q*Math.cos(o),y0+q+q*Math.sin(o)]}return[a-(l-A-B),y1]};
 return p=>{const w=(s,e)=>ease(seg(p,s,e)),v=(at,len=.3)=>w(.17+.62*at,.17+.62*at+len),[x,y]=path(soft(seg(p,.17,.79))),e=Math.max(d*w(.03,.2),4e-4);
  const tl=v(.3),bend=v(.32,.36),left=v(.14),right=v(.4,.34),top=lerp(my,rt,right);
  const f=[c(x-e/2,y-e/2,e,e,[e/2,e/2,e/2,e/2],1),c(0,0,m+g*tl,b,[b*bend,0,0,0]),c(sx,0,b+g*v(.36),b),c(rx,0,m,b),c(sx,my-g*v(.22),b,mh+g*v(.22)),c(sx,by-g*v(.7,.2),b,mh+g*v(.7,.2)),
   c(0,my,m,lerp(mh,b,left),[0,0,0,Math.min(m,b)*left]),c(rx,top,m,by-g-top+g*v(.44,.24),[0,R*right,0,0]),c(rx,by,m,mh,[0,0,R*v(.52,.3),0])];
  return Array.from({length:16},(_,i)=>f[i]||f[1+(i-1)%8])}})();
const intro=(()=>{const KEY='intro-seen',I=T.intro;let seen=false;try{seen=sessionStorage.getItem(KEY)==='1'}catch{}let p=!MOTION||scrollY>10||location.hash||seen?1:0,last=0,rate=1;
 const step=t=>{const dt=last?Math.min(50,t-last):16;last=t;rate+=((scrollY>4?I.catchUpRate:1)-rate)*Math.min(1,dt/120);p=clamp(p+dt/I.durationMs*rate);ask();requestAnimationFrame(p<1?step:tail)};
 let y=-1,rest=0;const tail=()=>{rest=scrollY===y?rest+1:0;y=scrollY;ask();if(rest<12)requestAnimationFrame(tail)};
 return{cells:()=>master(p),light:()=>seg(p,...I.lime),start(){if(p>=1)return;try{sessionStorage.setItem(KEY,'1')}catch{}requestAnimationFrame(step)}}})();
const rect=e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width}};
const mixCell=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),u:lerp(a.u,b.u,t),h:lerp(a.h??a.u,b.h??b.u,t),r:a.r.map((v,i)=>lerp(v,b.r[i],t)),l:lerp(a.l,b.l,t),k:lerp(a.k||0,b.k||0,t)});
const mix=(A,B,t)=>A.map((a,i)=>mixCell(a,B[i],ease(clamp(t*1.35-(i%8)*.05))));
const place=(cells,r)=>cells.map(c=>({x:r.x+c.x*r.w,y:r.y+c.y*r.w,u:c.u*r.w,h:(c.h??c.u)*r.w,r:c.r,l:c.l,k:c.k}));
const steps=s=>$$(`${s} [data-step]`);const ps=steps('.prin'),wsx=steps('.works'),panel=$('.pin--works');
const LIGHT=T.light,spread=()=>vh*LIGHT.d*(mobile()?T.mobileSpread:1);
const pinP=$('.prin .pin'),numbers=ps.map(e=>$('.mono',e)),ends=ps.map(e=>e.lastElementChild),topOf=e=>e.getBoundingClientRect().top,bottomOf=e=>e.getBoundingClientRect().bottom;
function alongPrinciples(){const m=mobile(),cut=m?bottomOf(pinP):0;let i=0,y=0,D=1;
 for(let k=1;k<ps.length;k++){let d=vh*T.morph.desktop,s=vh*.66-topOf(ps[k]);if(m){const a=topOf(numbers[k-1])-cut,b=bottomOf(ends[k])-vh;d=Math.max(b-a,vh*T.morph.mobile);s=(d-a-b)/2}if(s>0){i=k;y=s;D=d}}
 const t=i?clamp(y/D):1,b=state(ps[i].dataset.step).cells;return t<1?{f:seg(t,.5,0),cells:mix(state(ps[i-1].dataset.step).cells,b,t)}:{f:i?seg(y,D,D+spread()):1,cells:b}}
const shrink=(cells,s)=>cells.map(c=>({...c,x:.5+(c.x-.5)*s,y:.5+(c.y-.5)*s,u:c.u*s,h:(c.h??c.u)*s}));
const parts=[...wsx.map(e=>$('.fix',e)).filter(Boolean),...$$('.arch .fix')],sizes=[];let heldAt=0,drawn=0;
const tall=()=>cv.clientHeight||vh;
function hold(n){if(heldAt!==vw){heldAt=vw;drawn=0}if(!gl||drawn>=parts.length)return;const W0=cv.width,H0=cv.height,d=Math.min(devicePixelRatio||1,T.maxDPR,Math.sqrt(T.budget.mobile/(vw*tall())));
 for(;n>0&&drawn<parts.length;n--){const k=Math.min(drawn,4),b=parts[drawn++];still(b,state(wsx[k].dataset.step).cells,b.offsetWidth,d,{g:.5,dark:!!b.closest('[data-panel=dark]')})}cv.width=W0;cv.height=H0}
const size=(k,v)=>{v=+v.toFixed(4);if(sizes[k]===v)return;sizes[k]=v;(k<4?[parts[k]]:parts.slice(4)).forEach(b=>{b.classList.toggle('kept',v>0);b.style.transform=v<1?`scale(${v})`:''})};
function growWorks(s=1){hold(9);const H=tall(),line=H*T.switchLine.mobile,Y=wsx.map(e=>e.getBoundingClientRect().top);let i=0;
 Y.forEach((y,k)=>{if(!k)return size(0,Math.max(s,ease(seg(H*.6-y,0,H*.15))));const d=Math.min(H*.2,(y-Y[k-1])*.45),t=clamp((line+d*.8-y)/d);if(t>0)i=k;size(k,ease(t))});
 return{f:1,cells:[],r:rect($('.fix,.hand__box',wsx[i]))}}
function alongWorks(){const line=vh*T.switchLine.desktop,Y=wsx.map(e=>e.getBoundingClientRect().top),D=k=>Math.min(vh*.2,(Y[k]-Y[k-1])*.45);let i=0;for(let k=1;k<Y.length;k++)if(Y[k]<line+D(k)*.8)i=k;
 const B=wsx[i],d=i?D(i):vh*.2,y=line+d*.8-Y[i],t=i?clamp(y/d):1,r=rect(slots.works),b=state(B.dataset.step).cells;
 if(t>=1)return{f:i?seg(y,d,d*(1+LIGHT.d*5)):1,cells:b,r};
 return{f:seg(t,.5,0),cells:mix(state(wsx[i-1].dataset.step).cells,b,t),r}}
function flood(r,cells,c0,t){
 const L=cells[0],u0=L.u*r.w,u1=Math.hypot(vw,vh)*1.25,s=Math.pow(u1/u0,t),fx=lerp(r.x+(L.x+L.u/2)*r.w,vw/2,c0),fy=lerp(r.y+(L.y+L.u/2)*r.w,vh/2,c0);return{w:r.w*s,x:fx-(L.x+L.u/2)*r.w*s,y:fy-(L.y+L.u/2)*r.w*s}}
const hero=$('.hero'),think=$('.think'),prin=$('.prin'),works=$('.works'),about=$('.about'),career=$('.career'),foot=$('.foot'),copy=$('.hero__copy'),rail=$('.rail'),cats=$$('.cat'),h1=$('.hero h1'),photo=$('.about__photo');
const NONE=[0,0,0,0],box=r=>[r.left,r.top,r.right,r.bottom],lrect=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),w:lerp(a.w,b.w,t)});
function scene(){const m=mobile(),M=intro.cells(),tr=think.getBoundingClientRect(),fill=[tr.top,tr.bottom],hp=progress(hero);
 if(hp<1){const z=seg(hp,.12,1),n=hp>.86?'lime':'light';if(hero.dataset.tone!==n){hero.dataset.tone=n;ask()}copy.style.opacity=1-seg(hp,.12,.36);copy.style.transform=`translateY(${-seg(hp,.1,.4)*vh*.3}px)`;const r=flood(rect(slots.hero),state('master').cells,ease(seg(z,0,.7)),Math.pow(z,1.35)),L=M[0],R=L.u*r.w/2;
  think.classList.add('seen');think.style.clipPath=`circle(${R.toFixed(1)}px at ${(r.x+(L.x+L.u/2)*r.w).toFixed(1)}px ${(r.y+(L.y+L.u/2)*r.w-tr.top).toFixed(1)}px)`;
  return{cells:place(M,r),S:r,g:seg(Math.sin(Math.PI*clamp(z*1.02)),0,.8),fl:seg(z,.78,1),clip:[0,0,vw,vh*2],e:1,calm:hp<.36,f:intro.light()}}
 if(think.classList.contains('seen')){think.classList.remove('seen');think.style.clipPath=''}copy.style.opacity=0;if(hero.dataset.tone!=='lime'){hero.dataset.tone='lime';ask()}
 if(tr.bottom>vh*.995){if(m)hold(1);return{cells:[],S:{x:0,y:tr.top,w:vw},fill:[Math.min(tr.top,0),tr.bottom],g:0}}
 const wr=works.getBoundingClientRect(),ar=about.getBoundingClientRect(),cr=career.getBoundingClientRect(),fr=foot.getBoundingClientRect(),pr=prin.getBoundingClientRect();
 const pb=panel.getBoundingClientRect();let wy=pb.bottom,ci=0;cats.forEach((c,i)=>{const y=c.getBoundingClientRect().top;if(i&&y<=pb.bottom){ci=i;wy=y}});wy=Math.max(wy,pb.top);const dk=cats[ci].dataset.panel==='dark',Y=ci?clamp((wy-pb.top)/pb.height):0;
 panel.style.setProperty('--y',(Y*100).toFixed(2)+'%');panel.style.setProperty('--a',ci&&dk||!ci?'var(--plate)':'var(--ink)');panel.style.setProperty('--b',dk?'var(--ink)':'var(--plate)');
 const wd=!ci?NONE:dk?[pb.left,wy,pb.right,pb.bottom]:[pb.left,pb.top,pb.right,wy];
 const lit=a=>({cells:a.cells,g:.2+.3*a.f,f:a.f,e:1});
 const Ws=s=>{const a=m?growWorks(s):alongWorks();return{...lit(a),r:a.r,dark:wd,clip:box(pb)}};
 const Pr=()=>({...lit(alongPrinciples()),r:rect(slots.prin),dark:box(pr),clip:m?[0,0,vw,bottomOf(pinP)]:box(pr)});
 const rest=o=>({...o,cells:place(o.cells,o.r),S:o.r});
 const go=(A,B,t)=>{if(t<=0)return rest(A);if(t>=1)return rest(B);const N=t<.5?A:B;return{cells:mix(place(A.cells,A.r),place(B.cells,B.r),t),S:lrect(A.r,B.r,ease(t)),g:lerp(A.g,B.g,t),f:(N.f??1)*Math.abs(1-2*t),dark:N.dark,clip:N.clip,e:(N.e||0)*Math.abs(1-2*t)}};
 const S=(n,o)=>({cells:state(slots[n].dataset.rows).cells,r:rect(slots[n]),g:0,dark:NONE,clip:NONE,e:0,...o});
 if(wr.top>vh*.9){if(m)wsx.forEach((e,k)=>size(k,0));
  let from=vh*.7,to=-vh*.3;if(m){to=hd.offsetHeight-parseFloat(getComputedStyle(prin).paddingTop);const L=from-to;to=Math.max(to,pr.top+vh-bottomOf(ends[0])-vh*.06);from=Math.min(vh*.95,to+L)}
  const t=clamp((from-pr.top)/(from-to)),o=Pr();ps[0].style.opacity=seg(t,.45,.7);const big=Math.hypot(vw,vh)*1.25,tgt=place(o.cells,o.r);if(t>=1)return rest(o);
  const g=tgt[0],s=ease(seg(t,0,.8)),u=big*Math.pow(g.u/big,s),k=ease(seg(t,.72,1)),cxx=lerp(vw/2,g.x+g.u/2,s),cyy=lerp(Math.max(vh/2,pr.top+vh*.5),g.y+g.u/2,s);return{...o,clip:box(pr),cells:tgt.map(c=>({x:cxx-u/2,y:cyy-u/2,u,r:RAD.L.map((v,i)=>lerp(v,g.r[i],k)),l:1-k})),S:lrect({x:cxx-u/2,y:cyy-u/2,w:u*o.r.w/g.u},o.r,k),fill,fl:1-seg(s,.15,.5),g:.8*(1-k)+.2*k,f:1}}
 const rr=rail.getBoundingClientRect();rail.style.setProperty('--dot',clamp((vh*.55-rr.top)/rr.height));
 const pin=m?hd.offsetHeight+pb.height:vh;
 if(wr.bottom>pin){photo.style.clipPath='inset(100% 0 0)';const A=Pr();
  if(m){const t=seg(bottomOf(pinP)-topOf(numbers[3]),0,vh*.4),W=Ws(t<.5?0:ease(2*t-1)),n=t<.5?A:W;return t>0&&t<1?rest({...n,cells:shrink(n.cells,ease(Math.abs(1-2*t))),dark:t<.5?box(pr):W.dark}):rest(t?W:A)}
  const W=Ws(),t=seg(vh*.9-wr.top,0,vh*.8),o=go(A,W,t);if(t>0&&t<1)o.dark=box(pr);return o}
 const ph=S('photo'),py=ph.r.y;
 if(cr.top>vh*.55){const A=Ws(),H=m?tall():vh,off=pin-pb.bottom,jump=py-ar.top+hd.offsetHeight,meet=jump+H*(m?.36:.15),start=pin+py-wr.bottom,t=seg(start-py,0,start-meet),open=seg(meet-py,H*.01,H*.15-6);if(m&&open>=1)size(4,0);
  const a={...A.r,y:A.r.y+off},k=ease(t),r=t<1?{...lrect(a,ph.r,k),y:lerp(a.y,meet,k)}:ph.r;photo.style.clipPath=open>=1?'':`inset(${((1-open)*100).toFixed(2)}% 0 0)`;
  const o={...A,cells:open>=1?[]:place(A.cells,r),S:r,dark:wd,clip:box(pb),f:0};
  const last=seg(vh*.95-cr.top,0,vh*.4);if(last>0){const d=S('dot'),e=place(d.cells,d.r);o.S=d.r;o.e=0;o.g=0;o.f=1;o.cells=e.map(c=>({...c,u:c.u*ease(last),x:c.x+c.u*(1-ease(last))/2,y:c.y+c.u*(1-ease(last))/2}))}return o}
 photo.style.clipPath='';const ft=seg(vh*.8-fr.top,0,vh*.5),lf=seg(vh*.3-fr.top,0,vh*.28),F=S('foot',{cells:master(.2+.8*seg(vh*.3-fr.top,0,vh*.3-Math.max(vh*.02,vh-fr.height)-2)),dark:box(fr),clip:box(fr),e:1,g:.15+.25*lf,f:lf}),o=go(S('dot'),F,ft);o.dark=box(fr);
 if(ft<=0||ft>=1)return o;
 const A=place(S('dot').cells,S('dot').r),B=place(F.cells,F.r),words=$$('.foot__name,.foot .button').map(e=>e.getBoundingClientRect()),side=F.r.x>=Math.max(...words.map(w=>w.right)),low=Math.max(...words.map(w=>w.bottom)),late=i=>(i?1+(i-1)%8:0)*.35/8;
 o.cells=A.map((a,i)=>{const b=B[i],p=clamp(ft*1.35-late(i));
  if(side){const x=ease(seg(p,.08,.52)),t=ease(seg(p,.5,1)),lane=lerp(a.y,Math.max(a.y,fr.top-a.h-24),ease(seg(p,0,.15)));return{...mixCell(a,b,t),x:lerp(a.x,b.x,x),y:lerp(lane,b.y,t)}}
  const t=ease(seg(p,.45,1)),q=clamp(ft*2.2-late(i)),n=mixCell(a,b,t);return{...n,x:lerp(n.x,Math.min(n.x,14-n.u),seg(q,0,.18)*(1-t)),y:Math.max(lerp(a.y,b.y,ease(q)),t>0?low+12:0)}});
 return o}
const near=(a,b)=>Math.abs(a-b)<.05;
function pack(cells){const A=cells.filter(c=>c.u>=.4).map(c=>({x:c.x,y:c.y,w:c.u,h:c.h??c.u,r:c.r,l:c.l,k:c.k||0}));if(!A.length)return A;const out=[A[0]];
 for(const c of A.slice(1))if(!out.some(o=>near(o.x,c.x)&&near(o.y,c.y)&&near(o.w,c.w)&&near(o.h,c.h)&&near(o.l,c.l)&&o.r.every((v,i)=>Math.abs(v-c.r[i])<.01)))out.push(c);
 const L=out.shift(),flat=c=>c.l<.01&&c.r.every(v=>v<.005);let sq=out.filter(flat),rest=out.filter(c=>!flat(c));
 const join=(a,x,y,w,h)=>{const r=[];a.sort((p,q)=>p[y]-q[y]||p[x]-q[x]).forEach(c=>{const k=r.find(o=>near(o[y],c[y])&&near(o[h],c[h])&&near(o[x]+o[w],c[x]));k?k[w]+=c[w]:r.push({...c})});return r};
 const a=join(join(sq,'x','y','w','h'),'y','x','h','w'),b=join(join(sq,'y','x','h','w'),'x','y','w','h');sq=a.length<=b.length?a:b;return[L,...rest,...sq].slice(0,16)}
const cvGL=cv,GL=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});let gl=GL,cx=null,U={},Q=1,last=0;
function init(){const P=gl.createProgram();[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,`precision highp float;
uniform vec2 uR,uF;uniform float uD,uG,uFl,uE,uA,uHd;uniform vec3 uS;uniform vec4 uH,uX,uDk,uM;uniform vec2 uW,uV;uniform int uN;uniform vec4 uC[16],uQ[16];uniform vec2 uL[16];
const vec3 CAN=vec3(.957,.957,.937),INK=vec3(.078),LIM=vec3(.780,.961,.259);
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float stip(vec2 q,float px,float seed){float n=log2(max(uS.z*uD/px,1.)),L=floor(n),f=n-L;float pick=h1(floor(q*exp2(L+1.))+seed*7.+L*3.);return pick<f?h1(floor(q*exp2(L+1.))+seed+(L+1.)*17.):h1(floor(q*exp2(L))+seed+L*17.);}
float cell(vec2 p,vec4 c,vec4 r){p-=c.xy;vec2 b=abs(p-c.zw*.5)-c.zw*.5;float u=c.z,v=c.w,d=length(max(b,0.))+min(max(b.x,b.y),0.);vec4 q=r*u;if(r.x+r.y+r.z+r.w<.01)return d;
 if(p.x<q.x&&p.y<q.x)d=max(d,length(p-vec2(q.x))-q.x);else if(p.x>u-q.y&&p.y<q.y)d=max(d,length(p-vec2(u-q.y,q.y))-q.y);else if(p.x>u-q.z&&p.y>v-q.z)d=max(d,length(p-vec2(u-q.z,v-q.z))-q.z);else if(p.x<q.w&&p.y>v-q.w)d=max(d,length(p-vec2(q.w,v-q.w))-q.w);return d;}
float ink(vec2 p){float d=1e5;for(int i=1;i<16;i++){if(i>=uN)break;d=min(d,cell(p,uC[i],uQ[i]));}return d-.5;}
bool ball(vec4 r){return min(min(r.x,r.y),min(r.z,r.w))>.3;}
float thru(vec2 p,vec2 d){float t=0.;vec2 s=vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);d=s*max(abs(d),1e-4);
 for(int k=0;k<4;k++){float t0=t;for(int i=1;i<16;i++){if(i>=uN)break;vec4 c=uC[i],r=uQ[i];if(k>0&&(uL[i].y>.5||ball(uQ[i])))continue;float o=k==0?0.:1.;vec2 P=p+d*(t+o);if(cell(P,c,r)>(k==0?1.:-.1))continue;
   vec2 e=(mix(vec2(0.),c.zw,step(0.,s))-(P-c.xy))/d;float x=max(min(e.x,e.y),0.);
   if(r.x+r.y+r.z+r.w>.01){float a=0.,b=x,da=-1.,db=cell(P+d*x,c,r);if(db>.3){for(int j=0;j<5;j++){float m=(a+b)*.5,dm=cell(P+d*m,c,r);if(dm<0.){a=m;da=dm;}else{b=m;db=dm;}}x=mix(a,b,clamp(-da/(db-da),0.,1.));}}
   t+=o+x;if(ball(r)||uL[i].y>.5)return t;}if(t-t0<.01)break;}
 return t;}
float way(vec2 tl){return mix(1.,smoothstep(-.35,.95,dot(-tl,uV))*1.5,uM.w);}
float front(float d,float soft){return smoothstep(0.,soft,uW.x*1.7-d/uS.z);}
float cov(float d){return clamp(.5-d*uD,0.,1.);}
bool within(vec2 p,vec4 r){return p.x>=r.x&&p.y>=r.y&&p.x<r.z&&p.y<r.w;}
void over(inout vec4 o,vec3 c,float a){o=vec4(c*a,a)+o*(1.-a);}
void grain(inout vec4 o,float n){over(o,vec3(step(0.,n)),abs(n));}
void main(){vec2 p=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uD,q=(p-uS.xy)/uS.z;vec4 o=vec4(0.);
 vec2 lc=uC[0].xy+uC[0].zw*.5,tl=normalize(lc-p+1e-3);float R=max(uC[0].z*.5,1.),rr=length(p-lc),far=max(rr-R,0.),dL=cell(p,uC[0],uQ[0]);if(uL[0].x<=0.&&uA<=0.&&uN<1)dL=1e5;
 bool fill=p.y>=uF.x&&p.y<uF.y,deep=fill||(dL<-9.&&uL[0].x>.99),dk=within(p,uDk);float S=max(1.,uD),n1=stip(q,S,3.),n2=stip(q,S,8.),gr=(n1+n2-1.);
 if(!deep){vec2 hq=max(max(uH.xy-p,p-uH.zw),0.);float calm=smoothstep(0.,130.,length(hq)),dI=ink(p),a=cov(dI);
  if(a<1.&&uE>0.&&within(p,uX)){float e=uE*smoothstep(uHd,uHd+90.,p.y),sh=0.;
   if(uA>0.&&!dk){for(int i=0;i<4;i++){float k=-log(1.-(float(i)+n1)*.25*.96)*uS.z*.10;sh+=step(ink(p+tl*(3.+k*1.5)),0.)*.25;}
    over(o,vec3(.80,.80,.77),e*uA*sh*exp(-max(rr-R*2.,0.)/(uS.z*.6))*mix(.42,.32,uG));}
   float g=exp(-far/(R*mix(.5,1.,uG)*uM.z*way(tl)+1.))*(1.-sh)*calm*e*uA*front(far,.35);if(dk)over(o,LIM,g*mix(.16,.26,uG)*(1.+(n1-.5)*.8));else over(o,vec3(.91,.975,.70),g*mix(.30,.42,uG));
   grain(o,gr*(dk?.030:.045)*uE);if(!dk)over(o,vec3(0.),.035*uE*step(n2,.05+sh*.30*(1.-uG)));}
  if(a>0.){float best=1e5,l0=0.,w=0.,m=0.;vec2 bc=p;for(int i=1;i<16;i++){if(i>=uN)break;float d=cell(p,uC[i],uQ[i]);if(d<best){best=d;bc=uC[i].xy+uC[i].zw*.5;l0=uL[i].x;vec4 r=uQ[i];vec2 k=(p-uC[i].xy)/uC[i].zw;w=uL[i].y;m=length(r.z>r.w?k:vec2(1.-k.x,k.y));}}
   m=mix(pow(smoothstep(.25,1.15,clamp(q.y,0.,1.)),1.5),pow(clamp(m,0.,1.),2.4),w);
   float l=0.;if(uA>0.&&l0<.99){float y=way(tl),z=uS.z*mix(.040,.115,uG)*uM.x*y+.01;
    if(uM.y>1.5){float n=stip(q,S,31.);for(int i=0;i<3;i++)l+=exp(-thru(p,normalize(lc+vec2(-tl.y,tl.x)*R*((float(i)+n)/1.5-1.)*1.5-p))/z)/3.;}else l=exp(-thru(p,tl)/z);
    l*=min(1.,exp(-far/(R*mix(1.,2.1,uG)*uM.y*y+1.))*mix(.66,1.2,uG))*calm*uA*mix(front(far,.35),front(max(length(bc-lc)-R,0.),.14),uW.y);
    l*=mix(.74,.88,uG);l=clamp(l+gr*.32*l*(1.-l),0.,1.);l=mix(l,step(stip(q,S,23.),l),.34);}
   float s5=stip(q,S,5.);vec3 c;
   if(dk){c=mix(CAN,vec3(.865,.865,.835),m*mix(1.,.6,uG));c=mix(c,vec3(.66,.66,.625),  .36*step(s5,m*mix(.50,.34,uG)));c=mix(c,vec3(.770,.965,.300),l*.92);}
   else{c=mix(INK,vec3(.205,.205,.195),m*mix(1.,.6,uG));c=mix(c,vec3(.43,.43,.41),.62*step(s5,m*mix(.50,.34,uG)));c=mix(c,LIM,vec3(pow(l,1.14),l,pow(l,1.45)));}
   c=mix(c,LIM,l0);c+=gr*(dk?.030:.048);over(o,clamp(c,0.,1.),a);}}
 float a=fill?1.:cov(dL-.3);if(a>0.){float r=rr/R,L=fill?1.:uL[0].x,fl=fill?1.:uFl;
  vec3 c=mix(vec3(.88,.99,.51),LIM,smoothstep(0.,mix(.75,.95,uG),r));float rim=pow(smoothstep(.45,1.1,r),2.);c=mix(c,vec3(.715,.905,.205),rim*mix(.7,.5,uG));c=mix(c,vec3(.64,.85,.14),.38*(1.-fl)*step(stip(q,S,13.),rim*mix(.46,.32,uG)));
  float g=length((p/uR*uD-vec2(.80,.34))*vec2(1.25,1.));c=mix(c,mix(LIM,mix(vec3(.83,.985,.40),LIM,smoothstep(0.,.8,g)),smoothstep(uHd,uHd+110.,p.y)),fl);
  if(L<1.){float v=pow(smoothstep(.25,1.15,clamp(q.y,0.,1.)),1.5);vec3 b=dk?mix(CAN,vec3(.865,.865,.835),v):mix(INK,vec3(.205,.205,.195),v);c=mix(b,c,L);}
  c+=gr*mix(.048,.019,L);over(o,clamp(c,0.,1.),a);}
 gl_FragColor=o;}
`]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(P,h)});gl.bindAttribLocation(P,0,'a');gl.linkProgram(P);gl.useProgram(P);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 ['uR','uF','uD','uG','uFl','uE','uA','uHd','uS','uM','uW','uV','uH','uX','uDk','uN','uC','uQ','uL'].forEach(n=>U[n]=gl.getUniformLocation(P,n))}
const toFlat=()=>{gl=null;if(GL&&cv===cvGL){cv=cvGL.cloneNode();cvGL.after(cv);cvGL.style.display='none'}cx=cv.getContext('2d')},toGL=()=>{gl=GL;try{init()}catch{gl=null;return}if(cv!==cvGL){cv.remove();cv=cvGL;cv.style.display=''}heldAt='';ask()};
if(gl)try{init()}catch{gl=null}
if(!gl)toFlat();
if(GL){cvGL.addEventListener('webglcontextlost',e=>{e.preventDefault();toFlat();ask()});cvGL.addEventListener('webglcontextrestored',toGL)}
function paint(o,W,H,d){const c=pack(o.cells),n=c.length,C=new Float32Array(64),R=new Float32Array(64),L=new Float32Array(32),F=o.fill||[0,0],X=o.clip||NONE;c.forEach((k,i)=>{C.set([k.x,k.y,k.w,k.h],i*4);R.set(k.r,i*4);L.set([k.l,k.k],i*2)});if(!n)C.set([-1e4,-1e4,1,1]);
 gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,Math.round(W*d),Math.round(H*d));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 const bs=c.map(k=>[k.x-2,k.y-2,k.x+k.w+2,k.y+k.h+2]);if(o.e&&X[2]>X[0])bs.push(X);if(F[1]>F[0])bs.push([0,F[0],W,F[1]]);if(!bs.length)return;
 const x0=clamp(Math.min(...bs.map(b=>b[0])),0,W),y0=clamp(Math.min(...bs.map(b=>b[1])),0,H),x1=clamp(Math.max(...bs.map(b=>b[2])),0,W),y1=clamp(Math.max(...bs.map(b=>b[3])),0,H);if(x1<=x0||y1<=y0)return;
 gl.enable(gl.SCISSOR_TEST);gl.scissor(Math.floor(x0*d),Math.floor((H-y1)*d),Math.ceil((x1-x0)*d)+1,Math.ceil((y1-y0)*d)+1);
 let hb=[-1e4,-1e4,-1e4,-1e4];if(o.calm){const[a,b]=[...h1.children].map(e=>e.getBoundingClientRect());hb=[Math.min(a.left,b.left),a.top,Math.max(a.right,b.right),b.bottom]}
 gl.uniform2f(U.uR,Math.round(W*d),Math.round(H*d));gl.uniform2f(U.uF,F[0],F[1]);gl.uniform1f(U.uD,d);gl.uniform1f(U.uG,clamp(o.g||0));gl.uniform1f(U.uFl,o.fl||0);gl.uniform1f(U.uE,o.e||0);gl.uniform1f(U.uA,n?c[0].l:0);gl.uniform1f(U.uHd,o.hd??hd.offsetHeight);
 gl.uniform4f(U.uM,...LIGHT.m);gl.uniform2f(U.uW,o.f??1,0);gl.uniform2f(U.uV,0,0);
 gl.uniform3f(U.uS,o.S.x,o.S.y,o.S.w);gl.uniform4f(U.uH,...hb);gl.uniform4f(U.uX,...X);gl.uniform4f(U.uDk,...(o.dark||NONE));gl.uniform1i(U.uN,Math.max(n,1));gl.uniform4fv(U.uC,C);gl.uniform4fv(U.uQ,R);gl.uniform2fv(U.uL,L);gl.drawArrays(gl.TRIANGLES,0,3)}
function flat(o,W,H,d){cx.setTransform(d,0,0,d,0,0);cx.clearRect(0,0,W,H);const put=ink=>[...o.cells].reverse().forEach(c=>{if(c.u<.4)return;const e=c.l>.5?0:.6;cx.fillStyle=`rgb(${ink.map((v,i)=>Math.round(lerp(v,LIME[i],c.l)))})`;cx.beginPath();cx.roundRect(c.x-e,c.y-e,c.u+e*2,(c.h??c.u)+e*2,c.r.map(v=>v*c.u));cx.fill()});
 if(o.fill){cx.fillStyle='#C7F542';cx.fillRect(0,o.fill[0],W,o.fill[1]-o.fill[0])}put(INK);const k=o.dark||NONE;if(k[2]>k[0]){cx.save();cx.beginPath();cx.rect(k[0],k[1],k[2]-k[0],k[3]-k[1]);cx.clip();put(CAN);cx.restore()}}
function draw(){if(!MOTION)return;const H=cv.clientHeight||vh,d=Math.min(devicePixelRatio||1,T.maxDPR,gl?Math.sqrt((mobile()?T.budget.mobile:T.budget.desktop)/(vw*H))*Q:T.maxDPR),W=Math.round(vw*d),h=Math.round(H*d);if(cv.width!==W||cv.height!==h){cv.width=W;cv.height=h}
 (gl?paint:flat)(scene(),vw,H,d);}
if(gl&&MOTION){let a=[],b0=0,done=0;addEventListener('scroll',()=>requestAnimationFrame(t=>{const g=t-last;last=t;if(done||g<4||g>120)return;a.push(g);if(a.length<20)return;const m=a.sort((x,y)=>x-y)[10];a=[];if(!b0){if(m>24){b0=m;Q=.6}}else{done=1;if(m>b0*.8)Q=1}}),{passive:true})}
function still(e,cells,w,d,o){if(!gl)return;const r={x:0,y:0,w};cv.width=cv.height=Math.round(w*d);paint({cells:place(cells,r),S:r,f:1,g:o.g,dark:o.dark?[0,0,1e4,1e4]:NONE,hd:-200},w,w,d);
 let k=$('canvas',e);if(!k){k=document.createElement('canvas');k.style.cssText='position:absolute;inset:0;width:100%;height:100%';e.append(k)}k.width=k.height=cv.width;k.getContext('2d').drawImage(cv,0,0);$('svg',e).style.opacity=0}
if(gl&&!MOTION){const one=e=>{const w=$('svg',e).getBoundingClientRect().width;if(w)still(e,state(e.closest('[data-step]')?.dataset.step||e.closest('[data-rows]').dataset.rows).cells,w,Math.min(devicePixelRatio||1,T.maxDPR),{g:.35,dark:!!e.closest('.prin,.foot,[data-panel=dark]')})};
 const all=$$('.fix,.slot .still').filter(e=>getComputedStyle(e.parentElement).display!=='none'),io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);one(x.target)}}),{rootMargin:'50%'});all.forEach(e=>io.observe(e));let w=vw;addEventListener('resize',()=>{if(vw!==w){w=vw;all.forEach(e=>{io.unobserve(e);io.observe(e)})}})}
{const rm=matchMedia('(prefers-reduced-motion: reduce)'),marks=$$('.hero,.think,.prin li,.cat,.cat article,.about,.company,.foot'),KEY='motion-place';
 const sync=()=>{if(rm.matches!==MOTION)return;let i=0,y=0;marks.forEach((e,k)=>{const t=e.getBoundingClientRect().top;if(t<=vh*.5){i=k;y=t}});try{sessionStorage.setItem(KEY,i+' '+y)}catch{}history.scrollRestoration='manual';location.reload()};
 rm.addEventListener('change',sync);addEventListener('pageshow',sync);
 let at=null;try{at=sessionStorage.getItem(KEY);sessionStorage.removeItem(KEY)}catch{}
 if(at)(document.fonts?.ready||Promise.resolve()).then(()=>requestAnimationFrame(()=>{const[i,y]=at.split(' ').map(Number),e=marks[i];if(e){const r=e.getBoundingClientRect();scrollTo(0,i?r.top+scrollY-Math.max(y,vh*.5+1-r.height):0)}history.scrollRestoration='auto'}))}
{const h=$('.think__head');if(MOTION)frames.push(()=>h.style.setProperty('--go',(1-(1-seg(vh*.92-h.getBoundingClientRect().top,0,vh*.55))**3).toFixed(4)))}
frames.push(draw);tick();
intro.start();
if(location.hash.length>1&&(performance.getEntriesByType('navigation')[0]?.type??'navigate')==='navigate'){const t=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(t)(document.fonts?.ready||Promise.resolve()).then(()=>requestAnimationFrame(()=>t.scrollIntoView()))}
}
