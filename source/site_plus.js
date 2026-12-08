/* ===== Country Club — funzioni del'app portate sul sito ===== */
(()=>{
if(document.documentElement.classList.contains('capture'))return;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const body=document.body,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const toast=m=>window.CCtoast&&CCtoast(m);
const burst=(x,y,n=14)=>window.CCburst&&CCburst(x,y,n,true);
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const EVENTS=window.CC_EVENTS,SPRITES=window.CC_SPRITES,IC=window.CC_ICONS;
const IG='https://ig.me/m/country_club_pontremoli';
const LOOKS={natale:['Natale','#ff3b4e',0],estate:['Estate','#ff2d8a',0],halloween:['Halloween','#ff7a1a',100],fluo:['Fluo','#3dff9a',250],schiuma:['Schiuma','#53dcff',450],medieval:['Medieval','#ffcc33',800]};
const LEVELS=[[0,'Puledro'],[300,'Zebra'],[800,'Zebra Fluo'],[1500,"Zebra d'Oro"]];
const TYPES={lista:{label:'Lista',desc:'Nome in lista per la serata: entri più veloce. Ingresso con consumazione 10€.',pp:2},tavolo:{label:'Tavolo',desc:'Richiedi un tavolo per il tuo gruppo. Il club ti risponde in DM con disponibilità e condizioni.',pp:6},compleanno:{label:'Compleanno',desc:'Festeggi al Country? Dicci chi è il festeggiato: organizziamo insieme la serata.',pp:8}};

/* ---------- stato (condiviso con l'app se sono sullo stesso sito) ---------- */
const KEY='cc-app-v1',DEF={name:'',points:0,theme:'natale',passes:[],reminders:[],best:0,onboarded:false,story:false};
let S;try{S={...DEF,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){S={...DEF}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const level=p=>{let i=0;LEVELS.forEach((l,k)=>{if(p>=l[0])i=k});return i};
const canUse=t=>S.points>=(LOOKS[t]?LOOKS[t][2]:0);
window.CC={canUse,locked:t=>{toast(`Look ${LOOKS[t][0]}: si sblocca a ${LOOKS[t][2]} punti ✦ gioca o prenota`);vib([20,30,20]);const c=$('.gcard');if(c){c.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:500})}}};
function addPoints(n,why){const b=level(S.points);S.points+=n;save();renderPoints();const c=$('.pts-chip');if(c){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
  toast(`+${n} punti ✦ ${why}`);const a=level(S.points);if(a>b)setTimeout(()=>{toast(`Nuovo livello: ${LEVELS[a][1]}! Nuovi look sbloccati ✦`);burst(innerWidth/2,innerHeight/2,26)},1600);}

/* ---------- tema salvato ---------- */
if(S.theme&&S.theme!==body.dataset.theme&&canUse(S.theme)&&window.CCsetTheme)CCsetTheme(S.theme);
new MutationObserver(()=>{if(S.theme!==body.dataset.theme){S.theme=body.dataset.theme;save()}}).observe(body,{attributes:true,attributeFilter:['data-theme']});

/* ---------- punti, livello, look bloccati ---------- */
$$('.outfit').forEach(o=>{const s=$('small',o);if(s)o.dataset.hint=s.textContent});
function renderPoints(){$('#ptsv').textContent=S.points;
  const li=level(S.points),L=LEVELS[li],N=LEVELS[li+1];
  $('#lvname').textContent=L[1];$('#lvpts').textContent=S.points+' pt';
  $('#lvbar').style.width=N?Math.round((S.points-L[0])/(N[0]-L[0])*100)+'%':'100%';
  $('#lvnext').textContent=N?`Ancora ${N[0]-S.points} punti per “${N[1]}”`:'Livello massimo raggiunto!';
  $('#gbest').textContent=`Gioca e sblocca i look · Record ${S.best}`;
  $$('.outfit').forEach(o=>{const t=o.dataset.theme,lk=!canUse(t);o.classList.toggle('locked',lk);
    let l=$('.lock',o);if(lk&&!l){o.insertAdjacentHTML('beforeend',IC.lock)}else if(!lk&&l)l.remove();
    const s=$('small',o);if(s)s.textContent=lk?`Si sblocca a ${LOOKS[t][2]} punti`:o.dataset.hint;});}
function renderCount(){const n=S.passes.length;['#pcount','#pcount2'].forEach(id=>{const e=$(id);if(e){e.textContent=n;e.hidden=!n}});}

/* ---------- prenota ---------- */
let type='lista',pp=2;
const evSel=$('#f-ev');evSel.innerHTML=EVENTS.filter(e=>e.next).map(e=>`<option value="${e.id}">${esc(e.name)} · ${esc(e.long)}</option>`).join('');
function setType(t){type=t;$$('#seg button').forEach(b=>b.classList.toggle('on',b.dataset.type===t));$('#segdesc').textContent=TYPES[t].desc;pp=TYPES[t].pp;$('#f-pp').textContent=pp;$('#f-bday-w').hidden=t!=='compleanno';window.LGmorph&&LGmorph($('#segdrop'),$('#seg button.on'));draft();}
$$('#seg button').forEach(b=>b.addEventListener('click',()=>{setType(b.dataset.type);vib(8)}));
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>{pp=Math.max(1,Math.min(40,pp+ +b.dataset.step));$('#f-pp').textContent=pp;vib(6);draft()}));
['#f-name','#f-tel','#f-bday','#f-note'].forEach(id=>$(id).addEventListener('input',()=>{$(id).closest('.field').classList.remove('err');draft()}));
evSel.addEventListener('change',draft);
document.addEventListener('click',e=>{const p=e.target.closest('[data-pick-type]');if(p)setType(p.dataset.pickType);});
setTimeout(()=>{setType('lista');if(S.name&&!$('#f-name').value)$('#f-name').value='';},350);
addEventListener('resize',()=>window.LGmorph&&LGmorph($('#segdrop'),$('#seg button.on')));
const code=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
function qrSvg(text){try{const q=qrcode(0,'M');q.addData(text);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){return ''}}
function passHTML(p,draftMode){const ev=EVENTS.find(x=>x.id===p.ev)||{};const q=draftMode?'':qrSvg(`COUNTRYCLUB|${p.code}|${p.name}|${p.pp}|${p.type}|${p.ev}`);
  return `<article class="pass${draftMode?' draft':''}"><div class="pass-top"><div class="pass-row"><div class="logo"><span class="logo-c">COUNTRY</span><span class="logo-s">club</span></div><span class="pass-st">${draftMode?'Anteprima':'Da confermare in DM'}</span></div><div class="pass-ev">${esc(ev.name||'')}</div><div class="pass-dt">${esc(ev.long||'')} · 23:30</div></div>
  <div class="perf"></div><div class="pass-bot"><div class="qr${q?'':' ph'}">${q||'QR dopo la<br>creazione'}</div><div class="pass-kv"><div><small>Nome</small><b>${esc(p.name||'Il tuo nome')}</b></div><div><small>${TYPES[p.type].label}${p.bday?' · '+esc(p.bday):''}</small><b>${p.pp} ${p.pp>1?'persone':'persona'}</b></div><div><small>Codice</small><b class="pass-code">${p.code}</b></div></div></div>
  ${draftMode?'':`<div class="pass-act"><button data-ics-pass="${p.id}">${IC.cal} Calendario</button><button data-dm="${p.id}">${IC.send} Invia al club</button><button data-story-pass="${p.id}" style="grid-column:span 2">${IC.ig} Crea la story “Io ci sarò”</button><button class="del" data-del="${p.id}">Elimina pass</button></div>`}</article>`;}
function draft(){const ev=evSel.value||'xmas';$('#pdraft').innerHTML=passHTML({ev,type,pp,name:$('#f-name').value.trim(),bday:type==='compleanno'?$('#f-bday').value.trim():'',code:`CC-${(EVENTS.find(x=>x.id===ev)||{short:'XMAS'}).short}-····`},true);}
$('#pform').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  const fld=(id,test)=>{const w=$('#'+id).closest('.field'),g=test($('#'+id).value.trim());w.classList.toggle('err',!g);if(!g)ok=false};
  fld('f-name',v=>v.split(/\s+/).length>=2&&v.length>=4);fld('f-tel',v=>v.replace(/[^\d]/g,'').length>=8);if(type==='compleanno')fld('f-bday',v=>v.length>=2);
  if(!$('#f-ok').checked){ok=false;toast('Conferma le condizioni d’ingresso');}
  if(!ok){vib([30,40,30]);const f=$('.field.err input');f&&f.focus();return}
  const ev=EVENTS.find(x=>x.id===evSel.value);
  const p={id:Date.now().toString(36),code:`CC-${ev.short}-${code()}`,ev:ev.id,type,name:$('#f-name').value.trim(),tel:$('#f-tel').value.trim(),pp,bday:type==='compleanno'?$('#f-bday').value.trim():'',note:$('#f-note').value.trim(),at:new Date().toISOString(),status:'pending'};
  S.passes.unshift(p);if(!S.name)S.name=p.name.split(' ')[0];save();renderCount();
  $('#f-bday').value='';$('#f-note').value='';$('#f-ok').checked=false;draft();
  const r=$('#pform').getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,26);vib([15,40,15]);
  addPoints(50,'richiesta creata');setTimeout(()=>openDrawer(p.id),500);});
function summary(p){const ev=EVENTS.find(x=>x.id===p.ev);return `Ciao Country! Richiesta ${TYPES[p.type].label.toUpperCase()} per ${ev.name} (${ev.long}).\nNome: ${p.name}\nPersone: ${p.pp}${p.bday?`\nFesteggiato: ${p.bday}`:''}\nTelefono: ${p.tel}${p.note?`\nNote: ${p.note}`:''}\nCodice pass: ${p.code}`}

/* ---------- drawer "Il tuo pass" ---------- */
const dr=$('#drawer'),dbg=$('#dbg');
function renderDrawer(hl){const b=$('#dr-body');
  if(!S.passes.length){b.innerHTML=`<div class="dr-empty"><b>Ancora nessun pass</b>Crea il pass per la prossima serata: comparirà qui con il QR da mostrare all’ingresso.<div style="margin-top:20px"><a class="btn-glass primary" href="#prenota" data-close-drawer>Crea il mio pass →</a></div></div>`;return}
  b.innerHTML=(hl?`<div class="psteps glass" style="margin-bottom:16px"><div><i>✓</i><span><b>Pass creato!</b> Ora invia il riepilogo in DM: il club ti conferma lì.</span></div><button class="btn-glass primary block" data-dm="${hl}" style="min-height:50px;font-size:15px">${IC.send} Copia e apri Instagram</button></div>`:'')+S.passes.map(p=>passHTML(p,false)).join('')+`<p class="dr-note">Alza la luminosità all’ingresso. Il pass è valido dopo la conferma del club in DM.</p>`;}
function openDrawer(hl){renderDrawer(hl);dr.classList.add('show');dbg.classList.add('show');dr.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';dr.scrollTop=0;}
function closeDrawer(){dr.classList.remove('show');dbg.classList.remove('show');dr.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';}
dbg.addEventListener('click',closeDrawer);addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeGame();const sx=$('#s-x');if($('#smodal').classList.contains('show'))sx.click()}});
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-open-pass]')){openDrawer();return}
  if(e.target.closest('[data-close-drawer]'))closeDrawer();
  const g=e.target.closest('[data-goto]');if(g){const s=$('#'+g.dataset.goto);s&&s.scrollIntoView({behavior:'smooth'})}
  const dm=e.target.closest('[data-dm]');if(dm){const p=S.passes.find(x=>x.id===dm.dataset.dm);if(!p)return;try{await navigator.clipboard.writeText(summary(p));toast('Riepilogo copiato ✦ incollalo in DM')}catch(err){toast('Scrivi in DM il codice '+p.code)}setTimeout(()=>window.open(IG,'_blank','noopener'),450);}
  const ic=e.target.closest('[data-ics-pass]');if(ic){const p=S.passes.find(x=>x.id===ic.dataset.icsPass);download(`country-${p.code}.ics`,ics(EVENTS.find(x=>x.id===p.ev),` · Pass ${p.code}`),'text/calendar');toast('Aggiunto al calendario ✦')}
  const del=e.target.closest('[data-del]');if(del){if(del.dataset.sure){S.passes=S.passes.filter(x=>x.id!==del.dataset.del);save();renderCount();renderDrawer();toast('Pass eliminato')}else{del.dataset.sure='1';del.textContent='Tocca di nuovo per eliminare';setTimeout(()=>{if(del.isConnected){delete del.dataset.sure;del.textContent='Elimina pass'}},3000)}}
  const st=e.target.closest('[data-story],[data-story-pass]');if(st){const p=st.dataset.storyPass?S.passes.find(x=>x.id===st.dataset.storyPass):S.passes.find(x=>x.ev==='xmas');story(p,st);}
  if(e.target.closest('[data-game]'))openGame();
});

/* ---------- calendario ---------- */
function ics(ev,extra=''){const st=new Date(ev.iso),en=new Date(st.getTime()+5.5*3600e3),f=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Country Club Pontremoli//Sito//IT','BEGIN:VEVENT',`UID:${ev.id}-${Date.now()}@countryclub`,`DTSTAMP:${f(new Date())}`,`DTSTART:${f(st)}`,`DTEND:${f(en)}`,`SUMMARY:${ev.name} · Country Club`,'LOCATION:Via Veterani dello Sport\\, 54027 Pontremoli (MS)',`DESCRIPTION:Open doors 23:30${extra}`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Domani si balla al Country!','TRIGGER:-P1D','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Stasera Country Club!','TRIGGER:-PT4H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
function download(name,data,typ){const a=document.createElement('a');a.href=data instanceof Blob?URL.createObjectURL(data):URL.createObjectURL(new Blob([data],{type:typ}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>a.remove(),100);}

/* ---------- story Instagram "Io ci sarò" ---------- */
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function story(p,btn){const ev=EVENTS.find(e=>e.id===(p?p.ev:'xmas'))||EVENTS[0];const th=body.dataset.theme,ac=(LOOKS[th]||LOOKS.natale)[1];
  if(btn){btn.disabled=true;setTimeout(()=>btn.disabled=false,1500)}
  try{await Promise.all(["120px Anton","120px 'Permanent Marker'","700 40px Inter"].map(f=>document.fonts.load(f)))}catch(e){}
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  let g=x.createRadialGradient(W*.75,260,40,W*.5,H*.4,H*.9);g.addColorStop(0,ac);g.addColorStop(.45,'#3a0710');g.addColorStop(1,'#0b0809');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.globalAlpha=.07;x.fillStyle='#fff';for(let i=-6;i<22;i++){x.beginPath();const sx=i*90;x.moveTo(sx,0);x.lineTo(sx+40,0);x.lineTo(sx+40-H*.45,H);x.lineTo(sx-H*.45,H);x.fill()}x.restore();
  x.save();x.translate(W/2,H/2);x.rotate(.02);x.globalAlpha=.08;x.strokeStyle='#fff';x.lineWidth=3;x.beginPath();x.arc(0,-120,470,0,Math.PI*2);x.stroke();x.restore();
  x.textAlign='center';x.fillStyle='#f6f1ea';x.font="130px Anton, Impact, sans-serif";x.fillText('COUNTRY',W/2,250);
  x.fillStyle='rgba(246,241,234,.85)';x.font="62px 'Permanent Marker', cursive";x.fillText('club · dal 1989',W/2,330);
  try{const img=await loadImg(SPRITES[th]||SPRITES.natale);const zw=660;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=60;x.shadowOffsetY=30;x.drawImage(img,W/2-zw/2,450,zw,zw*1.1);x.restore()}catch(e){}
  x.save();x.translate(W/2,1390);x.rotate(-.06);x.shadowColor=ac;x.shadowBlur=40;x.fillStyle='#fff';x.font="150px 'Permanent Marker', cursive";x.fillText('Io ci sarò!',0,0);x.restore();
  x.fillStyle='#f6f1ea';x.font="104px Anton, Impact, sans-serif";x.fillText(ev.name.toUpperCase(),W/2,1560);
  x.fillStyle=ac;x.font="64px 'Permanent Marker', cursive";x.fillText(ev.long,W/2,1650);
  x.fillStyle='rgba(246,241,234,.8)';x.font="600 40px Inter, sans-serif";x.fillText('Open doors 23:30 · Pontremoli',W/2,1730);
  if(p&&p.name){x.font="700 38px Inter, sans-serif";x.fillStyle='#fff';x.fillText(`${p.name.split(' ')[0]} + ${p.pp-1>0?p.pp-1+' amici':'si balla'}`,W/2,1800)}
  x.fillStyle='rgba(246,241,234,.6)';x.font="600 34px Inter, sans-serif";x.fillText('@country_club_pontremoli  ·  #discocountry',W/2,1872);
  let blob;try{blob=await new Promise(r=>c.toBlob(r,'image/png'))}catch(e){}
  if(!blob){toast('Il browser non permette di creare l’immagine');return}
  const file=new File([blob],'country-story.png',{type:'image/png'});
  if(!S.story){S.story=true;save();setTimeout(()=>addPoints(20,'prima story'),900)}
  const url=URL.createObjectURL(blob),m=$('#smodal');$('#simg').src=url;$('#s-dl').href=url;
  const canFiles=!!(navigator.canShare&&navigator.canShare({files:[file]}));$('#s-share').hidden=!canFiles;
  $('#s-share').onclick=async()=>{try{await navigator.share({files:[file],title:'Io ci sarò!'})}catch(e){}};
  $('#s-x').onclick=()=>{m.classList.remove('show');m.setAttribute('aria-hidden','true');document.documentElement.style.overflow=''};
  m.onclick=e=>{if(e.target===m)$('#s-x').click()};
  m.classList.add('show');m.setAttribute('aria-hidden','false');document.documentElement.style.overflow='hidden';}

/* ---------- mini-game "Cuori in pista" ---------- */
const G=$('#game'),cv=$('#cv'),ctx=cv.getContext('2d'),panel=$('#g-panel');
const HP=new Path2D('M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z');
let gs=null,img=new Image(),raf=0,W=0,Hh=0;
function size(){const d=Math.min(2,devicePixelRatio||1);W=innerWidth;Hh=innerHeight;cv.width=W*d;cv.height=Hh*d;ctx.setTransform(d,0,0,d,0,0)}
function openGame(){img.src=SPRITES[body.dataset.theme]||SPRITES.natale;G.classList.add('show');document.documentElement.style.overflow='hidden';size();gs=null;drawBg(0);
  panel.style.display='';panel.innerHTML=`<span class="eyebrow" style="margin:0">Mini-game</span><h3>Cuori in pista</h3><p>Muovi la zebra con il dito, il mouse o le frecce. Prendi i cuori e le palle disco, evita le nuvole nere! 45 secondi, 3 vite.</p><div class="g-legend"><span style="color:var(--accent)">♥ +10</span><span>🪩 +30</span><span>☁️ −1 vita</span></div><div class="g-stack"><button class="btn-glass primary block" id="g-start">Gioca</button></div>`;$('#g-start').onclick=startGame;}
function closeGame(){if(!G.classList.contains('show'))return;cancelAnimationFrame(raf);G.classList.remove('show');gs=null;document.documentElement.style.overflow='';renderPoints();}
$('#g-x').onclick=closeGame;
function startGame(){panel.style.display='none';gs={x:W/2,tx:W/2,score:0,lives:3,t:45,items:[],spawn:0,last:performance.now(),hit:0,pops:[]};hud();raf=requestAnimationFrame(step)}
const mv=e=>{if(!gs)return;gs.tx=Math.max(50,Math.min(W-50,e.clientX))};cv.addEventListener('pointerdown',mv);cv.addEventListener('pointermove',mv);
addEventListener('keydown',e=>{if(!gs)return;if(e.key==='ArrowLeft')gs.tx=Math.max(50,gs.tx-70);if(e.key==='ArrowRight')gs.tx=Math.min(W-50,gs.tx+70)});
function hud(){$('#g-score').textContent=gs.score+' pt';$('#g-lives').textContent='♥'.repeat(gs.lives)+'♡'.repeat(3-gs.lives);$('#g-time').textContent=Math.ceil(gs.t)+'s'}
function drawBg(t){const ac=(LOOKS[body.dataset.theme]||LOOKS.natale)[1],g=ctx.createLinearGradient(0,0,0,Hh);g.addColorStop(0,'#06040a');g.addColorStop(1,ac+'55');ctx.fillStyle=g;ctx.fillRect(0,0,W,Hh);
  ctx.save();ctx.globalAlpha=.06;ctx.fillStyle='#fff';for(let i=-3;i<W/60+4;i++){ctx.beginPath();const x=i*60+((t/40)%60);ctx.moveTo(x,0);ctx.lineTo(x+24,0);ctx.lineTo(x+24-Hh*.4,Hh);ctx.lineTo(x-Hh*.4,Hh);ctx.fill()}ctx.restore();return ac}
function step(now){if(!gs)return;const dt=Math.min(.05,(now-gs.last)/1000);gs.last=now;gs.t-=dt;const pr=1-gs.t/45,big=W>700?1.3:1;
  gs.x+=(gs.tx-gs.x)*Math.min(1,dt*14);gs.spawn+=dt;
  if(gs.spawn>(.62-pr*.32)/(W>700?1.4:1)){gs.spawn=0;const r=Math.random();gs.items.push({x:40+Math.random()*(W-80),y:-30,vy:(150+pr*170+Math.random()*60)*(Hh/800),k:r<.18+pr*.08?'bad':r<.3+pr*.08?'star':'heart',rot:Math.random()*6})}
  const ac=drawBg(now),zw=96*big,zy=Hh-150*big;
  for(const it of gs.items){it.y+=it.vy*dt;it.rot+=dt*2;
    if(!it.done&&it.y>zy+10&&it.y<zy+80*big&&Math.abs(it.x-gs.x)<zw*.5){it.done=true;if(it.k==='bad'){gs.lives--;gs.hit=.4;vib([40,30,40])}else{const v=it.k==='star'?30:10;gs.score+=v;gs.pops.push({x:it.x,y:it.y,t:0,v});vib(8)}}
    if(it.done)continue;ctx.save();ctx.translate(it.x,it.y);ctx.scale(big,big);
    if(it.k==='heart'){ctx.scale(1.4,1.4);ctx.translate(-12,-12);ctx.shadowColor=ac;ctx.shadowBlur=14;ctx.fillStyle=ac;ctx.fill(HP)}
    else if(it.k==='star'){ctx.rotate(it.rot);const r=15,g=ctx.createRadialGradient(-5,-5,2,0,0,r);g.addColorStop(0,'#fff');g.addColorStop(1,'#9aa');ctx.fillStyle=g;ctx.shadowColor='#fff';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(0,0,0,.25)';for(let a=-r;a<r;a+=6){ctx.beginPath();ctx.moveTo(-r,a);ctx.lineTo(r,a);ctx.stroke();ctx.beginPath();ctx.moveTo(a,-r);ctx.lineTo(a,r);ctx.stroke()}}
    else{ctx.fillStyle='#2a2430';for(const [cx,cy,cr] of [[-10,0,12],[6,-4,14],[16,4,10],[0,6,12]]){ctx.beginPath();ctx.arc(cx,cy,cr,0,7);ctx.fill()}ctx.fillStyle='#ffd21f';ctx.beginPath();ctx.moveTo(2,10);ctx.lineTo(-6,26);ctx.lineTo(2,24);ctx.lineTo(-2,38);ctx.lineTo(10,20);ctx.lineTo(3,22);ctx.closePath();ctx.fill()}
    ctx.restore()}
  gs.items=gs.items.filter(i=>!i.done&&i.y<Hh+60);
  ctx.save();if(gs.hit>0){gs.hit-=dt;ctx.globalAlpha=.5+.5*Math.sin(now/30)}if(img.complete)ctx.drawImage(img,gs.x-zw/2,zy,zw,zw*1.1);ctx.restore();
  for(const p of gs.pops){p.t+=dt;ctx.globalAlpha=Math.max(0,1-p.t*1.5);ctx.fillStyle='#fff';ctx.font='700 20px Inter, sans-serif';ctx.textAlign='center';ctx.fillText('+'+p.v,p.x,p.y-p.t*60);ctx.globalAlpha=1}
  gs.pops=gs.pops.filter(p=>p.t<.7);hud();
  if(gs.t<=0||gs.lives<=0)return endGame();raf=requestAnimationFrame(step)}
function endGame(){const sc=gs.score,earned=Math.min(100,Math.round(sc/10)),rec=sc>S.best;if(rec)S.best=sc;save();gs=null;
  panel.style.display='';panel.innerHTML=`<span class="eyebrow" style="margin:0">${rec?'Nuovo record!':'Fine partita'}</span><div class="g-big" style="margin:12px 0">${sc}</div><p>${earned?`Hai guadagnato <b>+${earned} punti</b> zebra.`:'Prendi più cuori per guadagnare punti!'}<br>Record: ${S.best}</p><div class="g-stack"><button class="btn-glass primary block" id="g-again">Rigioca</button><button class="btn-glass block" id="g-close">Chiudi</button></div>`;
  $('#g-again').onclick=startGame;$('#g-close').onclick=closeGame;if(earned)setTimeout(()=>addPoints(earned,'mini-game'),400);if(rec)burst(innerWidth/2,innerHeight/2,24);}
addEventListener('resize',()=>{if(G.classList.contains('show'))size()});

/* ---------- avvio ---------- */
renderPoints();renderCount();draft();
})();
