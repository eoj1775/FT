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
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches||qp.has('still'),TH=num('th',4)*Math.PI/180,Q=1/(Math.cos(TH)+Math.sin(TH)),G=.34,T=num('T',3400),DIR=num('dir',1);
let S=null,raf=0,t0=0,on=true;
const box=el=>{const r=document.createRange();r.selectNodeContents(el);return r.getBoundingClientRect()};
function geo(){const r=mh.getBoundingClientRect(),w=r.width,h=r.height,a=box(h1),b=box(ds),wide=w>=760;let cx,cy,R;
if(wide){R=Math.min(h*num('rh',.5),w*num('rw',.34));cx=w*num('cx',.74);cy=h*num('cy',.63)}
else{R=w*.7;cx=w*.6;cy=Math.max(b.bottom-r.top+R*.78+34,h*.68)}
return{w,h,cx,cy,R,lw:Math.max(.9,Math.min(1.4,w*.00078)),dot:Math.max(5.5,Math.min(9,w*.0055))}}
function draw(ph,rev){const s=S,d=c.width/s.w,x=c.getContext('2d'),y=g.getContext('2d');
for(const[o,k,lw,m]of[[x,d,s.lw*d,1],[y,G,1,1.5]]){o.clearRect(0,0,o.canvas.width,o.canvas.height);
const gr=o.createRadialGradient(s.cx*k,s.cy*k,0,s.cx*k,s.cy*k,s.R*k);gr.addColorStop(0,'rgba(237,235,228,.82)');gr.addColorStop(num('f0',.62),'rgba(237,235,228,.82)');gr.addColorStop(1,'rgba(237,235,228,0)');
o.strokeStyle=gr;o.lineWidth=lw;o.lineJoin='miter';
const kin=Math.ceil(Math.log(1.2/s.R)/Math.log(Q)),kout=-Math.ceil(Math.log(1.45)/Math.log(1/Q))-1;
for(let i=kout;i<=kin;i++){const e=i-ph,rho=s.R*Math.pow(Q,e);if(rho>rev)continue;const a=DIR*e*TH+Math.PI/4;
let al=Math.min(1,rho*(1-Q)/num('sp',2.4));if(rev<1e8)al*=Math.min(1,(rev-rho)/(rev*.18));if(al<=.01)continue;o.globalAlpha=al;o.beginPath();
for(let j=0;j<4;j++){const u=a+j*Math.PI/2,px=(s.cx+rho*Math.cos(u))*k,py=(s.cy+rho*Math.sin(u))*k;j?o.lineTo(px,py):o.moveTo(px,py)}o.closePath();o.stroke()}
o.globalAlpha=1;o.fillStyle='#FF3B30';o.beginPath();o.arc(s.cx*k,s.cy*k,s.dot*k*m,0,6.2832);o.fill()}}
function size(){S=geo();const d=Math.min(window.devicePixelRatio||1,2.5);c.width=Math.round(S.w*d);c.height=Math.round(S.h*d);g.width=Math.round(S.w*G);g.height=Math.round(S.h*G)}
function loop(t){if(!t0)t0=t;const e=t-t0,p=Math.min(1,e/2600);draw((e/T)%1,p<1?S.R*1.5*(1-Math.pow(1-p,2.2)):1e9);if(on)raf=requestAnimationFrame(loop)}
let st=0;const go=()=>{if(st++)return;size();if(rm)draw(num('ph',0),1e9);else raf=requestAnimationFrame(loop)};(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(go);setTimeout(go,1500);
let tm=0;addEventListener('resize',()=>{clearTimeout(tm);tm=setTimeout(()=>{if(!S)return;size();if(rm)draw(0,1e9)},160)});
if(!rm&&'IntersectionObserver'in window)new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!on){on=true;raf=requestAnimationFrame(loop)}else if(!v){on=false;cancelAnimationFrame(raf)}}).observe(mh)}}
