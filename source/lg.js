
/* ===== Liquid Glass runtime (web port di expo-glass-effect) ===== */
(()=>{
if(document.documentElement.classList.contains('capture'))return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const ua=navigator.userAgent;
const chromium=!!(navigator.userAgentData&&navigator.userAgentData.brands&&navigator.userAgentData.brands.some(b=>/Chromium|Google Chrome|Microsoft Edge/.test(b.brand)))||(/Chrome\//.test(ua)&&!/Edg\/|OPR\//.test(ua)&&!/iPhone|iPad/.test(ua));
if(chromium&&!reduce&&matchMedia('(pointer:fine)').matches)document.documentElement.classList.add('lg-refract');
/* filtri SVG di rifrazione */
const svg=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<filter id="lg-refract" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="n"/><feGaussianBlur in="n" stdDeviation="3" result="s"/><feDisplacementMap in="SourceGraphic" in2="s" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="lg-refract-clear" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.016" numOctaves="1" seed="3" result="n"/><feGaussianBlur in="n" stdDeviation="2" result="s"/><feDisplacementMap in="SourceGraphic" in2="s" scale="28" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs></svg>`;
document.body.insertAdjacentHTML('beforeend',svg);

/* GlassView: attach({glass:'regular'|'clear', tint, interactive}) */
function attach(el,o){if(el._lg||el.closest('[data-no-glass]'))return;el._lg=1;el.classList.add('lg');
  el.dataset.glass=el.dataset.glass||o.glass||'regular';
  if(o.tint)el.style.setProperty('--lg-tint',o.tint);
  if(o.interactive)el.dataset.interactive='';if(o.bar)el.classList.add('lg-bar');
  const rim=document.createElement('span');rim.className='lg-rim';rim.setAttribute('aria-hidden','true');
  const light=document.createElement('span');light.className='lg-light';light.setAttribute('aria-hidden','true');
  el.prepend(light);el.append(rim);
  let pressed=false;
  const pos=e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    el.style.setProperty('--lg-x',x+'px');el.style.setProperty('--lg-y',y+'px');
    el.style.setProperty('--lg-ang',(Math.atan2(y-r.height/2,x-r.width/2)*180/Math.PI+90)+'deg');return{r,x,y}};
  el.addEventListener('pointermove',e=>{const {r,x,y}=pos(e);if(!pressed||!o.interactive||reduce)return;
    const nx=Math.max(-1,Math.min(1,(x-r.width/2)/(r.width/2))),ny=Math.max(-1,Math.min(1,(y-r.height/2)/(r.height/2)));
    const k=r.width>200?.5:1;
    el.style.scale=`${1.06+Math.abs(nx)*.05*k-Math.abs(ny)*.02} ${1.06+Math.abs(ny)*.06-Math.abs(nx)*.03*k}`;
    el.style.translate=`${nx*4*k}px ${ny*3}px`;},{passive:true});
  el.addEventListener('pointerdown',e=>{pos(e);if(!o.interactive||reduce)return;pressed=true;el.classList.add('lg-press');el.style.scale='1.07 1.05';});
  const up=()=>{if(!pressed)return;pressed=false;el.classList.remove('lg-press');el.style.scale='';el.style.translate='';};
  el.addEventListener('pointerup',up);el.addEventListener('pointerleave',up);el.addEventListener('pointercancel',up);
}
const T=window.LG_TARGETS||[];
const scan=root=>{for(const [sel,o] of T){(root.matches&&root.matches(sel)?[root]:[]).concat([...(root.querySelectorAll?root.querySelectorAll(sel):[])]).forEach(el=>{if(o.skip&&el.closest(o.skip))return;attach(el,o)})}};
scan(document);
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)scan(n)}))).observe(document.body,{childList:true,subtree:true});

/* GlassContainer: gocciola che si stira e si fonde tra i tasti */
window.LGmorph=function(drop,target,pad=0){if(!drop)return;if(!target){drop.style.opacity=0;return}
  const L=target.offsetLeft-pad,Tp=target.offsetTop-pad,W=target.offsetWidth+pad*2,H=target.offsetHeight+pad*2;
  const shown=drop.style.opacity==='1'&&drop.style.width;
  if(shown&&!reduce){const cl=parseFloat(drop.style.left),cw=parseFloat(drop.style.width),ul=Math.min(cl,L),ur=Math.max(cl+cw,L+W);
    if(Math.abs(cl-L)>1)drop.animate([{left:cl+'px',width:cw+'px',scale:'1 1'},{left:ul+'px',width:(ur-ul)+'px',scale:'1 .84',offset:.38},{left:L+'px',width:W+'px',scale:'1 1'}],{duration:620,easing:'cubic-bezier(.3,.9,.25,1.12)'});}
  Object.assign(drop.style,{left:L+'px',top:Tp+'px',width:W+'px',height:H+'px',opacity:'1'});};
})();
