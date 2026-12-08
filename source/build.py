import re, math, random, datetime, pathlib
random.seed(7)
D = pathlib.Path(__file__).parent

ACC = {'natale':'#ff3b4e','halloween':'#ff7a1a','fluo':'#3dff9a','schiuma':'#53dcff','medieval':'#ffcc33','estate':'#ff2d8a'}
SKIN, INK = '#f4efe8', '#141012'

def mirror(d):
    out=[]; idx=0
    for t in re.findall(r'[A-Za-z]|-?\d+(?:\.\d+)?', d):
        if t.isalpha(): out.append(t); idx=0
        else:
            v=float(t)
            if idx%2==0: v=400-v
            out.append('%g'%v); idx+=1
    return ' '.join(out)

HEAD="M200 78 C292 78 324 150 318 222 C314 272 296 300 292 336 L108 336 C104 300 86 272 82 222 C76 150 108 78 200 78 Z"
SIDE=["M82 170 Q118 178 134 212 L122 220 Q106 192 78 190 Z","M80 236 Q114 242 128 270 L116 278 Q102 256 80 256 Z","M92 292 Q118 298 128 320 L116 326 Q106 310 90 310 Z"]
CENTER=["M200 124 L130 84 L120 100 L200 146 L280 100 L270 84 Z","M200 166 L112 118 L102 134 L200 188 L298 134 L288 118 Z","M150 250 Q200 268 250 250 L248 262 Q200 280 152 262 Z"]

def acc_svg(name, pid, static):
    a = ACC[name]
    tag = '' if static else f' data-acc="{name}"'
    if name=='natale':
        return f'''<g{tag}><path d="M104 128 C122 50 246 24 300 66 C334 92 350 130 356 172 C340 154 318 124 292 114 Z" fill="#d81f35"/><path d="M250 50 C300 66 334 104 350 160 C336 140 318 116 296 108 Z" fill="#a8122a"/><rect x="96" y="100" width="214" height="36" rx="18" transform="rotate(-7 203 118)" fill="#fff"/><circle cx="356" cy="176" r="21" fill="#fff"/></g>'''
    if name=='halloween':
        h="M150 108 C124 90 116 56 132 26 C138 60 156 80 180 94 Z"
        return f'<g{tag} fill="#ff4d1a"><path d="{h}"/><path d="{mirror(h)}"/></g>'
    if name=='fluo':
        st = f'stroke="{a}"' if static else 'class="halo-ring"'
        return f'<g{tag}><ellipse cx="200" cy="24" rx="72" ry="13" fill="none" {st} stroke-width="7" filter="url(#{pid}-glow)"/></g>'
    if name=='schiuma':
        bs=[(58,126,18),(342,92,14),(336,300,22),(66,334,12),(372,216,9),(36,232,10),(300,40,8)]
        return f'<g{tag}>'+''.join(f'<circle class="bub" cx="{x}" cy="{y}" r="{r}" fill="rgba(255,255,255,.14)" stroke="rgba(255,255,255,.75)" stroke-width="2"/>' for x,y,r in bs)+'</g>'
    if name=='medieval':
        return f'''<g{tag}><path d="M146 92 L152 30 L176 60 L200 18 L224 60 L248 30 L254 92 Z" fill="#ffcc33" stroke="#a8740a" stroke-width="3" stroke-linejoin="round"/><rect x="146" y="80" width="108" height="16" rx="4" fill="#e6b422"/><circle cx="176" cy="88" r="5" fill="#d81f35"/><circle cx="200" cy="88" r="6" fill="#2f7bff"/><circle cx="224" cy="88" r="5" fill="#d81f35"/></g>'''
    return f'<g{tag}></g>'

def zebra(pid, outfit='natale', static=False, lid=0.0, laugh=False, zzz=False, cls=''):
    a = ACC[outfit]
    lens = f'fill="{a}" fill-opacity=".34" stroke="{a}" stroke-width="7"' if static else 'class="lens"'
    frame = f'stroke="{a}" fill="none" stroke-width="6" stroke-linecap="round"' if static else 'class="frame"'
    cheek = f'fill="{a}" opacity=".28"' if static else 'class="cheek"'
    mane_fill = a if (static and outfit=='fluo') else INK
    ear = lambda cx,rot,c: f'<g class="ear {c}"><ellipse cx="{cx}" cy="92" rx="30" ry="62" transform="rotate({rot} {cx} 92)" fill="{SKIN}"/><ellipse cx="{cx}" cy="98" rx="14" ry="40" transform="rotate({rot} {cx} 98)" fill="{INK}"/></g>'
    stripes = ''.join(f'<path d="{p}"/>' for p in CENTER + SIDE + [mirror(s) for s in SIDE])
    def eye(cx):
        lid_el = ''
        if static:
            if lid>0: lid_el=f'<ellipse cx="{cx}" cy="206" rx="27" ry="31" fill="#e9dfd4" transform="translate(0 175) scale(1 {lid}) translate(0 -175)"/>'
        else:
            lid_el=f'<ellipse class="lid" cx="{cx}" cy="206" rx="27" ry="31" fill="#e9dfd4"/>'
        py = 214 if (static and lid>0.5) else 210
        return f'<g class="eye"><ellipse class="sclera" cx="{cx}" cy="206" rx="25" ry="29" fill="#fff"/><g class="pupil"><circle cx="{cx}" cy="{py}" r="13" fill="#0b0809"/><circle cx="{cx+5}" cy="{py-6}" r="4.5" fill="#fff"/></g>{lid_el}</g>'
    mouth_t = ' transform="translate(200 362) scale(1.12 1.5) translate(-200 -362)"' if (static and laugh) else ''
    accs = acc_svg(outfit,pid,True) if static else ''.join(acc_svg(k,pid,False) for k in ACC)
    z = ''
    if zzz or not static:
        zf = f'fill="{a}" font-family="Permanent Marker, cursive" font-size="30"' if static else 'class="zzz"'
        z = f'<text {zf} x="312" y="88">z<tspan dx="4" dy="-16">z</tspan><tspan dx="4" dy="-18" font-size="40">Z</tspan></text>'
    outfit_attr = '' if static else f' data-outfit="{outfit}"'
    return f'''<svg class="zebra {cls}"{outfit_attr} viewBox="0 0 400 440" role="img" aria-label="Zebra, mascotte del Country Club">
<defs><clipPath id="{pid}-hc"><path d="{HEAD}"/></clipPath><filter id="{pid}-glow" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<ellipse cx="200" cy="430" rx="118" ry="9" fill="#000" opacity=".45"/>
<g class="z-head">
{ear(112,-28,'ear-l')}{ear(288,28,'ear-r')}
<path class="mane" d="M160 104 L170 38 L186 86 L200 22 L214 86 L230 38 L240 104 Z" fill="{mane_fill}"/>
<path d="{HEAD}" fill="{SKIN}"/>
<g clip-path="url(#{pid}-hc)" fill="{INK}">{stripes}</g>
<ellipse cx="200" cy="338" rx="104" ry="72" fill="#2a2326"/>
<ellipse cx="200" cy="312" rx="78" ry="26" fill="#3b3236" opacity=".8"/>
<ellipse cx="172" cy="330" rx="10" ry="6" transform="rotate(-18 172 330)" fill="#0b0809"/><ellipse cx="228" cy="330" rx="10" ry="6" transform="rotate(18 228 330)" fill="#0b0809"/>
<g class="mouth"{mouth_t}><path d="M146 362 Q200 424 254 362 Q200 380 146 362 Z" fill="#c3102f"/><path d="M160 367 Q200 380 240 367 L238 375 Q200 388 162 375 Z" fill="#fff"/><ellipse cx="200" cy="386" rx="20" ry="7" fill="#ff7b96"/></g>
<circle cx="110" cy="276" r="15" {cheek}/><circle cx="290" cy="276" r="15" {cheek}/>
{eye(156)}{eye(244)}
<g class="shades"><rect x="116" y="174" width="80" height="64" rx="26" {lens}/><rect x="204" y="174" width="80" height="64" rx="26" {lens}/><path d="M196 194 Q200 186 204 194" {frame}/><path d="M116 192 L90 180" {frame}/><path d="M284 192 L310 180" {frame}/><path d="M132 188 L150 183" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/><path d="M220 188 L238 183" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/></g>
{accs}
</g>
{z}
</svg>'''

def stripes_bg():
    ps=[]
    for i in range(20):
        x=-100+i*95
        ps.append(f'<path d="M{x} -60 C{x+70} 260 {x-70} 560 {x+50} 1100" stroke="rgba(255,255,255,.035)" stroke-width="{30+(i%3)*8}" fill="none"/>')
    return '<svg class="stripes-bg" viewBox="0 0 1700 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+''.join(ps)+'</svg>'

def fvisual():
    ps=''.join(f'<path d="M{-80+i*70} -20 C{-20+i*70} 160 {-140+i*70} 300 {-60+i*70} 480" stroke="rgba(0,0,0,.22)" stroke-width="22" fill="none"/>' for i in range(10))
    flakes=''.join(f'<circle class="snow" cx="{random.randint(10,590)}" cy="{random.randint(-20,420)}" r="{random.choice([1.5,2,2.5,3])}" opacity="{random.choice([.4,.6,.9])}" style="animation-duration:{random.randint(6,14)}s;animation-delay:-{random.randint(0,12)}s"/>' for _ in range(40))
    return f'<svg class="fv" viewBox="0 0 600 460" preserveAspectRatio="xMidYMid slice">{ps}{flakes}</svg>'

EVENTS=[
 ('natale','next autunno','In arrivo','Sab 19 Dic','Christmas Party','Open doors 23:30 · Ingresso con consumazione 10€','#ff3b4e'),
 ('halloween','autunno','Archivio','31 Ottobre','Halloween Night','Open doors 23:30 · In console Fulvio Romiti','#ff7a1a'),
 ('estate','estate','Archivio','5 Settembre','Chiusura stagione estiva','Open doors 23:30 · In console Fulvio Romiti','#ff2d8a'),
 ('medieval','estate','Archivio','21 | 22 Ago','Medieval Party','Venerdì e sabato · In console Fulvio Romiti','#ffcc33'),
 ('schiuma','estate','Archivio','13 Agosto','Fluo White Party','Open doors 23:30 · In console Fulvio Romiti','#9fe8ff'),
 ('estate','estate','Archivio','30 Luglio','Trafficlight Party','Rosso, giallo o verde? · In console Fulvio Romiti','#ffd21f'),
 ('schiuma','estate','Archivio','16 Luglio','Schiuma Party','Open doors 23:30 · In console Fulvio Romiti','#53dcff'),
 ('fluo','estate','Archivio','2 Luglio','Fluo Party','Open doors 23:30 · In console Fulvio Romiti','#b46bff'),
]
def events():
    out=[]
    for th,cat,tag,date,name,meta,c in EVENTS:
        nx=' next' if tag=='In arrivo' else ''
        out.append(f'<button class="ev" style="--c:{c}" data-theme="{th}" data-cat="{cat}" data-cursor="Tema"><div class="ev-top"><span class="pill{nx}">{tag}</span><span>2026</span></div><div class="ev-mid"><div class="ev-date">{date}</div><div class="ev-name">{name}</div><div class="ev-meta">{meta}</div><div class="ev-more"><span class="dot"></span>Attiva il tema della serata →</div></div></button>')
    return ''.join(out)

OUTFITS=[('natale','Natale','Cappello e brillantini'),('halloween','Halloween','Cornetti da diavolo'),('fluo','Fluo','Aureola al neon'),('schiuma','Schiuma','Bolle ovunque'),('medieval','Medieval','Corona da re'),('estate','Estate','Solo occhiali, pura estate')]
def outfits():
    return ''.join(f'<button class="outfit glass{" on" if k=="natale" else ""}" style="--c:{ACC[k]}" data-theme="{k}" aria-pressed="{"true" if k=="natale" else "false"}" data-cursor="Indossa"><span class="sw"></span><span><b>{n}</b><small>{s}</small></span></button>' for k,n,s in OUTFITS)

CAM='<svg class="cam" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.5"><path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.8l1.4-2h6.6l1.4 2h1.8A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><circle cx="12" cy="13" r="4"/></svg>'
TILES=[('Schiuma Party','16 luglio','#53dcff'),('Fluo White','13 agosto','#e9f4ff'),('Trafficlight','30 luglio','#ffd21f'),('Halloween Night','31 ottobre','#ff7a1a'),('Medieval Party','21–22 agosto','#ffcc33'),('Fluo Party','2 luglio','#b46bff'),('Chiusura estiva','5 settembre','#ff2d8a'),('Christmas Party','19 dicembre','#ff3b4e')]
import base64
def img64(name):
    p=D/'photos'/(name+'.jpg')
    return 'data:image/jpeg;base64,'+base64.b64encode(p.read_bytes()).decode() if p.exists() else ''
TILE_PH={'Schiuma Party':'schiuma','Fluo White':'fluowhite','Trafficlight':'traffic','Halloween Night':'halloween','Medieval Party':'medieval','Fluo Party':'fluo','Chiusura estiva':'chiusura','Christmas Party':'xmas'}
def tiles():
    out=[]
    for n,d,c in TILES:
        src=img64(TILE_PH.get(n,''))
        sub='presto le foto' if n=='Christmas Party' else 'foto'
        if src: out.append(f'<a class="tile has-photo" style="--c:{c}" href="https://www.instagram.com/country_club_pontremoli/" target="_blank" rel="noopener" data-cursor="Apri"><div class="ph" role="img" aria-label="{n}, {d}" style="background-image:url({src})"></div><figcaption class="glass"><span><b>{n}</b><span>{d} · {sub}</span></span><i>↗</i></figcaption></a>')
        else: out.append(f'<figure class="tile" style="--c:{c}"><div class="ph"></div>{CAM}<figcaption class="glass"><span><b>{n}</b><span>{d} · foto</span></span><i>↗</i></figcaption></figure>')
    return ''.join(out)

def map_svg():
    roads=['M-20 300 C120 280 220 330 340 250 S560 120 640 150','M120 -20 C140 120 200 200 260 260 S330 420 360 480','M-20 120 C100 140 200 90 320 110 S520 60 640 40','M420 -20 C400 100 450 200 520 260 S600 380 640 400','M-20 420 C120 380 260 420 380 360']
    s=''.join(f'<path d="{d}" stroke="rgba(255,255,255,.10)" stroke-width="{w}" fill="none" stroke-linecap="round"/>' for d,w in zip(roads,[14,10,8,8,6]))
    s+='<path d="M-20 200 C80 230 160 170 250 200 S420 260 500 210 S600 180 640 190" stroke="color-mix(in srgb,var(--accent) 45%,transparent)" stroke-width="16" fill="none" stroke-linecap="round" opacity=".35"/>'
    grid=''.join(f'<path d="M{x} 0 V480" stroke="rgba(255,255,255,.035)"/>' for x in range(0,640,40))+''.join(f'<path d="M0 {y} H640" stroke="rgba(255,255,255,.035)"/>' for y in range(0,480,40))
    blocks=''.join(f'<rect x="{random.randint(0,600)}" y="{random.randint(0,440)}" width="{random.randint(20,60)}" height="{random.randint(16,40)}" rx="6" fill="rgba(255,255,255,.035)"/>' for _ in range(26))
    return f'<svg class="roads" viewBox="0 0 640 480" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{grid}{blocks}{s}</svg>'
PIN='<svg width="54" height="70" viewBox="0 0 54 70"><defs><clipPath id="pc"><path d="M27 2C13 2 2 13 2 27c0 19 25 41 25 41s25-22 25-41C52 13 41 2 27 2z"/></clipPath></defs><path d="M27 2C13 2 2 13 2 27c0 19 25 41 25 41s25-22 25-41C52 13 41 2 27 2z" fill="#f4efe8"/><g clip-path="url(#pc)" stroke="#141012" stroke-width="5"><path d="M-5 14 L60 2"/><path d="M-5 30 L60 18"/><path d="M-5 46 L60 34"/><path d="M-5 62 L60 50"/></g><circle cx="27" cy="26" r="11" fill="var(--accent)" stroke="#141012" stroke-width="3"/></svg>'

IC=lambda p:f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{p}</svg>'
ICONS={
 'I_CLOCK':IC('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 'I_TICKET':IC('<path d="M3 9a2 2 0 0 0 0 6v3a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-3a2 2 0 0 1 0-6V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1z"/><path d="M14 5v14" stroke-dasharray="2 2"/>'),
 'I_PIN':IC('<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
 'I_CAL':IC('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>'),
 'I_SHARE':IC('<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/>'),
 'I_MUSIC':IC('<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>'),
 'I_IG':IC('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/>'),
 'I_FB':IC('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'),
}
M1=' '.join(f'<span>{t}</span><i>✦</i>' for t in ['#DISCOCOUNTRY','CHRISTMAS PARTY · 19.12','OPEN DOORS 23:30','DAL 1989','PONTREMOLI','IN CONSOLE FULVIO ROMITI']*2)
M2=' '.join(f'<span>{t}</span><i>♥</i>' for t in ['Halloween Night','Schiuma Party','Fluo White','Trafficlight','Medieval Party','Fluo Party','Chiusura estiva']*2)

def countdown(now):
    t=datetime.datetime(2026,12,19,23,30)
    s=int((t-now).total_seconds()); d=s//86400; s-=d*86400; h=s//3600; s-=h*3600; m=s//60
    return dict(CD_D=f'{d:02d}',CD_H=f'{h:02d}',CD_M=f'{m:02d}',CD_S=f'{s-m*60:02d}')

def build(htmlclass, out, now=datetime.datetime(2026,12,8,11,0)):
    static = 'capture' in htmlclass
    t=(D/'template.html').read_text()
    rep={'HTMLCLASS':htmlclass,'STRIPES':stripes_bg(),'ZH':zebra('zh','natale',static=static),'ZW':zebra('zw','natale',static=static),
         'FVISUAL':fvisual(),'EVENTS':events(),'OUTFITS':outfits(),'TILES':tiles(),'BANNER':img64('xmas_banner'),'MAP':map_svg(),'PIN':PIN,'MARQ1':M1,'MARQ2':M2,
         'JS':(D/'app.js').read_text()}
    rep.update(ICONS); rep.update(countdown(now))
    from appbuild import I as AI, EV, sprite, JSI
    for k in ['I_QR','I_STAR','I_HEART','I_LIST','I_TABLE','I_CAKE']: rep[k]=AI[k]
    import json as _j
    if not static:
        ic={'cal':JSI['ICON_CAL'],'send':JSI['ICON_SEND'],'lock':JSI['ICON_LOCK'],'ig':ICONS['I_IG']}
        plus='<script>'+(D/'vendor'/'qrcode.js').read_text()+'\ntry{qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"]}catch(e){}</script>'
        plus+='<script>window.CC_EVENTS='+_j.dumps(EV,ensure_ascii=False)+';window.CC_SPRITES='+_j.dumps({k:sprite(k) for k in ACC})+';window.CC_ICONS='+_j.dumps(ic)+';</script>'
        plus+='<script>'+(D/'site_plus.js').read_text()+'</script>'
        rep['JS']=rep['JS']+'\n</script>'+plus+'<script>'
    for k,v in rep.items(): t=t.replace('{{'+k+'}}',v)
    assert '{{' not in t, re.findall(r'\{\{\w+\}\}',t)
    if not static:
        site_css='.nav-pill.lg-drop{transition:opacity .3s;border:0}.filters.has-drop .chip.on{background:none;color:#fff;box-shadow:none}.filters .chip{position:relative;z-index:1}.filters .lg-drop{background:radial-gradient(120% 90% at 50% -10%,rgba(255,255,255,.4),transparent 60%),rgba(246,241,234,.16)}.lg.lg.primary{--lg-ta:82%;--lg-tb:42%}.nav,.nav.hide{transform:translateX(-50%)!important}.lg.lg.nav.scrolled,.lg.lg.mcta{background:radial-gradient(130% 85% at 50% -15%,rgba(255,255,255,.16),transparent 58%),rgba(16,10,12,.66)}main section,#top{scroll-margin-top:96px}'
        t=t.replace('</style>',(D/'lg.css').read_text()+site_css+'</style>',1)
        targets='window.LG_TARGETS=[[".btn-glass",{glass:"regular",interactive:true}],[".outfit",{glass:"regular",interactive:true}],[".nav",{glass:"regular",bar:true}],[".mcta",{glass:"regular",bar:true}],[".filters",{glass:"regular"}],[".seg",{glass:"regular"}],[".stepper button",{glass:"clear",interactive:true}],[".pts-chip",{glass:"regular",interactive:true}],[".dr-x",{glass:"clear",interactive:true}],["#g-x",{glass:"clear",interactive:true}]];'
        t=t.replace('</body>','<script>'+targets+'</script><script>'+(D/'lg.js').read_text()+'</script>\n</body>')
    (D/out).write_text(t); print(out,len(t))

if __name__=='__main__':
    build('', 'Country Club Pontremoli - sito.html')
    build('capture', 'capture-desktop.html')
    build('capture m', 'capture-mobile.html')
