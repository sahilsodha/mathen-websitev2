/* ============================================================
   MATHEN V6 shared behaviors (page-guarded)
============================================================ */
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile=matchMedia('(max-width:1020px)').matches;
const fmt=n=>n.toLocaleString('en-US');
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];

/* ---------- nav (injected) ---------- */
const NAV_LINKS=[
  ['platform.html','Platform'],
  ['carbon-removal.html','Carbon Removal'],
  ['biodiversity.html','Biodiversity'],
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
      <a href="platform.html">Platform</a><a href="carbon-removal.html">Carbon Removal</a></div>
    <div class="foot-col"><small>Impact</small>
      <a href="biodiversity.html">Biodiversity</a><a href="customers.html">Customers</a></div>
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
    stageTilt(y);pinUpdate();visionReveal();threadUpdate();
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
        ctx.fillStyle=p.hue?`hsl(171 46% 33% / ${p.o})`:`hsl(170 36% 45% / ${p.o})`;ctx.fill();
      }
      if(!reduced)requestAnimationFrame(draw);
    };
    init();draw();addEventListener('resize',init);
  }
}
function stageTilt(){}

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
  {v:38,label:'emitted / year',r:190,fill:'hsl(40 28% 97% / .07)',stroke:'hsl(40 30% 82%)'},
  {v:10,label:'must be removed / year',r:98,fill:'hsl(171 46% 33% / .34)',stroke:'hsl(150 40% 72%)'},
  {v:2,label:'removed today / year',r:44,fill:'hsl(31 92% 48% / .34)',stroke:'hsl(31 92% 62%)'}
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
  const conStage=$('#conStage');
  const setScreen=i=>{
    scSteps.forEach(s=>s.classList.toggle('on',+s.dataset.s===i));
    screens.forEach(s=>s.classList.toggle('on',+s.dataset.scr===i));
    if(conNav)conNav.innerHTML=navLabels.map((l,li)=>`<span class="${li===i?'on':''}">${li===i?'◉':'◌'} ${l}</span>`).join('');
    if(conStage)conStage.textContent=navLabels[i];
    if(i===1)$$('.al-bar i').forEach(b=>b.style.width=b.dataset.w);
  };
  const stepIo=new IntersectionObserver(es=>{
    es.forEach(e=>{if(e.isIntersecting)setScreen(+e.target.dataset.s)});
  },{rootMargin:'-42% 0px -42% 0px'});
  scSteps.forEach(s=>stepIo.observe(s));
  setScreen(0);
}

/* ---------- kwh simulator ----------
   One number drives the whole workflow. Measure computes the monthly
   footprint; Match, Retire and Report are all derived from it so the four
   stages read as one continuous journey rather than four separate demos. */
const kwh=$('#kwh');
if(kwh){
  const GEF=0.05792;
  /* portfolio split, must sum to 1 */
  const MIX={forest:.55,blue:.25,biochar:.13,dacc:.07};
  const set=(id,txt)=>{const el=$(id);if(el)el.textContent=txt};
  const upd=()=>{
    const v=+kwh.value,base=v*GEF/1000,total=base*1.1;
    /* MEASURE */
    set('#kwhOut',fmt(v)+' kWh');
    set('#baseOut',base.toFixed(1)+' tCO₂e');
    set('#totalOut',total.toFixed(1)+' tCO₂e');
    kwh.style.setProperty('--fill',((v-50000)/(2000000-50000)*100)+'%');
    /* MATCH: same total, split by the portfolio mix */
    const forest=total*MIX.forest,blue=total*MIX.blue,biochar=total*MIX.biochar;
    /* the last line absorbs rounding so the ledger always sums to the total */
    const dacc=total-(+forest.toFixed(1))-(+blue.toFixed(1))-(+biochar.toFixed(1));
    set('#matchTotal',total.toFixed(1)+' tCO₂e');
    set('#allocForestT',forest.toFixed(1));
    set('#allocBlueT',blue.toFixed(1));
    set('#allocTechT',(biochar+dacc).toFixed(1));
    /* RETIRE: the same tonnes, line by line */
    set('#ledForest',forest.toFixed(1));
    set('#ledBlue',blue.toFixed(1));
    set('#ledBiochar',biochar.toFixed(1));
    set('#ledDacc',dacc.toFixed(1));
    set('#retireTotal',total.toFixed(1)+' t');
    /* REPORT: closes the loop back to the measured footprint */
    set('#repBase',base.toFixed(1)+' tCO₂e');
    set('#repTotal',total.toFixed(1)+' tCO₂e');
  };
  kwh.addEventListener('input',upd);upd();
}

/* the annual-vs-continuous split slider and the step thread were retired
   together with the How It Works page */
function threadUpdate(){}

/* ---------- portfolio photography ----------
   Panels ship with drawn artwork. Set data-photo on a .panel to an approved
   Mathen, customer or licensed image and it replaces the artwork. No third
   party imagery is bundled with the site. */
$$('.panel[data-photo]').forEach(p=>{
  const src=(p.dataset.photo||'').trim();
  if(!src)return;
  const img=p.querySelector('.panel-photo'),art=p.querySelector('.art');
  if(!img)return;
  img.src=src;img.hidden=false;
  img.alt=p.querySelector('h3')?.textContent.trim()||'';
  if(art)art.remove();
});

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
  new IntersectionObserver((es,ob)=>{
    es.forEach(e=>{
      if(!e.isIntersecting)return;ob.disconnect();
      const order=[...cells.keys()].sort(()=>Math.random()-.5);
      let done=0;
      order.forEach((ci,oi)=>{
        setTimeout(()=>{
          cells[ci].classList.add('bloom');if(Math.random()>.6)cells[ci].classList.add('deepc');
          done++;if(pct)pct.textContent=Math.round(done/TOT*100)+'% recovering';
        },reduced?0:oi*36);
      });
    });
  },{threshold:.35}).observe(parcelGrid);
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

/* ---------- form ----------
   The site is static, so there is nowhere here to send mail from. Enquiries
   are relayed by Web3Forms: the form POSTs to their API and they email it on.
   The destination address is held in the Web3Forms account, not in this file,
   so it never appears in the page source and cannot be scraped.

   FORM_KEY is the access key Web3Forms emails you when you register the
   destination address. Until it is filled in the form reports an honest
   failure — it must never claim a message was sent when it was not. */
const FORM_KEY='0c46f4c5-9152-4bea-93fb-ab36dcd90da3';
window.handleSubmit=async function(e){
  e.preventDefault();
  const form=e.target,btn=form.querySelector('button[type=submit]');
  const idle=btn.innerHTML;
  const say=(html,bg)=>{btn.innerHTML=html;btn.style.background=bg||''};
  const restore=()=>setTimeout(()=>{say(idle);btn.disabled=false},4200);
  if(!FORM_KEY){
    say('Could not send — please try again',
        'hsl(var(--destructive))');
    restore();return false;
  }
  btn.disabled=true;say('Sending…');
  try{
    const r=await fetch('https://api.web3forms.com/submit',{
      method:'POST',
      headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({
        access_key:FORM_KEY,
        subject:'New enquiry from mathen.earth',
        ...Object.fromEntries(new FormData(form))
      })
    });
    if(!r.ok)throw new Error(r.status);
    say('Message sent ✓','hsl(var(--accent))');
    form.querySelectorAll('input,textarea').forEach(f=>f.value='');
  }catch(err){
    say('Could not send — please try again','hsl(var(--destructive))');
  }
  restore();
  return false;
};

onScroll();

/* ============================================================
   FLORA: the living Mathen logo (hand-built vector artwork)
============================================================ */
/* The Mathen logo. This is the real brand artwork, exported from the supplied
   file with its background keyed out; it is not drawn in code. Every mount
   below reuses it, so there is one asset to change. */
const FLORA=`<img class="flora" src="/assets/mathen-logo.webp" alt="" width="1400" height="403" decoding="async">`;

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

  /* footer artwork: etched monochrome (replaces serif ghost mark) */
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

  /* veil: one-time brand reveal on the homepage */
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
