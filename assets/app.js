/* ============================================================
   MATHEN V6 — shared behaviors (page-guarded)
============================================================ */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile=matchMedia('(max-width:1020px)').matches;
const fmt=n=>n.toLocaleString('en-US');
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

/* ---------- nav (injected) ---------- */
const NAV_LINKS=[
  ['platform.html','Platform'],
  ['how-it-works.html','How It Works'],
  ['carbon-removal.html','Carbon Removal'],
  ['biodiversity.html','Biodiversity'],
  ['technology.html','Technology'],
  ['customers.html','Customers'],
];
(function buildNav(){
  const here=location.pathname.split('/').pop()||'index.html';
  const nav=document.createElement('header');
  nav.className='nav';nav.id='nav';
  nav.innerHTML=`<div class="nav-pill">
    <a href="index.html" class="brand"><span class="brand-dot" aria-hidden="true"></span>Mathen</a>
    <nav class="nav-links" id="navLinks" aria-label="Main navigation">
      ${NAV_LINKS.map(([h,l])=>`<a class="link${h===here?' active':''}" href="${h}">${l}</a>`).join('')}
      <a class="btn btn-primary btn-sm" href="contact.html">Get Started</a>
    </nav>
    <button class="menu-btn" id="menuBtn" aria-label="Toggle menu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>`;
  document.body.prepend(nav);
  const prog=document.createElement('div');prog.id='progress';document.body.prepend(prog);
  const menuBtn=$('#menuBtn'),navLinks=$('#navLinks');
  menuBtn.addEventListener('click',()=>{
    const open=navLinks.classList.toggle('open');
    menuBtn.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',open);
  });
})();

/* ---------- footer (injected) ---------- */
(function buildFooter(){
  const f=document.createElement('footer');
  f.innerHTML=`<div class="foot-mark" aria-hidden="true">Mathen</div>
  <div class="foot-bar"><div class="foot-grid">
    <div><a href="index.html" class="brand"><span class="brand-dot"></span>Mathen</a>
      <p>Carbon removal made simple. Net-positive solutions for a sustainable future.</p></div>
    <div class="foot-col"><small>Product</small>
      <a href="platform.html">Platform</a><a href="how-it-works.html">How It Works</a><a href="technology.html">Technology</a></div>
    <div class="foot-col"><small>Impact</small>
      <a href="carbon-removal.html">Carbon Removal</a><a href="biodiversity.html">Biodiversity</a><a href="customers.html">Customers</a></div>
    <div class="foot-col"><small>Company</small>
      <a href="about.html">About</a><a href="resources.html">Resources</a><a href="contact.html">Contact</a></div>
  </div>
  <div class="foot-inner">
    <span class="copyright">© 2026 Mathen. All rights reserved.</span>
    <span class="copyright">Technology inspired by nature.</span>
  </div></div>`;
  document.body.appendChild(f);
})();

/* ---------- scroll orchestrator ---------- */
let ticking=false;
function onScroll(){
  if(ticking)return;ticking=true;
  requestAnimationFrame(()=>{
    const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
    const prog=$('#progress'),nav=$('#nav');
    if(prog)prog.style.width=(max>0?y/max*100:0)+'%';
    if(nav)nav.classList.toggle('scrolled',y>10);
    stageTilt(y);pinUpdate();chartScroll();visionReveal();threadUpdate();
    ticking=false;
  });
}
addEventListener('scroll',onScroll,{passive:true});

/* ---------- reveals ---------- */
const io=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('in');
    if(e.target.hasAttribute('data-stagger'))[...e.target.children].forEach((c,i)=>c.style.transitionDelay=(i*.12)+'s');
    io.unobserve(e.target);
  });
},{threshold:.16});
$$('.rv,[data-stagger]').forEach(el=>io.observe(el));

/* ---------- marquee ---------- */
const mt=$('#marqueeTrack');if(mt)mt.innerHTML+=mt.innerHTML;

/* ---------- home hero ---------- */
const homeHero=$('.home-hero');
if(homeHero){
  addEventListener('load',()=>{if(!window.__veilActive)homeHero.classList.add('loaded')});
  setTimeout(()=>{if(!window.__veilActive)homeHero.classList.add('loaded')},700);
  /* particle field */
  const cv=$('#field');
  if(cv){
    const ctx=cv.getContext('2d');let pts=[],W,H;
    const init=()=>{
      W=cv.width=cv.offsetWidth*devicePixelRatio;H=cv.height=cv.offsetHeight*devicePixelRatio;
      pts=[];const n=Math.min(60,Math.floor(cv.offsetWidth/22));
      for(let i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*2.2+1)*devicePixelRatio,
        vy:(Math.random()*.25+.08)*devicePixelRatio,vx:(Math.random()-.5)*.12*devicePixelRatio,
        o:Math.random()*.28+.08,hue:Math.random()>.5});
    };
    const draw=()=>{
      ctx.clearRect(0,0,W,H);
      for(const p of pts){
        p.y+=p.vy;p.x+=p.vx;
        if(p.y>H+10){p.y=-10;p.x=Math.random()*W}
        if(p.x<-10)p.x=W+10;if(p.x>W+10)p.x=-10;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);
        ctx.fillStyle=p.hue?`hsl(168 35% 42% / ${p.o})`:`hsl(150 28% 45% / ${p.o})`;ctx.fill();
      }
      if(!reduced)requestAnimationFrame(draw);
    };
    init();draw();addEventListener('resize',init);
  }
  /* hero dashboard bars + counter */
  const mbars=$('#mbars');
  if(mbars){
    const months=['J','F','M','A','M','J','J','A','S','O','N','D'];
    const vals=[42,55,48,62,58,70,66,74,68,80,76,88];
    months.forEach((m,i)=>{
      const d=document.createElement('div');d.className='mbar';
      d.innerHTML=`<b data-h="${vals[i]}%"></b><span>${m}</span>`;mbars.appendChild(d);
    });
    setTimeout(()=>{
      $$('.mbar b').forEach((b,i)=>setTimeout(()=>b.style.height=b.dataset.h,i*80));
      const dr=$('#dashRemoved');
      if(dr){
        if(reduced){dr.textContent='27.7 t';return}
        const t0=performance.now(),dur=1800,target=27.7;
        const tick=t=>{
          const p=Math.min((t-t0)/dur,1),e=1-Math.pow(1-p,3);
          dr.textContent=(target*e).toFixed(1)+' t';
          if(p<1)requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },1600);
  }
}
const stage=$('#heroStage');
function stageTilt(y){
  if(!stage||reduced)return;
  const p=Math.min(y/500,1);
  stage.style.transform=`rotateX(${8-8*p}deg)`;
}

/* ---------- counters ---------- */
const cio=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(!e.isIntersecting)return;cio.unobserve(e.target);
    const el=e.target,target=+el.dataset.count;
    if(reduced){el.textContent=fmt(target);return}
    const t0=performance.now(),dur=1500;
    const tick=t=>{
      const p=Math.min((t-t0)/dur,1),ez=1-Math.pow(1-p,3);
      el.textContent=fmt(Math.round(target*ez));
      if(p<1)requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
},{threshold:.5});
$$('[data-count]').forEach(el=>cio.observe(el));

/* ---------- pinned problem ---------- */
const pinSec=$('#problem');
let codaShown=false;
const beatData=[
  {v:38,label:'emitted / year',r:190,fill:'hsl(38 45% 97% / .07)',stroke:'hsl(38 45% 80%)'},
  {v:10,label:'must be removed / year',r:98,fill:'hsl(168 35% 42% / .3)',stroke:'hsl(150 40% 72%)'},
  {v:2,label:'removed today / year',r:44,fill:'hsl(8 60% 52% / .3)',stroke:'hsl(8 70% 68%)'}
];
function pinUpdate(){
  if(!pinSec)return;
  const pinCoda=$('#pinCoda'),pinGrid=$('#pinGrid');
  if(isMobile||reduced){if(pinCoda)pinCoda.classList.add('on');return}
  const beats=$$('#beats .beat');
  const r=pinSec.getBoundingClientRect();
  const total=r.height-innerHeight;
  const p=Math.min(Math.max(-r.top/total,0),1);
  const inCoda=p>.78;
  pinCoda.classList.toggle('on',inCoda);
  pinGrid.style.opacity=inCoda?0:1;pinGrid.style.transition='opacity .45s';
  if(inCoda&&!codaShown){
    codaShown=true;
    pinCoda.querySelectorAll('.bar').forEach(b=>b.style.width=b.dataset.w);
  }
  if(!inCoda){
    const bp=Math.min(p/.78,1);
    const seg=Math.min(Math.floor(bp*3),2);
    beats.forEach((b,i)=>b.classList.toggle('on',i===seg));
    const segP=Math.min(Math.max(bp*3-seg,0),1);
    const cur=beatData[seg],nxt=beatData[Math.min(seg+1,2)];
    const ez=segP<.55?0:(segP-.55)/.45;
    $('#vizDisc').setAttribute('r',cur.r+(nxt.r-cur.r)*ez);
    $('#vizDisc').style.fill=cur.fill;$('#vizDisc').style.stroke=cur.stroke;
    $('#vizValue').textContent=(seg===2?'~':'')+Math.round(cur.v+(nxt.v-cur.v)*ez)+' Gt';
    $('#vizLabel').textContent=cur.label;
  }
}
/* dust canvas */
const dcv=$('#dust');
if(dcv){
  const dctx=dcv.getContext('2d');let dpts=[],DW,DH;
  const init=()=>{
    DW=dcv.width=dcv.offsetWidth*devicePixelRatio;DH=dcv.height=dcv.offsetHeight*devicePixelRatio;
    dpts=[];for(let i=0;i<50;i++)dpts.push({x:Math.random()*DW,y:Math.random()*DH,
      r:(Math.random()*1.8+.6)*devicePixelRatio,vy:-(Math.random()*.2+.05)*devicePixelRatio,o:Math.random()*.3+.08});
  };
  const draw=()=>{
    dctx.clearRect(0,0,DW,DH);
    for(const p of dpts){
      p.y+=p.vy;
      if(p.y<-10){p.y=DH+10;p.x=Math.random()*DW}
      dctx.beginPath();dctx.arc(p.x,p.y,p.r,0,7);
      dctx.fillStyle=`hsl(150 40% 72% / ${p.o})`;dctx.fill();
    }
    if(!reduced)requestAnimationFrame(draw);
  };
  init();draw();addEventListener('resize',init);
}

/* ---------- console showcase ---------- */
const scSteps=$$('.sc-step');
if(scSteps.length){
  const screens=$$('.screen'),conNav=$('#conNav');
  const navLabels=['Measure','Match','Retire','Reports'];
  const setScreen=i=>{
    scSteps.forEach(s=>s.classList.toggle('on',+s.dataset.s===i));
    screens.forEach(s=>s.classList.toggle('on',+s.dataset.scr===i));
    if(conNav)conNav.innerHTML=navLabels.map((l,li)=>`<span class="${li===i?'on':''}">${li===i?'◉':'◌'} ${l}</span>`).join('');
    if(i===1)$$('.al-bar i').forEach(b=>b.style.width=b.dataset.w);
  };
  const stepIo=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting)setScreen(+e.target.dataset.s)});
  },{rootMargin:'-42% 0px -42% 0px'});
  scSteps.forEach(s=>stepIo.observe(s));
  setScreen(0);
}

/* ---------- kwh simulator ---------- */
const kwh=$('#kwh');
if(kwh){
  const GEF=0.05792;
  const upd=()=>{
    const v=+kwh.value,base=v*GEF/1000,total=base*1.1;
    $('#kwhOut').textContent=fmt(v)+' kWh';
    $('#baseOut').textContent=base.toFixed(1)+' tCO₂e';
    $('#totalOut').textContent=total.toFixed(1)+' tCO₂e';
    kwh.style.setProperty('--fill',((v-50000)/(2000000-50000)*100)+'%');
  };
  kwh.addEventListener('input',upd);upd();
}

/* ---------- split drag ---------- */
const splitFrame=$('#splitFrame');
if(splitFrame){
  const handle=$('#splitHandle');
  const setCut=pct=>{
    pct=Math.min(Math.max(pct,12),88);
    splitFrame.style.setProperty('--cut',pct+'%');
    handle.style.left=pct+'%';
    handle.setAttribute('aria-valuenow',Math.round(pct));
  };
  let dragging=false;
  handle.addEventListener('pointerdown',e=>{dragging=true;e.preventDefault()});
  addEventListener('pointermove',e=>{
    if(!dragging)return;
    const r=splitFrame.getBoundingClientRect();
    setCut((e.clientX-r.left)/r.width*100);
  });
  addEventListener('pointerup',()=>dragging=false);
  handle.addEventListener('keydown',e=>{
    const cur=parseFloat(getComputedStyle(splitFrame).getPropertyValue('--cut'))||55;
    if(e.key==='ArrowLeft'){setCut(cur-4);e.preventDefault()}
    if(e.key==='ArrowRight'){setCut(cur+4);e.preventDefault()}
  });
  new IntersectionObserver((es,ob)=>{
    es.forEach(e=>{
      if(!e.isIntersecting||reduced)return;
      ob.disconnect();let t=0;
      const iv=setInterval(()=>{
        t++;setCut(55+Math.sin(t/6)*9*Math.max(0,1-t/40));
        if(t>40)clearInterval(iv);
      },33);
    });
  },{threshold:.5}).observe(splitFrame);
  setCut(55);
}

/* ---------- thread ---------- */
const threadWrap=$('#threadWrap');
function threadUpdate(){
  if(!threadWrap||isMobile)return;
  const fill=$('#threadFill');
  const r=threadWrap.getBoundingClientRect();
  const p=Math.min(Math.max((innerHeight*.6-r.top)/r.height,0),1);
  fill.style.height=(p*100)+'%';
  $$('.tstep').forEach(s=>{
    const sr=s.getBoundingClientRect();
    s.classList.toggle('lit',sr.top+sr.height*.5<innerHeight*.62);
  });
}

/* ---------- chart ---------- */
const chart=$('#npChart');
let chartMax=0;
function chartScroll(){
  if(!chart)return;
  const clip=$('#chartClip');
  const r=chart.getBoundingClientRect();
  if(reduced){clip.setAttribute('width',830);return}
  let p=Math.min(Math.max((innerHeight*.92-r.top)/(r.height*1.05),0),1);
  chartMax=Math.max(chartMax,p);
  clip.setAttribute('width',830*(1-Math.pow(1-chartMax,2)));
}
const frame=$('#chartFrame');
if(frame){
  const scan=$('#scanline'),scanTip=$('#scanTip');
  frame.addEventListener('mousemove',e=>{
    const fr=frame.getBoundingClientRect();
    const svgX=(e.clientX-fr.left)/fr.width*900;
    if(svgX<70||svgX>880){scan.style.opacity=0;return}
    scan.style.opacity=1;scan.style.left=((svgX/900)*100)+'%';
    const year=Math.round(2010+(svgX-70)/810*90);
    const phase=year<2040?'Reduction era':year<2055?'Net zero crossing':'Net-negative — removal era';
    scanTip.textContent=year+' · '+phase;
  });
  frame.addEventListener('mouseleave',()=>scan.style.opacity=0);
}

/* ---------- horizontal rail ---------- */
const rail=$('#hrail');
if(rail){
  const pw=()=>rail.firstElementChild.offsetWidth+26;
  const prev=$('#railPrev'),next=$('#railNext');
  if(prev)prev.onclick=()=>rail.scrollBy({left:-pw(),behavior:'smooth'});
  if(next)next.onclick=()=>rail.scrollBy({left:pw(),behavior:'smooth'});
  let rdrag=null;
  rail.addEventListener('pointerdown',e=>{rdrag={x:e.clientX,s:rail.scrollLeft};rail.classList.add('dragging')});
  addEventListener('pointermove',e=>{if(rdrag)rail.scrollLeft=rdrag.s-(e.clientX-rdrag.x)});
  addEventListener('pointerup',()=>{rdrag=null;rail.classList.remove('dragging')});
}

/* ---------- parcel ---------- */
const parcelGrid=$('#parcelGrid');
if(parcelGrid){
  const pct=$('#parcelPct'),TOT=96,cells=[];
  for(let i=0;i<TOT;i++){
    const c=document.createElement('i');c.className='pcell';parcelGrid.appendChild(c);cells.push(c);
  }
  const markIdx=42;
  new IntersectionObserver((es,ob)=>{
    es.forEach(e=>{
      if(!e.isIntersecting)return;ob.disconnect();
      const order=[...cells.keys()].sort(()=>Math.random()-.5);
      let done=0;
      order.forEach((ci,oi)=>{
        setTimeout(()=>{
          if(ci===markIdx)cells[ci].classList.add('mark');
          else{cells[ci].classList.add('bloom');if(Math.random()>.6)cells[ci].classList.add('deepc')}
          done++;if(pct)pct.textContent=Math.round(done/TOT*100)+'% recovering';
        },reduced?0:oi*36);
      });
    });
  },{threshold:.35}).observe(parcelGrid);
}

/* ---------- certificate tilt ---------- */
const cert=$('#certTilt');
if(cert&&!reduced){
  cert.addEventListener('mousemove',e=>{
    const r=cert.getBoundingClientRect();
    const rx=((e.clientY-r.top)/r.height-.5)*-10,ry=((e.clientX-r.left)/r.width-.5)*12;
    cert.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  cert.addEventListener('mouseleave',()=>cert.style.transform='');
}

/* ---------- vision ---------- */
const vt=$('#visionTxt');
if(vt){
  const words=vt.textContent.trim().split(/\s+/);
  const em=new Set(['net','positive']);
  vt.innerHTML=words.map(w=>{
    const c=w.replace(/[^a-zA-Z]/g,'').toLowerCase();
    return `<span class="w${em.has(c)?' em':''}">${w}</span>`;
  }).join(' ');
}
function visionReveal(){
  if(!vt)return;
  const vws=vt.querySelectorAll('.w');
  const r=vt.getBoundingClientRect();
  if(r.top>innerHeight||r.bottom<0)return;
  const p=Math.min(Math.max((innerHeight*.82-r.top)/(r.height+innerHeight*.35),0),1);
  const lit=Math.floor(p*vws.length*1.4);
  vws.forEach((w,i)=>w.classList.toggle('lit',reduced||i<lit));
}

/* ---------- faq ---------- */
$$('.faq-q').forEach(btn=>{
  btn.addEventListener('click',()=>{
    const item=btn.parentElement,ans=item.querySelector('.faq-a'),open=item.classList.contains('open');
    $$('.faq-item.open').forEach(o=>{
      o.classList.remove('open');o.querySelector('.faq-a').style.maxHeight=null;
      o.querySelector('.faq-q').setAttribute('aria-expanded','false');
    });
    if(!open){
      item.classList.add('open');ans.style.maxHeight=ans.scrollHeight+'px';
      btn.setAttribute('aria-expanded','true');
    }
  });
});

/* ---------- form ---------- */
window.handleSubmit=function(e){
  e.preventDefault();
  const btn=e.target.querySelector('button[type=submit]');
  btn.innerHTML='Message Sent ✓';btn.style.background='hsl(var(--accent))';
  e.target.querySelectorAll('input,textarea').forEach(f=>f.value='');
  setTimeout(()=>{
    btn.innerHTML='Send Message <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>';
    btn.style.background='';
  },3200);
  return false;
};

onScroll();

/* ============================================================
   FLORA — the living Mathen logo (hand-built vector artwork)
============================================================ */
const FLORA=`
<svg class="flora" viewBox="0 0 1040 420" role="img" aria-label="Mathen floral logo" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <g id="bfl">
      <g fill="#5C86C5">
        <ellipse cx="0" cy="-19" rx="11" ry="17"/>
        <ellipse cx="0" cy="-19" rx="11" ry="17" transform="rotate(72)"/>
        <ellipse cx="0" cy="-19" rx="11" ry="17" transform="rotate(144)"/>
        <ellipse cx="0" cy="-19" rx="11" ry="17" transform="rotate(216)"/>
        <ellipse cx="0" cy="-19" rx="11" ry="17" transform="rotate(288)"/>
      </g>
      <g fill="#7FA3D8" opacity=".55">
        <ellipse cx="0" cy="-14" rx="6" ry="10"/>
        <ellipse cx="0" cy="-14" rx="6" ry="10" transform="rotate(144)"/>
        <ellipse cx="0" cy="-14" rx="6" ry="10" transform="rotate(288)"/>
      </g>
      <circle r="7.5" fill="#27436B"/>
      <circle r="3" cy="-1" fill="#DCE7F6"/>
    </g>
    <path id="lf" d="M0,0 C14,-24 42,-28 56,-10 C42,8 14,11 0,0 Z"/>
  </defs>

  <g class="wordm">
    <text x="520" y="330" text-anchor="middle" textLength="900" lengthAdjust="spacingAndGlyphs"
      font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="200" fill="#1F3444">MATHEN</text>
  </g>

  <!-- 01 - bird of paradise rising from the T -->
  <g class="fl" style="transition-delay:.1s">
    <g class="an-bop">
      <path d="M452,330 C446,262 450,196 458,132" fill="none" stroke="#5C8A3C" stroke-width="9" stroke-linecap="round"/>
      <path d="M455,330 C449,262 453,198 461,136" fill="none" stroke="#B23A2E" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
      <path d="M462,128 C440,92 431,56 437,26 C453,52 463,88 469,124 Z" fill="#E97F0A"/>
      <path d="M464,126 C459,80 469,42 487,16 C493,50 483,92 473,124 Z" fill="#F5940C"/>
      <path d="M466,126 C481,84 503,52 532,36 C521,72 497,104 477,126 Z" fill="#E97F0A"/>
      <path d="M468,128 C493,102 523,86 554,82 C536,110 503,127 481,133 Z" fill="#D96A08"/>
      <path d="M459,127 C452,98 452,70 460,48 C468,74 468,102 466,126 Z" fill="#D96A08" opacity=".85"/>
      <path d="M458,128 C472,119 502,116 524,127 C508,143 477,147 461,140 Z" fill="#3E6B3D"/>
      <path d="M459,128 C474,121 500,119 520,127" fill="none" stroke="#B23A2E" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>

  <!-- 02 - leaves threading the E -->
  <g class="fl" style="transition-delay:.24s">
    <g transform="translate(664,206) rotate(-118) scale(.9)"><use href="#lf" class="an-leaf" fill="#6FA05C"/></g>
    <g transform="translate(668,318) rotate(148) scale(.85)"><use href="#lf" class="an-leaf2" fill="#4E7D46"/></g>
    <g transform="translate(792,182) rotate(-52) scale(.8)"><use href="#lf" class="an-leaf" fill="#87B36A"/></g>
    <path d="M700,216 C708,244 712,272 706,300" fill="none" stroke="#5C8A3C" stroke-width="5" stroke-linecap="round" opacity=".85"/>
  </g>

  <!-- 03 - blue blossoms on the E -->
  <g class="fl" style="transition-delay:.38s">
    <g transform="translate(702,212) scale(1.05)"><use href="#bfl" class="an-blue"/></g>
    <g transform="translate(744,270) scale(1.3)"><use href="#bfl" class="an-blue2"/></g>
    <g transform="translate(700,308) scale(.9)"><use href="#bfl" class="an-blue"/></g>
  </g>

  <!-- 04 - hydrangea cluster on the N -->
  <g class="fl" style="transition-delay:.52s">
    <g transform="translate(828,158) rotate(-135) scale(.75)"><use href="#lf" class="an-leaf2" fill="#6FA05C"/></g>
    <g transform="translate(896,150) rotate(-30) scale(.7)"><use href="#lf" class="an-leaf" fill="#4E7D46"/></g>
    <path d="M862,206 C858,240 856,274 860,306" fill="none" stroke="#5C8A3C" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g transform="translate(854,186) scale(.75)"><use href="#bfl" class="an-blue2"/></g>
    <g transform="translate(884,168) scale(.6)"><use href="#bfl" class="an-blue"/></g>
    <g transform="translate(868,214) scale(.55)"><use href="#bfl" class="an-blue2"/></g>
    <g transform="translate(846,160) scale(.5)"><use href="#bfl" class="an-blue"/></g>
  </g>

  <!-- 05 - small bird of paradise leaving the N -->
  <g class="fl" style="transition-delay:.66s">
    <g transform="translate(948,258) rotate(24) scale(.8)"><use href="#lf" class="an-leaf" fill="#87B36A"/></g>
    <g transform="translate(986,286) rotate(64) scale(.72)"><use href="#lf" class="an-leaf2" fill="#4E7D46"/></g>
    <g class="an-bop2">
      <path d="M952,244 C962,232 972,222 984,214" fill="none" stroke="#5C8A3C" stroke-width="6" stroke-linecap="round"/>
      <path d="M984,214 C996,196 1014,186 1032,184 C1022,202 1002,212 988,216 Z" fill="#F5940C"/>
      <path d="M983,215 C990,198 1002,184 1018,176 C1014,196 998,210 987,216 Z" fill="#E97F0A"/>
      <path d="M982,216 C994,214 1010,216 1020,224 C1008,232 990,230 982,224 Z" fill="#3E6B3D"/>
    </g>
  </g>
</svg>`;

const FAVICON="data:image/svg+xml,"+encodeURIComponent(`<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M30,60 C27,44 28,30 32,16" fill="none" stroke="#5C8A3C" stroke-width="5" stroke-linecap="round"/><path d="M33,15 C22,7 14,4 6,5 C14,14 24,17 31,18 Z" fill="#E97F0A"/><path d="M34,14 C31,6 32,-1 37,-6 C40,3 38,10 36,15 Z" fill="#F5940C" transform="translate(0,8)"/><path d="M35,15 C42,6 50,2 60,2 C54,12 44,17 38,18 Z" fill="#E97F0A"/><path d="M32,16 C39,13 50,13 57,18 C50,25 38,25 33,21 Z" fill="#3E6B3D"/></svg>`);

(function florify(){
  /* favicon everywhere */
  const l=document.createElement('link');l.rel='icon';l.type='image/svg+xml';l.href=FAVICON;
  document.head.appendChild(l);

  /* generic mounts */
  $$('[data-flora]').forEach(el=>{
    el.innerHTML=FLORA;
    const svg=el.querySelector('.flora');
    if(el.dataset.flora==='bloom'){
      svg.classList.add('bloomable');
      new IntersectionObserver((es,ob)=>{
        es.forEach(e=>{if(e.isIntersecting){requestAnimationFrame(()=>svg.classList.add('bloomed'));ob.disconnect()}});
      },{threshold:.3}).observe(el);
    }
  });

  /* footer artwork — etched monochrome (replaces serif ghost mark) */
  const fm=document.querySelector('.foot-mark');
  if(fm){
    fm.outerHTML=`<div class="foot-flora flora-mono flora-wrap" aria-hidden="true">${FLORA}</div>`;
  }

  /* mobile menu artwork */
  const nl=$('#navLinks');
  if(nl){
    const mf=document.createElement('div');mf.className='menu-flora';
    mf.innerHTML=`<div class="flora-wrap" aria-hidden="true">${FLORA}</div>`;
    nl.appendChild(mf);
  }

  /* veil — one-time brand reveal on the homepage */
  const hero=document.querySelector('.home-hero');
  if(hero&&!reduced&&!sessionStorage.getItem('mth-veil')){
    window.__veilActive=true;
    sessionStorage.setItem('mth-veil','1');
    const v=document.createElement('div');v.id='veil';
    v.innerHTML=`<div class="flora-wrap">${FLORA}</div>`;
    document.body.appendChild(v);
    const svg=v.querySelector('.flora');
    svg.classList.add('bloomable');
    requestAnimationFrame(()=>requestAnimationFrame(()=>svg.classList.add('bloomed')));
    setTimeout(()=>hero.classList.add('loaded'),1700);
    setTimeout(()=>v.classList.add('gone'),2050);
    setTimeout(()=>v.remove(),2950);
  }
})();
