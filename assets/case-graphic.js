{
const menu=document.querySelector('.cs-menu');
if(menu){addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false})}
const $$=(s,r=document)=>[...r.querySelectorAll(s)],clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const RAD={s:[0,0,0,0],c:[.5,.5,.5,.5],L:[.5,.5,.5,.5],tl:[1,0,0,0],tr:[0,1,0,0],br:[0,0,1,0],bl:[0,0,0,1]};
const WAY={base:{m:[1,1,1,0]},product:{m:[1.15,1.1,1.5,0]},system:{m:[3.4,2.2,.45,0]},organization:{m:[1.5,3.2,.8,0],step:1},technology:{m:[2.2,2.6,1.7,.85]}};
const NONE=[0,0,0,0];
function state(str){const rows=str.split('/').map(r=>r.trim().split(/\s+/)),w=rows[0].length,f=[];rows.forEach((r,y)=>r.forEach((t,x)=>{if(t!=='.')f.push({t,x:x/w,y:y/w,u:1/w,r:RAD[t],l:t==='L'?1:0,k:(t==='br'||t==='bl')&&[rows[y-1]?.[x],rows[y+1]?.[x]].every(n=>(n??'.')==='.')?1:0})}));
 const main=f.find(c=>c.l)||f[0],rest=f.filter(c=>c!==main),out=[main];for(let i=1;i<16;i++)out.push(rest.length?rest[(i-1)%rest.length]:main);return out}
const place=(cells,r)=>cells.map(c=>({x:r.x+c.x*r.w,y:r.y+c.y*r.w,u:c.u*r.w,r:c.r,l:c.l,k:c.k}));
const near=(a,b)=>Math.abs(a-b)<.05;
function pack(cells){const A=cells.filter(c=>c.u>=.4).map(c=>({x:c.x,y:c.y,w:c.u,h:c.u,r:c.r,l:c.l,k:c.k||0}));if(!A.length)return A;const out=[A[0]];
 for(const c of A.slice(1))if(!out.some(o=>near(o.x,c.x)&&near(o.y,c.y)&&near(o.w,c.w)&&near(o.l,c.l)&&o.r.every((v,i)=>Math.abs(v-c.r[i])<.01)))out.push(c);
 const L=out.shift(),flat=c=>c.l<.01&&c.r.every(v=>v<.005);let sq=out.filter(flat),rest=out.filter(c=>!flat(c));
 const join=(a,x,y,w,h)=>{const r=[];a.sort((p,q)=>p[y]-q[y]||p[x]-q[x]).forEach(c=>{const k=r.find(o=>near(o[y],c[y])&&near(o[h],c[h])&&near(o[x]+o[w],c[x]));k?k[w]+=c[w]:r.push({...c})});return r};
 const a=join(join(sq,'x','y','w','h'),'y','x','h','w'),b=join(join(sq,'y','x','h','w'),'x','y','w','h');sq=a.length<=b.length?a:b;return[L,...rest,...sq].slice(0,16)}
const cv=document.createElement('canvas');let gl=null,U={};
try{gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:true})}catch(e){gl=null}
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
if(gl){try{init()}catch(e){console.warn(e);gl=null}}
function paint(o,W,H,d){const c=pack(o.cells),n=c.length,C=new Float32Array(64),R=new Float32Array(64),L=new Float32Array(32),X=o.clip||NONE;c.forEach((k,i)=>{C.set([k.x,k.y,k.w,k.h],i*4);R.set(k.r,i*4);L.set([k.l,k.k],i*2)});
 gl.viewport(0,0,Math.round(W*d),Math.round(H*d));gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.uniform2f(U.uR,Math.round(W*d),Math.round(H*d));gl.uniform2f(U.uF,0,0);gl.uniform1f(U.uD,d);gl.uniform1f(U.uG,clamp(o.g));gl.uniform1f(U.uFl,0);gl.uniform1f(U.uE,o.e||0);gl.uniform1f(U.uA,n?c[0].l:0);gl.uniform1f(U.uHd,-200);
 const w=o.way||WAY.base;gl.uniform4f(U.uM,...w.m);gl.uniform2f(U.uW,1,w.step||0);gl.uniform2f(U.uV,0,0);
 gl.uniform3f(U.uS,o.S.x,o.S.y,o.S.w);gl.uniform4f(U.uH,-1e4,-1e4,-1e4,-1e4);gl.uniform4f(U.uX,...X);gl.uniform4f(U.uDk,...(o.dark||NONE));gl.uniform1i(U.uN,Math.max(n,1));gl.uniform4fv(U.uC,C);gl.uniform4fv(U.uQ,R);gl.uniform2fv(U.uL,L);gl.drawArrays(gl.TRIANGLES,0,3)}
const INSET=.13;
function one(el){const b=el.getBoundingClientRect();if(!b.width)return;const d=Math.min(devicePixelRatio||1,2),W=b.width,H=b.height,r={x:W*INSET,y:H*INSET,w:W*(1-INSET*2)},dark=el.hasAttribute('data-dark');
 cv.width=Math.round(W*d);cv.height=Math.round(H*d);
 paint({cells:place(state(el.dataset.rows),r),S:r,g:.35,e:0,clip:NONE,way:WAY[el.dataset.category]||WAY.base,dark:dark?[0,0,W,H]:NONE},W,H,d);
 let k=el.querySelector('canvas');if(!k){k=document.createElement('canvas');k.setAttribute('aria-hidden','true');el.append(k)}k.width=cv.width;k.height=cv.height;const x=k.getContext('2d');x.clearRect(0,0,k.width,k.height);x.drawImage(cv,0,0);el.classList.add('is-drawn')}
if(gl){const all=$$('.cs-graphic[data-rows]'),io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);try{one(x.target)}catch(e){console.warn(e)}}}),{rootMargin:'50%'});
 const run=()=>all.forEach(e=>{io.unobserve(e);io.observe(e)});(document.fonts?.ready||Promise.resolve()).then(run);
 let w=innerWidth,t=0;addEventListener('resize',()=>{if(innerWidth===w)return;w=innerWidth;clearTimeout(t);t=setTimeout(run,150)});
 cv.addEventListener('webglcontextlost',e=>e.preventDefault());}
}
