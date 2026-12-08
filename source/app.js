(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,body=document.body;
const CAPTURE=root.classList.contains('capture');
if(CAPTURE)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(pointer:fine)').matches;
const THEMES={natale:'Natale',halloween:'Halloween',fluo:'Fluo',schiuma:'Schiuma',medieval:'Medieval',estate:'Estate'};

/* preloader */
const pre=$('.pre');
const hidePre=()=>pre&&pre.classList.add('done');
addEventListener('load',()=>setTimeout(hidePre,reduce?0:850));
setTimeout(hidePre,3500);

/* split title letters for hover wave */
$$('[data-split]').forEach(el=>{el.classList.add('split');el.innerHTML=[...el.textContent].map(c=>`<span class="ch">${c}</span>`).join('');
  $$('.ch',el).forEach((ch,i)=>ch.addEventListener('pointerenter',()=>{ch.style.transform='translateY(-12%) rotate(-4deg)';setTimeout(()=>ch.style.transform='',420)}));});

/* cursor */
let mx=innerWidth*.6,my=innerHeight*.3,rx=mx,ry=my,ringS=1,lastMove=Date.now(),asleep=false;
const dot=$('.cursor-dot'),ring=$('.cursor-ring'),label=$('.cursor-label');
if(fine)body.classList.add('has-cursor');
let zDirty=true;addEventListener('pointermove',e=>{zDirty=true;mx=e.clientX;my=e.clientY;lastMove=Date.now();root.style.setProperty('--mx',mx+'px');root.style.setProperty('--my',my+'px');if(asleep)wake();},{passive:true});
addEventListener('pointerdown',()=>ringS=.75);addEventListener('pointerup',()=>ringS=1);
const HOV='a,button,[data-cursor]';
document.addEventListener('pointerover',e=>{const t=e.target.closest(HOV);if(!t)return;const l=t.dataset.cursor||'';ring.classList.add('hover');ring.classList.toggle('label',!!l);label.textContent=l;});
document.addEventListener('pointerout',e=>{const t=e.target.closest(HOV);if(!t)return;if(e.relatedTarget&&t.contains(e.relatedTarget))return;const p=e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest(HOV);if(p){const l=p.dataset.cursor||'';ring.classList.toggle('label',!!l);label.textContent=l;return}ring.classList.remove('hover','label');label.textContent='';});

/* magnetic + glass specular */
if(fine)$$('.magnetic').forEach(el=>{
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--tx',(e.clientX-r.left-r.width/2)*.22+'px');el.style.setProperty('--ty',(e.clientY-r.top-r.height/2)*.32+'px');});
  el.addEventListener('pointerleave',()=>{el.style.setProperty('--tx','0px');el.style.setProperty('--ty','0px');});
});
document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.btn-glass,.ev');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--bx',e.clientX-r.left+'px');el.style.setProperty('--by',e.clientY-r.top+'px');},{passive:true});

/* hearts */
const HEART='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z"/></svg>';
function burst(x,y,n=6,big=false){if(reduce)return;for(let i=0;i<n;i++){const h=document.createElement('span');h.className='heart';h.innerHTML=HEART;if(i%3===2)h.style.color='#fff';body.appendChild(h);
  const a=Math.random()*Math.PI*2,d=(big?70:35)+Math.random()*(big?120:60),dx=Math.cos(a)*d,dy=Math.sin(a)*d-(big?40:20),s=(big?.8:.5)+Math.random()*.9,r=(Math.random()-.5)*90;
  h.animate([{transform:`translate(${x-9}px,${y-9}px) scale(.2)`,opacity:1},{transform:`translate(${x-9+dx}px,${y-9+dy}px) scale(${s}) rotate(${r}deg)`,opacity:0}],{duration:800+Math.random()*600,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>h.remove();}}
document.addEventListener('click',e=>{if(e.target.closest('.zebra-stage,.outfit'))return;burst(e.clientX,e.clientY,6);});

/* zebras */
const zebras=$$('.zebra').map(svg=>({svg,head:$('.z-head',svg),eyes:$$('.eye',svg).map(g=>{const s=$('.sclera',g);return{pupil:$('.pupil',g),cx:+s.getAttribute('cx'),cy:+s.getAttribute('cy')}})}));
function trackZebras(){zebras.forEach(z=>{const r=z.svg.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const sc=r.width/400;
  const hx=r.left+200*sc,hy=r.top+220*sc;
  const rot=Math.max(-9,Math.min(9,(mx-hx)/55)),ty=Math.max(-8,Math.min(8,(my-hy)/70));
  z.head.style.transform=asleep?'rotate(-6deg) translateY(10px)':`rotate(${rot}deg) translateY(${ty}px)`;
  z.eyes.forEach(e=>{const ex=r.left+e.cx*sc,ey=r.top+e.cy*sc,a=Math.atan2(my-ey,mx-ex),d=Math.min(1,Math.hypot(mx-ex,my-ey)/(180*sc));e.pupil.style.transform=asleep?'translate(0,8px)':`translate(${Math.cos(a)*10*d}px,${Math.sin(a)*13*d}px)`;});
});}
zebras.forEach(z=>{const b=()=>{if(!asleep){z.svg.classList.add('blink');setTimeout(()=>z.svg.classList.remove('blink'),150);}setTimeout(b,2200+Math.random()*3800)};setTimeout(b,1200+Math.random()*2500)});
function sleep(){asleep=true;zDirty=true;zebras.forEach(z=>z.svg.classList.add('sleep'))}
function wake(){asleep=false;zDirty=true;lastMove=Date.now();zebras.forEach(z=>z.svg.classList.remove('sleep'))}
addEventListener('scroll',()=>{if(asleep)wake();lastMove=Date.now()},{passive:true});
const LINES=["Ci vediamo sabato 19! ✦","Dal 1989 non ho mai smesso di ballare.","Ehi! Soffro il solletico…","Open doors 23:30. Non fare tardi!","Hai già scelto l’outfit per la serata?","#discocountry, sempre.","Prova a cambiarmi look qui sotto ↓"];
let li=0;
$$('.zebra-stage').forEach(st=>{const svg=$('.zebra',st),bub=$('.bubble',st);let t;
  st.addEventListener('click',e=>{wake();svg.classList.remove('bounce');svg.getBoundingClientRect();svg.classList.add('laugh','bounce');burst(e.clientX||mx,e.clientY||my,14,true);
    if(bub){bub.style.opacity='';bub.textContent=LINES[li++%LINES.length];bub.classList.add('show');}
    clearTimeout(t);t=setTimeout(()=>{svg.classList.remove('laugh');bub&&bub.classList.remove('show')},2300);});
});
const heroBub=$('.hero .bubble');setTimeout(()=>{heroBub.classList.add('show');setTimeout(()=>heroBub.classList.remove('show'),3200)},1900);

/* wardrobe / theme */
const outfits=$$('.outfit');
window.CCsetTheme=t=>setTheme(t);window.CCburst=(x,y,n,b)=>burst(x,y,n,b);function setTheme(t){body.dataset.theme=t;zebras.forEach(z=>z.svg.dataset.outfit=t);outfits.forEach(o=>{o.classList.toggle('on',o.dataset.theme===t);o.setAttribute('aria-pressed',o.dataset.theme===t)});const n=$('.ward-name');if(n)n.textContent='Look: '+THEMES[t];}
outfits.forEach(o=>o.addEventListener('click',()=>{if(window.CC&&!CC.canUse(o.dataset.theme)){CC.locked(o.dataset.theme);return}setTheme(o.dataset.theme);const z=$('.ward-stage .zebra');const r=z.getBoundingClientRect();z.classList.remove('bounce');z.getBoundingClientRect();z.classList.add('bounce','laugh');setTimeout(()=>z.classList.remove('laugh'),900);burst(r.left+r.width/2,r.top+r.height*.35,18,true);}));
$$('.ev').forEach(ev=>ev.addEventListener('click',()=>{if(window.CC&&!CC.canUse(ev.dataset.theme)){CC.locked(ev.dataset.theme);return}setTheme(ev.dataset.theme);toast('Tema “'+THEMES[ev.dataset.theme]+'” attivato ✦');}));

/* filters */
$$('.chip').forEach(c=>c.addEventListener('click',()=>{$$('.chip').forEach(x=>x.classList.toggle('on',x===c));window.LGmorph&&LGmorph($('#fdrop'),c);const f=c.dataset.f;
  $$('.ev').forEach((ev,i)=>{const show=f==='all'||ev.dataset.cat.split(' ').includes(f);ev.classList.toggle('hide',!show);if(show&&!reduce)ev.animate([{opacity:0,transform:'translateY(24px) scale(.97)'},{opacity:1,transform:'none'}],{duration:500,delay:i*40,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'});});
  const feat=$('.feature');feat.style.display=(f==='all'||f==='next'||f==='autunno')?'':'none';}));

/* tilt */
if(fine)$$('.tilt,.ev').forEach(el=>{const k=+(el.dataset.tilt||8);
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(1000px) rotateY(${x*k}deg) rotateX(${-y*k}deg) translateY(-4px)`;});
  el.addEventListener('pointerleave',()=>el.style.transform='');});

/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px 12% 0px'});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});

/* nav: hide on scroll, active pill */
const nav=$('.nav'),pill=$('.nav-pill'),links=$$('.links a');let lastY=scrollY,vel=0;
function movePill(a){if(window.LGmorph)return LGmorph(pill,a);if(!a){pill.style.opacity=0;return}pill.style.opacity=1;pill.style.left=a.offsetLeft+'px';pill.style.width=a.offsetWidth+'px';}
let active=null;
links.forEach(a=>{a.addEventListener('pointerenter',()=>movePill(a));});
$('.links').addEventListener('pointerleave',()=>movePill(active));
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){active=links.find(a=>a.getAttribute('href')==='#'+e.target.id)||null;links.forEach(a=>a.classList.toggle('active',a===active));movePill(active);}}),{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(s=>so.observe(s));
addEventListener('scroll',()=>{const y=scrollY;vel=y-lastY;nav.classList.toggle('scrolled',y>40);lastY=y;},{passive:true});

/* countdown */
const target=new Date('2026-12-19T23:30:00+01:00');
function setCd(k,v){const el=$(`[data-cd=${k}]`),t=String(v).padStart(2,'0');if(el.textContent!==t){el.textContent=t;el.classList.remove('tick');void el.offsetWidth;el.classList.add('tick');}}
function cd(){let s=Math.max(0,(target-Date.now())/1000);const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);setCd('d',d);setCd('h',h);setCd('m',m);setCd('s',Math.floor(s-m*60));}
cd();setInterval(cd,1000);

/* toast, calendar, share */
const toastEl=$('.toast');let tt;window.CCtoast=m=>toast(m);function toast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('show'),2400);}
$('[data-ics]').addEventListener('click',()=>{const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Country Club Pontremoli//IT','BEGIN:VEVENT','UID:christmas-party-2026@countryclub','DTSTAMP:20261208T100000Z','DTSTART:20261219T223000Z','DTEND:20261220T040000Z','SUMMARY:Christmas Party · Country Club','LOCATION:Via Veterani dello Sport\\, 54027 Pontremoli (MS)','DESCRIPTION:Open doors 23:30 · Ingresso con consumazione 10€','END:VEVENT','END:VCALENDAR'].join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='country-club-christmas-party.ics';a.click();toast('Evento salvato nel calendario ✦');});
$('[data-share]').addEventListener('click',async()=>{const data={title:'Christmas Party · Country Club',text:'Sabato 19 Dicembre, open doors 23:30. Ci vieni?',url:location.href};
  try{if(navigator.share){await navigator.share(data)}else{await navigator.clipboard.writeText(data.text+' '+data.url);toast('Link copiato ✦')}}catch(e){}});

/* gallery drag */
const g=$('.gallery');let gd=false,gx=0,gl=0;
g.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;gd=true;gx=e.clientX;gl=g.scrollLeft;g.classList.add('drag');});
addEventListener('pointermove',e=>{if(gd)g.scrollLeft=gl-(e.clientX-gx)*1.4;});
addEventListener('pointerup',()=>{gd=false;g.classList.remove('drag')});

/* initial glass drop on filters */
setTimeout(()=>window.LGmorph&&LGmorph($('#fdrop'),$('.chip.on')),400);addEventListener('resize',()=>{window.LGmorph&&LGmorph($('#fdrop'),$('.chip.on'));movePill(active)});

/* main loop: ring lerp, zebras, parallax, marquee skew, sleep */
const stripes=$('.stripes-bg'),mskew=$('.m-skew');let sk=0;
function loop(){
  rx+=(mx-rx)*.18;ry+=(my-ry)*.18;
  if(fine){dot.style.transform=`translate3d(${mx}px,${my}px,0)`;ring.style.transform=`translate3d(${rx}px,${ry}px,0) scale(${ringS})`;}
  if(!asleep&&Date.now()-lastMove>8000)sleep();
  if(zDirty){zDirty=false;trackZebras();}
  if(fine&&stripes&&!reduce)stripes.style.transform=`translate3d(${(mx-innerWidth/2)*-.02}px,${scrollY*.18+(my-innerHeight/2)*-.015}px,0)`;
  sk+=(Math.max(-12,Math.min(12,vel*.5))-sk)*.12;vel*=.88;if(fine&&mskew)mskew.style.transform=`skewX(${-sk}deg)`;
  requestAnimationFrame(loop);}
requestAnimationFrame(loop);
})();
