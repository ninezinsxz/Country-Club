(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),main=$('#main'),body=document.body;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LOOKS=[['natale','Natale','#ff3b4e',0],['estate','Estate','#ff2d8a',0],['halloween','Halloween','#ff7a1a',100],['fluo','Fluo','#3dff9a',250],['schiuma','Schiuma','#53dcff',450],['medieval','Medieval','#ffcc33',800]];
const LEVELS=[[0,'Puledro',['Pass digitale con QR','Promemoria delle serate']],[300,'Zebra',['Tutto del livello Puledro','Look extra per la zebra']],[800,'Zebra Fluo',['Priorità in lista (proposta)','Look Medieval sbloccato']],[1500,"Zebra d'Oro",['Sorpresa del club (proposta)','Badge d’oro sul pass']]];
const TYPES={lista:{label:'Lista',desc:'Nome in lista per la serata: entri più veloce. Ingresso con consumazione 10€.',pp:2},tavolo:{label:'Tavolo',desc:'Richiedi un tavolo per il tuo gruppo. Il club ti risponde in DM con disponibilità e condizioni.',pp:6},compleanno:{label:'Compleanno',desc:'Festeggi al Country? Dicci chi è il festeggiato: organizziamo insieme la serata.',pp:8}};
const IG='https://ig.me/m/country_club_pontremoli';

/* ---------- state ---------- */
const KEY='cc-app-v1';
const DEF={name:'',points:0,theme:'natale',passes:[],reminders:[],best:0,onboarded:false};
let S;try{S={...DEF,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){S={...DEF}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

/* ---------- utils ---------- */
const vib=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
const toastEl=$('#toast');let tt;
function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>toastEl.classList.remove('show'),2300)}
const HEART='<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z"/></svg>';
function burst(x,y,n=10,big=true){if(reduce)return;for(let i=0;i<n;i++){const h=document.createElement('span');h.className='heart';h.innerHTML=HEART;if(i%3===2)h.style.color='#fff';document.body.appendChild(h);
 const a=Math.random()*Math.PI*2,d=(big?60:30)+Math.random()*(big?110:50),dx=Math.cos(a)*d,dy=Math.sin(a)*d-30,s=.6+Math.random()*.9,r=(Math.random()-.5)*90;
 h.animate([{transform:`translate(${x-9}px,${y-9}px) scale(.2)`,opacity:1},{transform:`translate(${x-9+dx}px,${y-9+dy}px) scale(${s}) rotate(${r}deg)`,opacity:0}],{duration:800+Math.random()*600,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>h.remove();}}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const level=p=>{let i=0;LEVELS.forEach((l,k)=>{if(p>=l[0])i=k});return i};
function addPoints(n,why){const before=level(S.points);S.points+=n;save();renderPoints();const p=$('#pts');p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump');toast(`+${n} punti ✦ ${why}`);
 const after=level(S.points);if(after>before)setTimeout(()=>{openSheet(`<div class="onb"><div class="eyebrow">Nuovo livello</div><div class="h1" style="margin-top:8px">${LEVELS[after][1]}</div><p>Hai raggiunto ${LEVELS[after][0]} punti. Nuovi look disponibili nella sezione Zebra!</p><button class="btn primary block" data-close data-go="zebra">Vedi la zebra</button></div>`);const r=app.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.6,24)},900);}

/* ---------- navigation ---------- */
let current='home';
function go(tab,push=true){const sc=$('#s-'+tab);if(!sc)return;
 $$('.screen').forEach(s=>s.classList.toggle('active',s===sc));
 $$('.tab').forEach(t=>t.classList.toggle('on',t.dataset.go===tab));
 main.scrollTop=0;current=tab;requestAnimationFrame(syncDrops);if(push)history.pushState({tab},'','#'+tab);
 if(tab==='pass')renderPasses();if(tab==='zebra')renderZebra();if(tab==='eventi')renderEvents();vib(8);}
addEventListener('popstate',e=>go((e.state&&e.state.tab)||'home',false));
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){if(g.hasAttribute('data-close'))closeSheet();go(g.dataset.go);}
 const c=e.target.closest('[data-close]');if(c&&!g)closeSheet();
 if(e.target.closest('[data-game]'))openGame();
 const r=e.target.closest('[data-remind]');if(r)remind(r.dataset.remind);
});
/* glass press light */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--bx',e.clientX-r.left+'px');b.style.setProperty('--by',e.clientY-r.top+'px');b.classList.add('pressed');setTimeout(()=>b.classList.remove('pressed'),350)});
document.addEventListener('pointermove',e=>{const b=e.target.closest&&e.target.closest('.btn');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--bx',e.clientX-r.left+'px');b.style.setProperty('--by',e.clientY-r.top+'px')},{passive:true});

function syncDrops(){if(!window.LGmorph)return;LGmorph($('#tabdrop'),current==='prenota'?null:$(`.tab[data-go=${current}]`),-3);LGmorph($('#segdrop'),$('#seg button.on'));LGmorph($('#chipdrop'),$('#evchips .chip.on'));}
addEventListener('resize',syncDrops);

/* ---------- sheet ---------- */
const sheet=$('#sheet'),sbg=$('#sheetbg'),sc=$('#sheetc');
function openSheet(html,opts={}){sc.innerHTML=html;sheet.classList.add('show');sbg.classList.add('show');sheet.scrollTop=0;sheet.dataset.lock=opts.lock?'1':'';refreshZebras();}
function closeSheet(){if(sheet.dataset.lock)return;sheet.classList.remove('show');sbg.classList.remove('show');setTimeout(refreshZebras,450)}
sbg.addEventListener('click',closeSheet);
let sy=null;sheet.addEventListener('touchstart',e=>{if(sheet.scrollTop<=0)sy=e.touches[0].clientY},{passive:true});
sheet.addEventListener('touchmove',e=>{if(sy==null||sheet.dataset.lock)return;const d=e.touches[0].clientY-sy;if(d>0)sheet.style.transform=`translateY(${d}px)`},{passive:true});
sheet.addEventListener('touchend',e=>{if(sy==null)return;const d=e.changedTouches[0].clientY-sy;sheet.style.transform='';sy=null;if(d>110)closeSheet()});

/* ---------- zebras ---------- */
let zebras=[],px=innerWidth/2,py=innerHeight/3,zd=true;
function refreshZebras(){zebras=$$('.zebra').filter(z=>z.getBoundingClientRect().width>0).map(svg=>({svg,head:$('.z-head',svg),eyes:$$('.eye',svg).map(g=>{const s=$('.sclera',g);return{p:$('.pupil',g),cx:+s.getAttribute('cx'),cy:+s.getAttribute('cy')}})}));zebras.forEach(z=>z.svg.dataset.outfit=S.theme);zd=true}
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;zd=true},{passive:true});
addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY;zd=true},{passive:true});
main.addEventListener('scroll',()=>{zd=true},{passive:true});
function track(){zebras.forEach(z=>{const r=z.svg.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const k=r.width/400,hx=r.left+200*k,hy=r.top+220*k;
 z.head.style.transform=`rotate(${Math.max(-9,Math.min(9,(px-hx)/40))}deg) translateY(${Math.max(-8,Math.min(8,(py-hy)/50))}px)`;
 z.eyes.forEach(e=>{const ex=r.left+e.cx*k,ey=r.top+e.cy*k,a=Math.atan2(py-ey,px-ex),d=Math.min(1,Math.hypot(px-ex,py-ey)/(160*k));e.p.style.transform=`translate(${Math.cos(a)*10*d}px,${Math.sin(a)*13*d}px)`});});}
(function blink(){zebras.forEach(z=>{z.svg.classList.add('blink');setTimeout(()=>z.svg.classList.remove('blink'),150)});setTimeout(blink,2400+Math.random()*3000)})();
const LINES=['Sabato si balla! ✦','Mi fai il solletico!','Dal 1989 non smetto di ballare.','Hai già il tuo pass?','Open doors 23:30, non tardare!','Gioca con me e vinci punti ♥'];let li=0;
document.addEventListener('click',e=>{const zb=e.target.closest('[data-zebra]');if(!zb)return;const svg=$('.zebra',zb);if(!svg)return;svg.classList.remove('bounce','wiggle');void svg.getBoundingClientRect();svg.classList.add('laugh','bounce','wiggle');burst(e.clientX,e.clientY,12);vib([10,30,10]);
 const b=zb.parentElement.querySelector('.bubble');if(b){b.textContent=LINES[li++%LINES.length];b.classList.add('show');}
 setTimeout(()=>{svg.classList.remove('laugh');b&&b.classList.remove('show')},2000);});
function setTheme(t){S.theme=t;save();body.dataset.theme=t;zebras.forEach(z=>z.svg.dataset.outfit=t);const m=document.querySelector('meta[name=theme-color]');}

/* ---------- countdown ---------- */
const next=EVENTS.find(e=>e.next);
function cd(){if(!next)return;let s=Math.max(0,(new Date(next.iso)-Date.now())/1000);const d=Math.floor(s/86400);s-=d*86400;const h=Math.floor(s/3600);s-=h*3600;const m=Math.floor(s/60);
 const v={d,h,m,s:Math.floor(s-m*60)};for(const k in v){const el=$(`[data-cd=${k}]`);if(el)el.textContent=String(v[k]).padStart(2,'0')}}
cd();setInterval(cd,1000);

/* ---------- reminders (.ics) ---------- */
function ics(ev,extra=''){const st=new Date(ev.iso),en=new Date(st.getTime()+5.5*3600e3);const f=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Country Club Pontremoli//App//IT','BEGIN:VEVENT',`UID:${ev.id}-${Date.now()}@countryclub`,`DTSTAMP:${f(new Date())}`,`DTSTART:${f(st)}`,`DTEND:${f(en)}`,`SUMMARY:${ev.name} · Country Club`,'LOCATION:Via Veterani dello Sport\\, 54027 Pontremoli (MS)',`DESCRIPTION:Open doors 23:30${extra}`,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Domani si balla al Country!','TRIGGER:-P1D','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Stasera Country Club!','TRIGGER:-PT4H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
function download(name,text){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/calendar'}));a.download=name;document.body.appendChild(a);a.click();a.remove();}
function remind(id){const ev=EVENTS.find(e=>e.id===id);if(!ev||!ev.next)return;download(`country-${ev.id}.ics`,ics(ev));if(!S.reminders.includes(id)){S.reminders.push(id);save();}toast('Promemoria nel calendario ✦');vib(15);renderEvents();
 if('Notification' in window&&Notification.permission==='default')Notification.requestPermission().then(p=>{if(p==='granted')notify('Promemoria attivo','Ti avvisiamo prima della '+ev.name+'.')});}
function notify(t,b){try{if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification(t,{body:b,icon:'icon-192.png'}));else new Notification(t,{body:b})}catch(e){}}

/* ---------- events ---------- */
let ef='next';
$$('[data-ef]').forEach(c=>c.addEventListener('click',()=>{ef=c.dataset.ef;$$('[data-ef]').forEach(x=>x.classList.toggle('on',x===c));syncDrops();renderEvents();vib(8)}));
function renderEvents(){const list=EVENTS.filter(e=>ef==='next'?e.next:!e.next);
 $('#evl').innerHTML=list.map(e=>`<div class="ev glass" style="--c:${e.color}" role="button" tabindex="0" data-ev="${e.id}"><div class="ev-date"><b>${e.day}</b><span>${e.mon}</span></div><div class="ev-body"><span class="ev-tag${e.next?' next':''}">${e.next?'In arrivo':'Archivio'}</span><b>${esc(e.name)}</b><small>${esc(e.meta)}</small></div>${e.next?`<button class="bell${S.reminders.includes(e.id)?' on':''}" data-remind="${e.id}" aria-label="Promemoria">${ICON_BELL}</button>`:''}</div>`).join('')||'<p class="muted">Nessun evento.</p>';}
document.addEventListener('click',e=>{if(e.target.closest('[data-remind]'))return;const c=e.target.closest('[data-ev]');if(!c)return;const ev=EVENTS.find(x=>x.id===c.dataset.ev);
 openSheet(`<div class="eyebrow" style="color:${ev.color}">${ev.next?'In arrivo':'Archivio 2026'}</div><div class="h1" style="margin-top:8px">${esc(ev.name)}<em style="color:${ev.color}">${esc(ev.long)}</em></div>
 <div class="kv">${ICON_KV}</div><p class="muted" style="font-size:14px;line-height:1.5">${esc(ev.meta)}</p>
 <div class="stack">${ev.next?`<button class="btn primary block" data-close data-go="prenota" data-pick="${ev.id}">Mettiti in lista</button><button class="btn block" data-remind="${ev.id}">${ICON_BELL} Ricordamelo</button>`:`<button class="btn primary block" data-theme-ev="${ev.theme}" data-close>Usa il tema “${esc(ev.name)}” sulla zebra</button>`}<a class="btn block" href="https://www.instagram.com/country_club_pontremoli/" target="_blank" rel="noopener">Foto e video su Instagram</a></div>`);});
document.addEventListener('click',e=>{const t=e.target.closest('[data-theme-ev]');if(!t)return;const th=t.dataset.themeEv;const lk=LOOKS.find(l=>l[0]===th);if(lk&&S.points<lk[3]){toast(`Look ${lk[1]}: si sblocca a ${lk[3]} punti`);return}setTheme(th);toast('Tema attivato ✦');});

/* ---------- prenota ---------- */
let type='lista',pp=2;
const evSel=$('#f-ev');evSel.innerHTML=EVENTS.filter(e=>e.next).map(e=>`<option value="${e.id}">${esc(e.name)} · ${esc(e.long)}</option>`).join('');
function setType(t){type=t;$$('#seg button').forEach(b=>b.classList.toggle('on',b.dataset.type===t));$('#segdesc').textContent=TYPES[t].desc;pp=TYPES[t].pp;$('#f-pp').textContent=pp;$('#f-bday-w').hidden=t!=='compleanno';syncDrops();}
$$('#seg button').forEach(b=>b.addEventListener('click',()=>{setType(b.dataset.type);vib(8)}));
$$('[data-step]').forEach(b=>b.addEventListener('click',()=>{pp=Math.max(1,Math.min(40,pp+ +b.dataset.step));$('#f-pp').textContent=pp;vib(6)}));
setType('lista');
if(S.name)$('#f-name').value=S.name;
const code=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
$('#form').addEventListener('submit',e=>{e.preventDefault();let ok=true;
 const fld=(id,test)=>{const w=$('#'+id).closest('.field');const good=test($('#'+id).value.trim());w.classList.toggle('err',!good);if(!good)ok=false;};
 fld('f-name',v=>v.split(/\s+/).length>=2&&v.length>=4);
 fld('f-tel',v=>v.replace(/[^\d]/g,'').length>=8);
 if(type==='compleanno')fld('f-bday',v=>v.length>=2);
 if(!$('#f-ok').checked){ok=false;toast('Conferma le condizioni d’ingresso');}
 if(!ok){vib([30,40,30]);return}
 const ev=EVENTS.find(x=>x.id===evSel.value);
 const p={id:Date.now().toString(36),code:`CC-${ev.short}-${code()}`,ev:ev.id,type,name:$('#f-name').value.trim(),tel:$('#f-tel').value.trim(),pp,bday:$('#f-bday').value.trim(),note:$('#f-note').value.trim(),at:new Date().toISOString(),status:'pending'};
 S.passes.unshift(p);if(!S.name)S.name=p.name.split(' ')[0];save();renderHome();
 $('#form').reset();setType(type);$('#f-name').value=p.name;
 vib([15,40,15]);const r=app.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.45,26);
 addPoints(50,'richiesta creata');
 openSheet(`<div class="onb"><div class="eyebrow">Pass creato</div><div class="h1" style="margin-top:8px">Ci sei quasi!<em>ultimo passo</em></div></div>
 <div class="steps"><div><i>1</i><span>Copia il riepilogo della tua richiesta.</span></div><div><i>2</i><span>Invialo in DM a <b>@country_club_pontremoli</b>: il club ti conferma lì.</span></div><div><i>3</i><span>Alla porta mostra il pass con il QR.</span></div></div>
 <div class="stack"><button class="btn primary block" data-dm="${p.id}">Copia e apri Instagram</button><button class="btn block" data-close data-go="pass">Vedi il mio pass</button></div>`);});
function summary(p){const ev=EVENTS.find(x=>x.id===p.ev);return `Ciao Country! Richiesta ${TYPES[p.type].label.toUpperCase()} per ${ev.name} (${ev.long}).\nNome: ${p.name}\nPersone: ${p.pp}${p.bday?`\nFesteggiato: ${p.bday}`:''}\nTelefono: ${p.tel}${p.note?`\nNote: ${p.note}`:''}\nCodice pass: ${p.code}`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-dm]');if(!b)return;const p=S.passes.find(x=>x.id===b.dataset.dm);if(!p)return;
 try{await navigator.clipboard.writeText(summary(p));toast('Riepilogo copiato ✦ incollalo in DM')}catch(err){toast('Apri Instagram e scrivi il codice '+p.code)}
 setTimeout(()=>window.open(IG,'_blank','noopener'),500);});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b){evSel.value=b.dataset.pick}});

/* ---------- pass ---------- */
function qrSvg(text){try{const q=qrcode(0,'M');q.addData(text);q.make();return q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){return ''}}
function renderPasses(){const box=$('#passes');
 if(!S.passes.length){box.innerHTML=`<div class="empty"><div class="zb" data-zebra>${$('#onbz').innerHTML.replace(/zo-/g,'zp-')}</div><div class="h2">Ancora nessun pass</div><p>Mettiti in lista per la prossima serata: il tuo pass con QR comparirà qui.</p><button class="btn primary" data-go="prenota">Crea il mio pass →</button></div>`;refreshZebras();return}
 box.innerHTML=S.passes.map(p=>{const ev=EVENTS.find(x=>x.id===p.ev)||{};const q=qrSvg(`COUNTRYCLUB|${p.code}|${p.name}|${p.pp}|${p.type}|${p.ev}`);
 return `<article class="pass"><div class="pass-top"><div class="pass-row"><div class="logo"><b>COUNTRY</b><i style="color:#fff">club</i></div><span class="pass-st">${p.status==='pending'?'Da confermare in DM':'Confermato'}</span></div><div class="pass-ev">${esc(ev.name||'')}</div><div class="pass-dt">${esc(ev.long||'')} · 23:30</div></div>
 <div class="perf"></div><div class="pass-bot"><div class="qr">${q||`<div class="qr-fallback">${p.code}</div>`}</div><div class="pass-kv"><div><small>Nome</small><b>${esc(p.name)}</b></div><div><small>${TYPES[p.type].label}</small><b>${p.pp} ${p.pp>1?'persone':'persona'}</b></div><div><small>Codice</small><b class="pass-code">${p.code}</b></div></div></div>
 <div class="pass-act"><button class="btn sm" data-ics-pass="${p.id}">${ICON_CAL} Calendario</button><button class="btn sm" data-dm="${p.id}">${ICON_SEND} Invia al club</button><button class="btn sm" data-story-pass="${p.id}" style="grid-column:span 2">${ICON_IG} Crea la story “Io ci sarò”</button><button class="btn del" data-del="${p.id}">Elimina pass</button></div></article>`}).join('')+`<p class="note">Alza la luminosità dello schermo all’ingresso.<br>Il pass è valido dopo la conferma del club in DM.</p>`;}
document.addEventListener('click',e=>{const a=e.target.closest('[data-ics-pass]');if(a){const p=S.passes.find(x=>x.id===a.dataset.icsPass);const ev=EVENTS.find(x=>x.id===p.ev);download(`country-${p.code}.ics`,ics(ev,` · Pass ${p.code}`));toast('Aggiunto al calendario ✦')}
 const d=e.target.closest('[data-del]');if(d){const id=d.dataset.del;openSheet(`<div class="h2">Eliminare il pass?</div><p class="muted" style="margin:8px 0 16px;font-size:14px">Se hai già scritto al club, avvisalo in DM.</p><div class="stack"><button class="btn primary block" data-del-ok="${id}" data-close>Elimina</button><button class="btn block" data-close>Annulla</button></div>`)}
 const ok=e.target.closest('[data-del-ok]');if(ok){S.passes=S.passes.filter(x=>x.id!==ok.dataset.delOk);save();renderPasses();renderHome();toast('Pass eliminato')}});

/* ---------- zebra screen ---------- */
function renderPoints(){$('#ptsv').textContent=S.points;$('#t-pts').textContent=S.points+' punti';$('#t-lvl').textContent='Livello '+LEVELS[level(S.points)][1];}
function renderZebra(){const li=level(S.points),L=LEVELS[li],N=LEVELS[li+1];
 $('#lvname').textContent=L[1];$('#lvpts').textContent=S.points+' pt';
 $('#lvbar').style.width=N?Math.round((S.points-L[0])/(N[0]-L[0])*100)+'%':'100%';
 $('#lvnext').textContent=N?`Ancora ${N[0]-S.points} punti per “${N[1]}”`:'Livello massimo raggiunto!';
 $('#perks').innerHTML=L[2].map(t=>`<span>✦ ${esc(t)}</span>`).join('');
 $('#lookname').textContent='Look: '+LOOKS.find(l=>l[0]===S.theme)[1];
 $('#looks').innerHTML=LOOKS.map(([k,n,c,need])=>{const lock=S.points<need;return `<button class="lk glass${S.theme===k?' on':''}${lock?' locked':''}" style="--c:${c}" data-look="${k}">${lock?ICON_LOCK:''}<span class="sw"></span>${n}<small>${lock?need+' pt':(S.theme===k?'indossato':'libero')}</small></button>`}).join('');
 $('#best').textContent='Record: '+S.best;}
document.addEventListener('click',e=>{const b=e.target.closest('[data-look]');if(!b)return;const lk=LOOKS.find(l=>l[0]===b.dataset.look);if(S.points<lk[3]){toast(`Si sblocca a ${lk[3]} punti`);vib([20,30,20]);return}
 setTheme(lk[0]);renderZebra();const z=$('#stage .zebra');z.classList.remove('bounce');void z.getBoundingClientRect();z.classList.add('bounce','laugh');setTimeout(()=>z.classList.remove('laugh'),900);const r=z.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height*.3,16);vib(12);});

/* ---------- home ---------- */
function renderHome(){$('#hello').textContent=S.name?`Ciao, ${S.name}!`:'Ciao!';$('#avatar span').textContent=(S.name||'?')[0].toUpperCase();
 const p=S.passes[0];$('#t-pass').textContent=p?`${p.code} · da confermare`:'Nessun pass ancora';renderPoints();}

/* ---------- profile ---------- */
let deferred=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
$('#avatar').addEventListener('click',()=>{const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 openSheet(`<div class="h2">Il tuo profilo</div><div class="form" style="margin-top:14px"><div class="field"><label for="p-name">Come ti chiamiamo?</label><input id="p-name" value="${esc(S.name)}" placeholder="Il tuo nome"></div>
 <button class="btn primary block" id="p-save" data-close>Salva</button>
 <button class="btn block" id="p-install">${ICON_DL} Installa l’app sul telefono</button>
 <p class="note" id="p-ios" ${ios?'':'hidden'}>Su iPhone: tocca Condividi ↑ e poi “Aggiungi a Home”.</p>
 <button class="btn block" id="p-notif">${ICON_BELL} Attiva notifiche</button>
 <button class="btn block" id="p-reset" style="color:#ff8a8a">Azzera dati dell’app</button></div>
 <div class="socials" style="justify-content:center;margin-top:16px"><a class="btn sm" href="https://www.instagram.com/country_club_pontremoli/" target="_blank" rel="noopener">${ICON_IG} Instagram</a><a class="btn sm" href="https://www.facebook.com/share/1JTw3PBCMG/" target="_blank" rel="noopener">${ICON_FB} Facebook</a></div><p class="note">I tuoi dati restano su questo telefono.</p>`);
 $('#p-save').onclick=()=>{S.name=$('#p-name').value.trim();save();renderHome();toast('Salvato ✦')};
 $('#p-install').onclick=async()=>{if(deferred){deferred.prompt();deferred=null}else{$('#p-ios').hidden=false;toast(ios?'Usa Condividi → Aggiungi a Home':'Apri il menu del browser → Installa app')}};
 $('#p-notif').onclick=async()=>{if(!('Notification' in window)){toast('Notifiche non supportate qui');return}const p=await Notification.requestPermission();if(p==='granted'){notify('Country Club','Notifiche attive ✦ Ti ricorderemo le serate.');toast('Notifiche attive ✦')}else toast('Notifiche non attivate')};
 $('#p-reset').onclick=()=>{if(confirm('Vuoi azzerare punti, pass e preferenze?')){try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};});

/* ---------- onboarding ---------- */
function onboarding(){openSheet(`<div class="onb"><div class="zb" data-zebra>${$('#onbz').innerHTML}</div><div class="eyebrow">Benvenuto al</div><div class="h1" style="margin-top:6px">Country Club<em>la notte di Pontremoli dal 1989</em></div>
 <p>Pass con QR, lista e tavoli, promemoria delle serate e una zebra che gioca con te.</p>
 <div class="field"><label for="o-name">Come ti chiamiamo?</label><input id="o-name" placeholder="Il tuo nome" autocomplete="given-name"></div>
 <button class="btn primary block" id="o-go" style="margin-top:14px;min-height:56px">Entra · +20 punti</button></div>`,{lock:true});
 $('#o-go').onclick=()=>{S.name=$('#o-name').value.trim();S.onboarded=true;save();sheet.dataset.lock='';closeSheet();renderHome();setTimeout(()=>addPoints(20,'benvenuto'),300)};}

/* ---------- game ---------- */
const G=$('#game'),cv=$('#cv'),ctx=cv.getContext('2d'),panel=$('#g-panel');
const HP=new Path2D('M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z');
let gs=null,img=new Image(),raf=0,W=0,Hh=0,dpr=1;
function size(){const r=G.getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);W=r.width;Hh=r.height;cv.width=W*dpr;cv.height=Hh*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
function openGame(){img.src=SPRITES[S.theme];G.classList.add('show');size();gs=null;drawBg(0);
 panel.style.display='';panel.innerHTML=`<div class="eyebrow">Mini-game</div><div class="h1" style="margin-top:6px">Cuori in pista</div><p>Trascina la zebra e prendi i cuori. Evita le nuvole nere! 45 secondi, 3 vite.</p>
 <div class="g-legend"><span><svg width="18" height="18" viewBox="0 0 24 24" style="color:var(--accent)"><path fill="currentColor" d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z"/></svg>+10</span><span>🪩 +30</span><span>☁️ −1 vita</span></div>
 <button class="btn primary block" id="g-start" style="min-height:56px">Gioca</button>`;$('#g-start').onclick=startGame;vib(10);}
function closeGame(){cancelAnimationFrame(raf);G.classList.remove('show');gs=null;renderZebra();}
$('#g-x').onclick=closeGame;
function startGame(){panel.style.display='none';gs={x:W/2,tx:W/2,score:0,lives:3,t:45,items:[],spawn:0,last:performance.now(),hit:0,pops:[]};updHud();raf=requestAnimationFrame(step);vib(15)}
const move=e=>{if(!gs)return;const r=cv.getBoundingClientRect();gs.tx=Math.max(40,Math.min(W-40,e.clientX-r.left))};
cv.addEventListener('pointerdown',move);cv.addEventListener('pointermove',move);
addEventListener('keydown',e=>{if(!gs)return;if(e.key==='ArrowLeft')gs.tx=Math.max(40,gs.tx-60);if(e.key==='ArrowRight')gs.tx=Math.min(W-40,gs.tx+60)});
function updHud(){$('#g-score').textContent=gs.score+' pt';$('#g-lives').textContent='♥'.repeat(gs.lives)+'♡'.repeat(3-gs.lives);$('#g-time').textContent=Math.ceil(gs.t)+'s'}
function drawBg(t){const g=ctx.createLinearGradient(0,0,0,Hh);const ac=(LOOKS.find(l=>l[0]===S.theme)||LOOKS[0])[2];g.addColorStop(0,'#06040a');g.addColorStop(1,ac+'55');ctx.fillStyle=g;ctx.fillRect(0,0,W,Hh);
 ctx.save();ctx.globalAlpha=.06;ctx.fillStyle='#fff';for(let i=-2;i<14;i++){ctx.beginPath();const x=i*60+((t/40)%60);ctx.moveTo(x,0);ctx.lineTo(x+24,0);ctx.lineTo(x+24-Hh*.4,Hh);ctx.lineTo(x-Hh*.4,Hh);ctx.fill()}ctx.restore();
 ctx.save();for(let i=0;i<6;i++){const bx=(i+.5)*W/6;const gr=ctx.createRadialGradient(bx,Hh-20,0,bx,Hh-20,90);gr.addColorStop(0,ac+'66');gr.addColorStop(1,'transparent');ctx.fillStyle=gr;ctx.fillRect(bx-90,Hh-110,180,110)}ctx.restore();return ac}
function step(now){if(!gs)return;const dt=Math.min(.05,(now-gs.last)/1000);gs.last=now;gs.t-=dt;const prog=1-gs.t/45;
 gs.x+=(gs.tx-gs.x)*Math.min(1,dt*14);gs.spawn+=dt;
 if(gs.spawn>.62-prog*.32){gs.spawn=0;const r=Math.random();gs.items.push({x:30+Math.random()*(W-60),y:-30,vy:150+prog*170+Math.random()*60,k:r<.18+prog*.08?'bad':r<.3+prog*.08?'star':'heart',rot:Math.random()*6})}
 const ac=drawBg(now);const zy=Hh-140,zw=96;
 for(const it of gs.items){it.y+=it.vy*dt;it.rot+=dt*2;
  if(!it.done&&it.y>zy+10&&it.y<zy+70&&Math.abs(it.x-gs.x)<zw*.5){it.done=true;
   if(it.k==='bad'){gs.lives--;gs.hit=.4;vib([40,30,40])}else{const v=it.k==='star'?30:10;gs.score+=v;gs.pops.push({x:it.x,y:it.y,t:0,v});vib(8)}updHud()}
  if(it.done)continue;ctx.save();ctx.translate(it.x,it.y);
  if(it.k==='heart'){ctx.scale(1.4,1.4);ctx.translate(-12,-12);ctx.shadowColor=ac;ctx.shadowBlur=14;ctx.fillStyle=ac;ctx.fill(HP)}
  else if(it.k==='star'){ctx.rotate(it.rot);const r=15;const g=ctx.createRadialGradient(-5,-5,2,0,0,r);g.addColorStop(0,'#fff');g.addColorStop(1,'#9aa');ctx.fillStyle=g;ctx.shadowColor='#fff';ctx.shadowBlur=18;ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=1;for(let a=-r;a<r;a+=6){ctx.beginPath();ctx.moveTo(-r,a);ctx.lineTo(r,a);ctx.stroke();ctx.beginPath();ctx.moveTo(a,-r);ctx.lineTo(a,r);ctx.stroke()}}
  else{ctx.fillStyle='#2a2430';for(const [cx,cy,cr] of [[-10,0,12],[6,-4,14],[16,4,10],[0,6,12]]){ctx.beginPath();ctx.arc(cx,cy,cr,0,7);ctx.fill()}ctx.fillStyle='#ffd21f';ctx.beginPath();ctx.moveTo(2,10);ctx.lineTo(-6,26);ctx.lineTo(2,24);ctx.lineTo(-2,38);ctx.lineTo(10,20);ctx.lineTo(3,22);ctx.closePath();ctx.fill()}
  ctx.restore()}
 gs.items=gs.items.filter(i=>!i.done&&i.y<Hh+50);
 ctx.save();if(gs.hit>0){gs.hit-=dt;ctx.globalAlpha=.5+.5*Math.sin(now/30)}
 if(img.complete)ctx.drawImage(img,gs.x-zw/2,zy,zw,zw*1.1);ctx.restore();
 for(const p of gs.pops){p.t+=dt;ctx.globalAlpha=Math.max(0,1-p.t*1.5);ctx.fillStyle='#fff';ctx.font='700 18px Inter, sans-serif';ctx.textAlign='center';ctx.fillText('+'+p.v,p.x,p.y-p.t*60);ctx.globalAlpha=1}
 gs.pops=gs.pops.filter(p=>p.t<.7);
 updHud();
 if(gs.t<=0||gs.lives<=0)return endGame();
 raf=requestAnimationFrame(step)}
function endGame(){const sc=gs.score,earned=Math.min(100,Math.round(sc/10)),rec=sc>S.best;if(rec)S.best=sc;save();gs=null;
 panel.style.display='';panel.innerHTML=`<div class="eyebrow">${rec?'Nuovo record!':'Fine partita'}</div><div class="g-big" style="margin:10px 0">${sc}</div><p>${earned?`Hai guadagnato <b>+${earned} punti</b> zebra.`:'Prendi più cuori per guadagnare punti!'}<br>Record: ${S.best}</p><div class="stack"><button class="btn primary block" id="g-again">Rigioca</button><button class="btn block" id="g-close">Chiudi</button></div>`;
 $('#g-again').onclick=startGame;$('#g-close').onclick=closeGame;if(earned)setTimeout(()=>addPoints(earned,'mini-game'),400);if(rec){const r=app.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,24)}}
addEventListener('resize',()=>{if(G.classList.contains('show'))size()});

/* ---------- invita + story ---------- */
document.addEventListener('click',async e=>{
  if(e.target.closest('[data-share]')){const d={title:'Christmas Party · Country Club',text:'Sabato 19 Dicembre, open doors 23:30. Ci vieni?',url:'https://www.instagram.com/country_club_pontremoli/'};
    try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.text+' '+d.url);toast('Invito copiato ✦')}}catch(err){}}
  const st=e.target.closest('[data-story],[data-story-pass]');if(st){const p=st.dataset.storyPass?S.passes.find(x=>x.id===st.dataset.storyPass):S.passes.find(x=>x.ev==='xmas');story(p,st);}
});
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function story(p,btn){const ev=EVENTS.find(e=>e.id===(p?p.ev:'xmas'))||EVENTS[0];const ac=(LOOKS.find(l=>l[0]===S.theme)||LOOKS[0])[2];
  if(btn){btn.disabled=true;setTimeout(()=>btn.disabled=false,1500)}
  try{await Promise.all(["120px Anton","120px 'Permanent Marker'","700 40px Inter"].map(f=>document.fonts.load(f)))}catch(e){}
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  let g=x.createRadialGradient(W*.75,260,40,W*.5,H*.4,H*.9);g.addColorStop(0,ac);g.addColorStop(.45,'#3a0710');g.addColorStop(1,'#0b0809');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.save();x.globalAlpha=.07;x.fillStyle='#fff';for(let i=-6;i<22;i++){x.beginPath();const sx=i*90;x.moveTo(sx,0);x.lineTo(sx+40,0);x.lineTo(sx+40-H*.45,H);x.lineTo(sx-H*.45,H);x.fill()}x.restore();
  x.textAlign='center';x.fillStyle='#f6f1ea';x.font="130px Anton, Impact, sans-serif";x.fillText('COUNTRY',W/2,250);
  x.fillStyle='rgba(246,241,234,.85)';x.font="62px 'Permanent Marker', cursive";x.fillText('club · dal 1989',W/2,330);
  try{const img=await loadImg(SPRITES[S.theme]||SPRITES.natale);const zw=660;x.save();x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=60;x.shadowOffsetY=30;x.drawImage(img,W/2-zw/2,450,zw,zw*1.1);x.restore()}catch(e){}
  x.save();x.translate(W/2,1390);x.rotate(-.06);x.shadowColor=ac;x.shadowBlur=40;x.fillStyle='#fff';x.font="150px 'Permanent Marker', cursive";x.fillText('Io ci sarò!',0,0);x.restore();
  x.fillStyle='#f6f1ea';x.font="104px Anton, Impact, sans-serif";x.fillText(ev.name.toUpperCase(),W/2,1560);
  x.fillStyle=ac;x.font="64px 'Permanent Marker', cursive";x.fillText(ev.long,W/2,1650);
  x.fillStyle='rgba(246,241,234,.8)';x.font="600 40px Inter, sans-serif";x.fillText('Open doors 23:30 · Pontremoli',W/2,1730);
  if(p&&p.name){x.font="700 38px Inter, sans-serif";x.fillStyle='#fff';x.fillText(`${p.name.split(' ')[0]} + ${p.pp-1>0?p.pp-1+' amici':'si balla'}`,W/2,1800)}
  x.fillStyle='rgba(246,241,234,.6)';x.font="600 34px Inter, sans-serif";x.fillText('@country_club_pontremoli  ·  #discocountry',W/2,1872);
  let blob;try{blob=await new Promise(r=>c.toBlob(r,'image/png'))}catch(e){}
  if(!blob){toast('Impossibile creare l’immagine');return}
  const file=new File([blob],'country-story.png',{type:'image/png'}),url=URL.createObjectURL(blob);
  const canFiles=!!(navigator.canShare&&navigator.canShare({files:[file]}));
  openSheet(`<div class="eyebrow">La tua story</div><div class="h2" style="margin:4px 0 12px">Io ci sarò!</div><img class="story-img" src="${url}" alt="Story Io ci sarò"><div class="stack">${canFiles?'<button class="btn primary block" id="st-share">'+ICON_IG+' Condividi</button>':''}<a class="btn block" href="${url}" download="country-story.png">Scarica immagine</a><button class="btn block" data-close>Chiudi</button></div><p class="note">Su iPhone puoi anche tenere premuto sull’immagine → “Salva in Foto”.</p>`);
  const sb=$('#st-share');if(sb)sb.onclick=async()=>{try{await navigator.share({files:[file],title:'Io ci sarò!'})}catch(e){}};
  if(!S.story){S.story=true;save();setTimeout(()=>addPoints(20,'prima story'),900)}}

/* ---------- boot ---------- */
body.dataset.theme=S.theme;refreshZebras();renderHome();renderEvents();
const h=location.hash.slice(1);if(h&&$('#s-'+h))go(h,false);else history.replaceState({tab:'home'},'','#home');
const pre=$('#pre');let preDone=false;const hidePre=()=>{if(preDone)return;preDone=true;pre.classList.add('done');setTimeout(()=>{pre.remove();if(!S.onboarded)onboarding()},reduce?0:900)};
if(document.readyState==='complete')setTimeout(hidePre,reduce?0:900);else addEventListener('load',()=>setTimeout(hidePre,reduce?0:900));setTimeout(hidePre,3200);
setTimeout(syncDrops,300);
(function loop(){if(zd){zd=false;track()}requestAnimationFrame(loop)})();
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
