{const b=document.querySelector('.mb'),n=document.getElementById('mnav');if(b&&n){b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!o));b.textContent=o?'Menu':'Close';document.body.classList.toggle('menu-open',!o);});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true')b.click();});}}
{const hs=[...document.querySelectorAll('h1.ty')];const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
hs.forEach(h=>{const lines=h.dataset.lines.split('|'),live=h.querySelector('.live'),key='ft-typed:'+location.pathname+':'+h.dataset.lines;
const full=()=>{live.innerHTML=lines.map(l=>l.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]))).join('<br class="lb">')+'<span class="cur"></span>'};
let seen=false;try{seen=/forwardtheory\.com$/.test(location.hostname)&&sessionStorage.getItem(key)}catch(e){}
if(rm||seen){full();return}
h.classList.add('typing');let li=0,ci=0,out='';
const step=()=>{if(li>=lines.length){h.classList.remove('typing');try{sessionStorage.setItem(key,'1')}catch(e){};return}
const l=lines[li];if(ci<l.length){ci++;}else{li++;ci=0;if(li<lines.length){}}
const done=lines.slice(0,li).join('<br class="lb">');const cur=li<lines.length?lines[li].slice(0,ci):'';
live.innerHTML=(done?(done+(li<lines.length?'<br class="lb">':'')):'')+cur+'<span class="cur"></span>';
const ch=ci>0&&li<lines.length?lines[li][ci-1]:'';let dl=54+Math.random()*44;if(Math.random()<.22)dl*=.62;if(ch===' ')dl+=40+Math.random()*60;
setTimeout(step,li>=lines.length?0:(ci===0?420:dl));};live.innerHTML='<span class="cur"></span>';setTimeout(step,500);});}

{const mh=document.querySelector('.mh');if(mh){const c=mh.querySelector('canvas.c'),g=mh.querySelector('canvas.g'),h1=mh.querySelector('h1 .ghost')||mh.querySelector('h1'),ds=mh.querySelector('p');
const qp=new URLSearchParams(location.search),num=(k,d)=>qp.has(k)?+qp.get(k):d;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches||qp.has('still'),TH=num('th',3)*Math.PI/180,Q=1/(Math.cos(TH)+Math.sin(TH)),G=.34,T=num('T',4600),DIR=num('dir',1);
let S=null,raf=0,t0=0,on=true;
const box=el=>{const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect()};
function geo(){const r=mh.getBoundingClientRect(),w=r.width,h=r.height,a=box(h1),b=box(ds),wide=w>=760;let cx,cy,R;
if(wide){R=Math.min(h*num('rh',.53),w*num('rw',.38));cx=w*num('cx',.73);cy=h*num('cy',.62)}
else{R=w*.7;cx=w*.6;cy=Math.max(b.bottom-r.top+R*.78,h*.66)}
return{w,h,cx,cy,R,lw:Math.max(.75,Math.min(1.15,w*.00064)),dot:.8*Math.max(5.5,Math.min(9,w*.0055))}}
let PX=num('ox',-.32),PY=num('oy',-.26),MX=0,MY=0,MT=-1e9;const LA=num('la',-135)*Math.PI/180;
function draw(ph,rev){const s=S,d=c.width/s.w,x=c.getContext('2d'),y=g.getContext('2d'),ox=PX*s.R*num('pd',.17),oy=PY*s.R*num('pd',.17),f0=num('f0',.58),sp=num('sp',2.1),H=Math.PI/2;
const kin=Math.ceil(Math.log(1.2/s.R)/Math.log(Q)),kout=-Math.ceil(Math.log(1.45)/Math.log(1/Q))-1;
const pt=(e,j)=>{const q=Math.pow(Q,e),rho=s.R*q,u=DIR*e*TH+Math.PI/4+j*H,v=1-Math.min(1,q);return[s.cx+ox*v+rho*Math.cos(u),s.cy+oy*v+rho*Math.sin(u)]};
for(const[o,k,lw,m,fa]of[[x,d,s.lw*d,1,1],[y,G,1,1.5,.55]]){o.clearRect(0,0,o.canvas.width,o.canvas.height);o.lineJoin='round';o.lineCap='round';o.lineWidth=lw;o.fillStyle='#EDEBE4';o.strokeStyle='#EDEBE4';
for(let i=kout;i<=kin;i++){const e=i-ph,q=Math.pow(Q,e),rho=s.R*q;if(rho>rev)continue;
let al=Math.min(1,rho*(1-Q)/sp)*Math.max(0,Math.min(1,(1.32-q)/(1.32-f0)));if(rev<1e8)al*=Math.min(1,(rev-rho)/(rev*.18));if(al<=.008)continue;
const a=DIR*e*TH+Math.PI/4,P=[0,1,2,3].map(j=>pt(e,j)),N=[0,1,2,3].map(j=>pt(e+1,j));
for(let j=0;j<4;j++){const b=.5+.5*Math.cos(a+(j+1)*H-LA),A=N[j],B=P[(j+1)%4],C=N[(j+1)%4];o.globalAlpha=al*fa*(.02+.19*b*b*b);o.beginPath();o.moveTo(A[0]*k,A[1]*k);o.lineTo(B[0]*k,B[1]*k);o.lineTo(C[0]*k,C[1]*k);o.closePath();o.fill()}
for(let j=0;j<4;j++){const b=.5+.5*Math.cos(a+j*H+Math.PI/4-LA),A=P[j],B=P[(j+1)%4];o.globalAlpha=al*(.25+.67*b*b);o.beginPath();o.moveTo(A[0]*k,A[1]*k);o.lineTo(B[0]*k,B[1]*k);o.stroke()}}
o.globalAlpha=1;o.fillStyle='#FF3B30';o.beginPath();o.arc((s.cx+ox)*k,(s.cy+oy)*k,s.dot*k*m,0,6.2832);o.fill()}}
function size(){S=geo();const d=Math.min(window.devicePixelRatio||1,2.5);c.width=Math.round(S.w*d);c.height=Math.round(S.h*d);g.width=Math.round(S.w*G);g.height=Math.round(S.h*G)}
function loop(t){if(!t0)t0=t;const e=t-t0;{const idle=t-MT>3500,tx=idle?.42*Math.sin(e/6100)-.12:MX*.85,ty=idle?.34*Math.cos(e/7900)-.14:MY*.85;PX+=(tx-PX)*.035;PY+=(ty-PY)*.035}const p=Math.min(1,e/2600);draw((e/T)%1,p<1?S.R*1.5*(1-Math.pow(1-p,2.2)):1e9);if(on)raf=requestAnimationFrame(loop)}
let st=0;const go=()=>{if(st++)return;size();if(rm)draw(num('ph',0),1e9);else raf=requestAnimationFrame(loop)};(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go);setTimeout(go,1500);
addEventListener('pointermove',ev=>{if(ev.pointerType==='touch')return;const r=mh.getBoundingClientRect();MX=Math.max(-1,Math.min(1,((ev.clientX-r.left)/r.width-.5)*2));MY=Math.max(-1,Math.min(1,((ev.clientY-r.top)/r.height-.5)*2));MT=performance.now()},{passive:true});
let tm=0;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!S)return;size();if(rm)draw(0,1e9)},160)});
if(!rm&&'IntersectionObserver'in window)new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on){on=true;raf=requestAnimationFrame(loop)}else if(!v){on=false;cancelAnimationFrame(raf)}}).observe(mh)}}
