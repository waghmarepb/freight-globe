/* Scroll/canvas engine for the Navixpress landing page — ported 1:1 from the original inline script.
   Call initFreightScene() after the markup has mounted; it returns a cleanup function. */
import landDots from '../data/landDots.json';
import { CONTAINER_BOXES, CONTAINER_FIRST, CONTAINER_FPS } from '../data/containerTrack.js';

export function initFreightScene(){
let alive=true, rafId=0;
const observers=[], timers=[];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const root=document.documentElement, RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const REC=/[?&]rec=1/.test(location.search);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const gwrap=$('#gwrap'), copy=$('#copy'), hero=$('.hero'), hwrap=$('#hwrap'), hz=$('#hz'), cv=$('#globe'), gx=cv.getContext('2d');
let G={ox:0,oy:0,s:1,w:0,h:0,dpr:1,label:12.5}, hwrapH=0, heroE=1, stickyMode=false;
const track=$('#services'), scene=$('#scene'), video=$('#clip'), giant=$('#giant'), strip=$('#strip'), cards=$$('.card'), kmh=$('#kmh');
const cbrand=$('#cbrand'), cbW=cbrand?.querySelector('.cb-w'), cbC=cbrand?.querySelector('.cb-c');
const HAS_RVFC='requestVideoFrameCallback' in HTMLVideoElement.prototype;
let VB={l:0,t:0,w:0,h:0}, brandOn=false, brandT=0, grid=false;
const A=2.4; let B=1, vw=0, vh=0, phone=false, H=0, edge=0, stripW=0, giantW=0, trackTop=0;

/* ---------- layout ---------- */
function sizeCanvas(){
  G.w=gwrap.clientWidth; G.h=gwrap.clientHeight; G.dpr=Math.min(devicePixelRatio||1,2);
  cv.width=Math.round(G.w*G.dpr); cv.height=Math.round(G.h*G.dpr);
}
function layout(){
  vw=document.documentElement.clientWidth; vh=document.documentElement.clientHeight;
  const port = vw<=vh, land = !port && vh<500;
  phone = port;
  const hp = port || land || vw<768;
  root.classList.toggle("m-port",port); root.classList.toggle("m-land",land); root.classList.toggle("m-hp",hp);
  // hero
  if(!phone){
    const short = vh<520;
    const uc = Math.min(vw/1440, short?Math.max(vh/900,.6):vh/900);
    root.style.setProperty('--uc',uc+'px');
    const fh=900*uc; $('#hf').style.top = Math.max(0,(vh-fh)/2)+'px';
    hero.style.height = short ? Math.max(vh,fh,copy.offsetTop+copy.offsetHeight+28)+'px' : '';
    const hh = short ? hero.offsetHeight : vh;
    const uv = Math.max(vw/1440, hh/900);          // mockup frame (1440x900) covers the hero, anchored right
    root.classList.toggle('sticky', !short);
    gwrap.style.cssText='position:absolute;inset:0';
    G.ox = vw - 1440*uv; G.oy = Math.min(0,(hh-900*uv)/2); G.s = uv; G.label = 12.5*uv;
    root.style.setProperty('--us',(vw/1440)+'px');
  } else {
    root.classList.remove('sticky');
    hero.style.height=''; $('#hf').style.top='';
    gwrap.style.cssText='';
    root.style.setProperty('--gh', (vw*0.98)+'px');
    const up = vw*1.25/800;                         // globe (r=400 frame units) ~1.25x the screen width
    G.ox = vw - 1440*up; G.oy = 16 - 130*up; G.s = up; G.label = Math.max(9.5, 12.5*up);
  }
  sizeCanvas();
  // handling
  const u = land ? vh/430 : hp ? Math.min(vw/430,1.4) : Math.min(vw/1440, vh/960);
  root.style.setProperty('--u',u+'px');
  let W,Hc,L,T;
  if(!hp){ const s=Math.max(vw/1920,vh/1080); W=1920*s; Hc=1080*s; L=(vw-W)/2; T=(vh-Hc)/2; }
  else { W=1.55*vw; Hc=W*1080/1920; L=vw/2-0.40*W; T=0.36*vh-0.448*Hc; }
  Object.assign(video.style,{width:W+'px',height:Hc+'px',left:L+'px',top:T+'px'});
  H=Hc; edge=T+0.448*Hc;
  VB={l:L,t:T,w:W,h:Hc};
  brandOn = vw>900;            // box data is measured on the desktop clip; the phone clip is a different file
  placeBrand(brandT);
  scene.style.setProperty('--edge-px',edge+'px');
  scene.style.setProperty('--line',(T+0.9*Hc)+'px');
  const want = vw<=900 ? 'b3718419-7a0a-478d-bfb0-0ff8bef7f3f7' : '409763c0-95f4-49d3-a601-dc564d55072b';
  const src = vw<=900 ? 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/'+want+'.mp4' : '/assets/'+want+'.mp4';
  if(!video.src.includes(want)){ video.src=src; video.load(); }
  // desktop/tablet: all services on one screen (no sideways strip); phones keep the sideways strip
  grid = !hp;
  root.classList.toggle('svc-grid',grid);
  giant.style.fontSize='';
  stripW = strip.scrollWidth; giantW = giant.scrollWidth;
  if(grid){
    const fs0=parseFloat(getComputedStyle(giant).fontSize), k=Math.min(1,0.94*vw/giantW), fs=fs0*k;
    giant.style.fontSize=fs+'px'; scene.style.setProperty('--gfs',fs+'px');
    giant.style.transform=`translate3d(${((vw-giantW*k)/2).toFixed(1)}px,0,0)`;
    strip.style.transform='';
    B = 0.8;                                   // a short hold so the services can be read before the next section
  } else {
    scene.style.removeProperty('--gfs');
    B = (stripW + 0.45*vw)/vw*1.1;
  }
  track.style.height = ((1+A+B)*vh)+'px';
  trackTop = track.getBoundingClientRect().top + scrollY;
  stickyMode = root.classList.contains('sticky');
  if(stickyMode){ hwrap.style.height=''; hwrapH = 1.65*vh; }
  else { hwrapH = Math.max(1.65*vh, hero.offsetHeight + 0.12*vh); hwrap.style.height = hwrapH+'px'; }
  trackTop = track.getBoundingClientRect().top + scrollY;
}

/* ---------- container branding: sits on the 40 ft container once it has turned side-on ---------- */
function placeBrand(t){
  brandT=t;
  const f=Math.floor(t*CONTAINER_FPS+0.02)-CONTAINER_FIRST;
  if(!cbrand || !cbW || !cbC || !brandOn || f<0 || !VB.w){ if(cbrand) cbrand.style.opacity=0; return; }
  const b=CONTAINER_BOXES[Math.min(f,CONTAINER_BOXES.length-1)];
  const x=VB.l+b[0]*VB.w, y=VB.t+b[1]*VB.h;
  cbrand.style.width=((b[2]-b[0])*VB.w).toFixed(1)+'px';
  cbrand.style.height=((b[3]-b[1])*VB.h).toFixed(1)+'px';
  cbrand.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
  cbrand.style.opacity=clamp((f+1)/4).toFixed(2);          // fades in as the container finishes turning
  cbW.style.opacity=((1-clamp((b[4]-0.3)/0.3))*0.94).toFixed(2);   // white paint on the navy container
  cbC.style.opacity=clamp((b[4]-0.35)/0.3).toFixed(2);              // full-colour logo once it turns grey
}
let rvfcId=0;
if(HAS_RVFC){                                                // follow the frame actually on screen
  const onVF=(now,meta)=>{ if(!alive) return; placeBrand(meta.mediaTime); rvfcId=video.requestVideoFrameCallback(onVF); };
  rvfcId=video.requestVideoFrameCallback(onVF);
}

/* ---------- handling scrub ---------- */
let cur=0, seeking=false, lastY=scrollY, lastT=performance.now(), spd=0, recSpeed=null;
const onSeeking=()=>seeking=true, onSeeked=()=>{seeking=false;};
video.addEventListener('seeking',onSeeking);
video.addEventListener('seeked',onSeeked);
function scrub(y){
  const local=y-trackTop;
  const q=clamp(local/(A*vh));
  const dur=video.duration||4.04;
  const target=q*(dur-1/48);
  cur += (target-cur)*0.2;
  if(REC) cur=target;
  if(video.readyState>=1 && !seeking && Math.abs(video.currentTime-cur)>1/60){ try{video.currentTime=cur;}catch(e){} }
  if(!HAS_RVFC || REC) placeBrand(REC?cur:video.currentTime);
  scene.style.setProperty('--ph', q>=0.94?1:0);
  if(grid){                                   // one screen: cards light up left to right as the clip ends
    const p=clamp((local-(A-0.15)*vh)/(0.6*vh));
    cards.forEach((c,i)=>c.style.setProperty('--s',(-40+180*clamp(p*1.4-i*0.06)).toFixed(2)+'%'));
    return cur;
  }
  const r=clamp((local-A*vh)/(B*vh));
  strip.style.transform=`translate3d(${vw - r*(stripW+0.45*vw)}px,0,0)`;
  giant.style.transform=`translate3d(${vw - r*(giantW+vw)}px,0,0)`;
  for(const c of cards){
    const left=c.getBoundingClientRect().left;
    const s=clamp((0.98-left/vw)/0.3,-0.4,1.6)*100;
    c.style.setProperty('--s',s.toFixed(2)+'%');
  }
  return cur;
}

/* ---------- hero scroll: the horizon band rises over the hero, the globe fades under it, the headline glitches out ---------- */
const hlLines=$$('.hl .ln'), hfNav=$$('.site-bar .logo,.hnav a');
/* Measured from the reel (30 fps, normalised to the screen height):
   - the glow's inner edge rises 1:1 with scroll from the bottom of the screen; it is an ellipse
     anchored above the top, sagging ~6% lower in the middle than at +-30% of the width;
   - inner edge -> blue peak ~17% of the screen, peak -> full white ~30% (white starts 0.47 below the edge);
   - the next section begins where the white starts and keeps scrolling 1:1;
   - the edge decelerates and stops with the peak ~14% below the top, then the glow fades out
     over ~0.4 screens of further scroll while the next section scrolls up under it. */
const HZ_STOPS=[[0,'rgba(255,255,255,0)'],[.985,'rgba(238,242,255,0)'],[1,'rgba(214,224,255,.6)'],[1.06,'#9fb2ff'],[1.14,'#5a80ff'],
  [1.236,'#2f63ff'],[1.32,'#5a80ff'],[1.42,'#a9bcff'],[1.53,'#dfe6ff'],[1.65,'#ffffff']];
function horizon(e,o){
  if(o<=0.002 || e>1.04){ hz.style.display='none'; return; }
  const Rx=Math.max(0.75*vw, 0.9*vh), Ry=0.72*vh, cy=e*vh-Ry;   // wider on tall screens so the arch keeps the reel's gentle sag
  // a radial-gradient's stops run along the ellipse ray; express them as px of the horizontal radius
  const st=HZ_STOPS.map(([r,c])=>`${c} ${(r*Rx).toFixed(1)}px`).join(',');
  hz.style.display='block'; hz.style.opacity=o.toFixed(3);
  hz.style.background=`radial-gradient(${Rx.toFixed(1)}px ${Ry.toFixed(1)}px at 50% ${cy.toFixed(1)}px,${st})`;
}
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function heroScroll(y){
  // e = inner edge of the glow in screen heights from the top (1 = bottom of the screen)
  const e = (hwrapH - y)/vh - 0.47;                   // next section starts where the white starts (edge + 0.47)
  heroE = e;
  const ee = e>0.12 ? e : -0.03 + 0.15*Math.exp((e-0.12)/0.15);   // decelerate into the stop
  horizon(ee, 1 - ease(clamp((-0.12 - e)/0.4)));
  if(stickyMode) hero.style.visibility = e < -0.06 ? 'hidden' : '';
  const k = clamp((0.95 - e)/0.42);                   // headline exit (gone by mid-screen, as in the reel)
  copy.style.opacity = (1-k).toFixed(3);
  copy.style.transform = `translate3d(0,${(-k*5).toFixed(2)}vh,0)`;
  if(!entering){
    const j = k>0 && k<1 ? (((Math.floor(k*16)*9301+49297)%233280)/233280-.5) : 0;   // stepped jitter like the reference's slice glitch
    hlLines.forEach((el,i)=>{
      const o = j*(i%2?-1:1)*0.09*(k>0?1:0);
      el.style.transform = k>0 ? `translateX(${o.toFixed(3)}em)` : '';
      el.style.textShadow = k>0 ? `${(-o*1.6).toFixed(3)}em 0 0 rgba(47,99,255,${(.7*k+.15).toFixed(2)}),${(o*.8).toFixed(3)}em 0 0 rgba(17,17,17,.25)` : '';
      el.style.clipPath = k>0 ? `inset(0 ${(k*k*100).toFixed(1)}% 0 0)` : '';
    });
  }
  cv.style.opacity = (0.45 + 0.55*clamp(e/0.7)).toFixed(3);          // the globe dims slightly but stays until covered
  hfNav.forEach(el=>el.style.opacity=(1-clamp((0.85-e)/0.4)).toFixed(3));
}

/* ---------- 3D dotted globe (orthographic, real rotation) ---------- */
const D2R=Math.PI/180;
const DOTS=(()=>{const a=landDots, n=a.length/2, v=new Float32Array(n*3);
  for(let i=0;i<n;i++){const lo=a[2*i]/10*D2R, la=a[2*i+1]/10*D2R, c=Math.cos(la); v[3*i]=c*Math.sin(lo); v[3*i+1]=Math.sin(la); v[3*i+2]=c*Math.cos(lo);} return v;})();
const vec=(la,lo)=>{la*=D2R;lo*=D2R;const c=Math.cos(la);return [c*Math.sin(lo),Math.sin(la),c*Math.cos(lo)];};
const CITIES=[{n:'ROTTERDAM',v:vec(51.92,4.48)},{n:'LAGOS',v:vec(6.45,3.39)},{n:'SANTOS',v:vec(-23.96,-46.33)}];
const ARCS=[[0,2],[0,1],[1,2]].map(([a,b])=>{const A=CITIES[a].v,B=CITIES[b].v,w=Math.acos(A[0]*B[0]+A[1]*B[1]+A[2]*B[2]),pts=[];
  for(let i=0;i<=56;i++){const t=i/56,s1=Math.sin((1-t)*w)/Math.sin(w),s2=Math.sin(t*w)/Math.sin(w),h=1+(0.07+0.42*w/Math.PI)*Math.sin(Math.PI*t);
    pts.push([(A[0]*s1+B[0]*s2)*h,(A[1]*s1+B[1]*s2)*h,(A[2]*s1+B[2]*s2)*h]);} return pts;});
const GLOBE={cx:1166,cy:530,r:400,tilt:9*D2R,lon0:-10*D2R,rate:2.4*D2R};
let t0Globe=performance.now(), entering=true;
function rot(x,y,z,cl,sl,ct,st){const x1=x*cl-z*sl, z1=z*cl+x*sl; return [x1, y*ct-z1*st, y*st+z1*ct];}
function drawGlobe(now){
  if(!G.w) return;
  const t=(now-t0Globe)/1000, intro=RM?1:clamp(t/1.1), ie=1-Math.pow(1-intro,3);
  const lon0=GLOBE.lon0 - (RM?0:t*GLOBE.rate), cl=Math.cos(lon0), sl=Math.sin(lon0), ct=Math.cos(GLOBE.tilt), st=Math.sin(GLOBE.tilt);
  const s=G.s, cx=G.ox+GLOBE.cx*s, cy=G.oy+GLOBE.cy*s, R=GLOBE.r*s;
  const g=gx; g.setTransform(G.dpr,0,0,G.dpr,0,0); g.clearRect(0,0,G.w,G.h); g.globalAlpha=ie;
  // soft periwinkle haze + cobalt rim glow, strongest bottom-left (as in the mockup)
  let gr=g.createRadialGradient(cx-.05*R,cy+.08*R,R*.9,cx-.05*R,cy+.08*R,R*1.5);
  gr.addColorStop(0,'rgba(47,99,255,.55)');gr.addColorStop(.12,'rgba(90,128,255,.32)');gr.addColorStop(.4,'rgba(169,188,255,.16)');gr.addColorStop(1,'rgba(238,242,255,0)');
  g.fillStyle=gr; g.fillRect(0,0,G.w,G.h);
  // sphere body
  gr=g.createRadialGradient(cx+.3*R,cy-.42*R,R*.05,cx+.1*R,cy-.15*R,R*1.25);
  gr.addColorStop(0,'#ffffff');gr.addColorStop(.55,'#f6f8ff');gr.addColorStop(.85,'#e8eeff');gr.addColorStop(1,'#d5dfff');
  g.beginPath(); g.arc(cx,cy,R,0,Math.PI*2); g.fillStyle=gr; g.fill();
  g.save(); g.clip();
  gr=g.createRadialGradient(cx,cy,R*.8,cx,cy,R);
  gr.addColorStop(0,'rgba(47,99,255,0)');gr.addColorStop(.75,'rgba(47,99,255,.10)');gr.addColorStop(1,'rgba(47,99,255,.42)');
  g.fillStyle=gr; g.fillRect(cx-R,cy-R,2*R,2*R);
  gr=g.createLinearGradient(cx-.8*R,cy+.8*R,cx+.2*R,cy-.2*R);
  gr.addColorStop(0,'rgba(47,99,255,.30)');gr.addColorStop(1,'rgba(47,99,255,0)');
  g.fillStyle=gr; g.fillRect(cx-R,cy-R,2*R,2*R);
  // land dots, depth-shaded and foreshortened toward the limb
  const B=[[],[],[],[],[]], dr=Math.max(.9,1.75*s);
  for(let i=0;i<DOTS.length;i+=3){
    const p=rot(DOTS[i],DOTS[i+1],DOTS[i+2],cl,sl,ct,st); if(p[2]<=0.02) continue;
    B[Math.min(4,Math.floor(p[2]*5.5))].push(cx+R*p[0], cy-R*p[1], dr*(.5+.5*Math.sqrt(p[2])));
  }
  g.fillStyle='#111';
  B.forEach((b,k)=>{ if(!b.length) return; g.globalAlpha=ie*(.22+k*.19); g.beginPath();
    for(let i=0;i<b.length;i+=3){ g.moveTo(b[i]+b[i+2],b[i+1]); g.arc(b[i],b[i+1],b[i+2],0,Math.PI*2);} g.fill(); });
  g.restore(); g.globalAlpha=ie;
  // crisp rim: white highlight top-right, cobalt line elsewhere
  g.lineWidth=Math.max(1,1.4*s);
  g.beginPath(); g.arc(cx,cy,R,0,Math.PI*2); g.strokeStyle='rgba(47,99,255,.38)'; g.stroke();
  g.beginPath(); g.arc(cx,cy,R-.8,-2.4,-.3); g.strokeStyle='rgba(255,255,255,.9)'; g.stroke();
  // route arcs (draw in after load), clipped to the visible hemisphere
  g.lineWidth=Math.max(1,1.15*s); g.strokeStyle='rgba(47,99,255,.8)';
  ARCS.forEach((pts,ai)=>{
    const pr=RM?1:clamp((t-1.0-ai*.18)/1.1), n=Math.floor(pr*(pts.length-1)); if(n<1) return;
    g.beginPath(); let pen=false;
    for(let i=0;i<=n;i++){const p=rot(pts[i][0],pts[i][1],pts[i][2],cl,sl,ct,st), vis=p[2]>0||p[0]*p[0]+p[1]*p[1]>1;
      if(!vis){pen=false;continue;} const X=cx+R*p[0],Y=cy-R*p[1]; if(pen) g.lineTo(X,Y); else g.moveTo(X,Y); pen=true;}
    g.stroke();
  });
  // city pins + mono labels
  g.font=`500 ${G.label}px "JetBrains Mono", monospace`; g.textAlign='center'; g.textBaseline='alphabetic';
  if('letterSpacing' in g) g.letterSpacing=(G.label*.05).toFixed(2)+'px';
  CITIES.forEach((c,i)=>{
    const p=rot(c.v[0],c.v[1],c.v[2],cl,sl,ct,st), a=clamp(p[2]*5)*(RM?1:clamp((t-.8-i*.16)/.6)); if(a<=0) return;
    const X=cx+R*p[0], Y=cy-R*p[1], pr=Math.max(3,4.6*s);
    g.globalAlpha=ie*a;
    g.beginPath(); g.arc(X,Y,pr,0,Math.PI*2); g.fillStyle='#2f63ff'; g.fill(); g.lineWidth=1.5; g.strokeStyle='#fff'; g.stroke();
    g.fillStyle='#111'; g.fillText(c.n, X, Y-pr-G.label*.55);
  });
  g.globalAlpha=1;
}

function frame(now){
  const y=scrollY, dt=Math.max(1,now-lastT);
  const inst=Math.abs(y-lastY)/dt*1000/32;
  spd += (inst-spd)*0.1; lastY=y; lastT=now;
  const v = recSpeed!=null ? recSpeed : spd;
  kmh.textContent=String(Math.min(99,Math.round(v))).padStart(2,'0');
  heroScroll(y);
  if(heroE > -0.1) drawGlobe(now);
  scrub(y);
  if(!REC && alive) rafId=requestAnimationFrame(frame);
}

/* ---------- glitch double-exposure reveal ---------- */
function glitch(el,delay){
  return el.animate([
    {opacity:0,clipPath:'inset(0 100% 0 0)',transform:'translateX(-.05em)',textShadow:'-.12em 0 0 rgba(47,99,255,.8),.07em 0 0 rgba(17,17,17,.25)'},
    {opacity:1,clipPath:'inset(0 38% 0 0)',transform:'translateX(.035em)',textShadow:'.09em 0 0 rgba(47,99,255,.65),-.05em 0 0 rgba(17,17,17,.3)',offset:.3},
    {opacity:.8,clipPath:'inset(0 0 0 0)',transform:'translateX(-.018em)',textShadow:'-.045em 0 0 rgba(47,99,255,.55),.025em 0 0 rgba(17,17,17,.2)',offset:.55},
    {opacity:1,clipPath:'inset(0 0 0 0)',transform:'translateX(.008em)',textShadow:'.015em 0 0 rgba(47,99,255,.35),0 0 0 rgba(17,17,17,0)',offset:.78},
    {opacity:1,clipPath:'inset(0 0 0 0)',transform:'none',textShadow:'0 0 0 rgba(47,99,255,0),0 0 0 rgba(17,17,17,0)'}
  ],{duration:900,delay,easing:'steps(14,end)',fill:'backwards'});
}
const fadeUp=(el,delay,d=800,dy=14)=>{const a=el.animate([{opacity:0,transform:`translateY(${dy}px)`},{opacity:1,transform:'none'}],{duration:d,delay,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'});a.onfinish=()=>el.classList.remove('ent');return a;};

function entrance(){
  t0Globe=performance.now();
  if(RM){root.classList.add('anim-done');entering=false;return;}
  cv.classList.remove('ent');
  $$('.site-bar .logo,.hnav a').forEach((el,i)=>fadeUp(el,i*70,700,8));
  fadeUp($('.over'),150,700,10);
  const last=hlLines.map((el,i)=>{const a=glitch(el,260+i*130); a.onfinish=()=>el.classList.remove('ent'); return a;}).pop();
  last.finished.then(()=>{entering=false;});
  fadeUp($('.lede'),900); fadeUp($('.btns'),1040);
  timers.push(setTimeout(()=>{root.classList.add('anim-done');entering=false;hlLines.forEach(el=>el.classList.remove('ent'));},4000));
}

/* ---------- stats reveal ---------- */
const fmt=(v,f)=>f==='k'?Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g,' '):f==='d1'?v.toFixed(1):String(Math.round(v));
const statsParts={
  top(){
    $('.stats .ph').animate([{clipPath:'inset(100% 0 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:1100,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'});
    $('.stats .ph i').animate([{transform:'scale(1.12)'},{transform:'scale(1)'}],{duration:1600,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
    fadeUp($('.stats .intro'),250,900);
  },
  big(){ $$('.stats .big .ln').forEach((el,i)=>glitch(el,i*130)); },
  // one stat at a time as it scrolls in: fade up, the number glitches in (double exposure, as in the reel) and counts up
  num(li,i){
    const n=li.querySelector('.n'), f=n.dataset.fmt, suf=n.dataset.suf||'', to=+n.dataset.to, d=1600, t0=performance.now();
    fadeUp(li,0,700,12); glitch(n,60);
    if(i>0) li.animate([{'--hl':0},{'--hl':1}],{duration:900,delay:60,easing:'cubic-bezier(.7,0,.2,1)',fill:'both'});
    if(f==='raw') return;
    const tick=now=>{const k=clamp((now-t0)/d), e=1-Math.pow(1-k,3); n.textContent=fmt(to*e,f)+suf; if(k<1 && alive) requestAnimationFrame(tick);};
    requestAnimationFrame(tick);
  }
};
if(window.CSS&&CSS.registerProperty){try{CSS.registerProperty({name:'--hl',syntax:'<number>',inherits:false,initialValue:'1'});}catch(e){}}
if(!RM){
  $$('.stats .nums .n').forEach(n=>{ if(n.dataset.fmt!=='raw') n.textContent=fmt(0,n.dataset.fmt)+n.dataset.suf; });
  $$('.stats .nums li').forEach((li,i)=>{
    li.style.opacity=0;
    const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();li.style.opacity='';statsParts.num(li,i);}},{threshold:0,rootMargin:'0px 0px -15% 0px'});
    io.observe(li); observers.push(io);
  });
  // each group reveals once its top passes 85% of the viewport (works for the tall stacked phone layout too)
  [['top',['.stats .ph','.stats .intro'],'.stats .ph'],['big',['.stats .big .ln'],'.stats .big']].forEach(([k,sels,trig])=>{
    const els=sels.flatMap(s=>$$(s)); els.forEach(el=>el.style.opacity=0);
    const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();els.forEach(el=>el.style.opacity='');statsParts[k]();}},{threshold:0,rootMargin:'0px 0px -15% 0px'});
    io.observe($(trig)); observers.push(io);
  });
}

/* ---------- recorder hooks ---------- */
if(REC){
  window.__recTime=(vid,t)=>{ // t in s; drives the handling section like the original 11 s timeline
    const k = t<0.44?0 : t>10.56?1 : (t-0.44)/10.12;
    const e = cubic(.4,.05,.55,.95,k);
    const max = trackTop + (A+B)*vh;
    const y = trackTop + e*(max-trackTop);
    const prev=scrollY; scrollTo(0,y); recSpeed=Math.min(99,Math.abs(y-prev)*60/32);
    kmh.textContent=String(Math.round(recSpeed)).padStart(2,'0');
    heroScroll(y); drawGlobe(performance.now()); return scrub(y);
  };
}
function cubic(x1,y1,x2,y2,x){let a=0,b=1,t=x;for(let i=0;i<30;i++){t=(a+b)/2;const xt=3*(1-t)*(1-t)*t*x1+3*(1-t)*t*t*x2+t*t*t;if(xt<x)a=t;else b=t;}return 3*(1-t)*(1-t)*t*y1+3*(1-t)*t*t*y2+t*t*t;}

addEventListener('resize',layout);
document.fonts.ready.then(()=>{ if(alive) layout(); });
layout();
entrance();
rafId=requestAnimationFrame(frame);

/* ---------- teardown (React unmount / HMR) ---------- */
return ()=>{
  alive=false;
  cancelAnimationFrame(rafId);
  removeEventListener('resize',layout);
  video.removeEventListener('seeking',onSeeking);
  video.removeEventListener('seeked',onSeeked);
  if(HAS_RVFC && rvfcId) video.cancelVideoFrameCallback(rvfcId);
  if(cbrand) cbrand.style.opacity=0;
  observers.forEach(o=>o.disconnect());
  timers.forEach(clearTimeout);
  root.classList.remove('sticky','m-port','m-land','m-hp','anim-done','svc-grid');
  if(REC) delete window.__recTime;
};
}
