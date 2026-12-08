import re, pathlib
from build import zebra, ACC, ICONS, D

css = re.search(r'<style>(.*?)</style>', (D/'template.html').read_text(), re.S).group(1)

def btn(label, cls='', state='', icon=''):
    return f'<span class="btn-glass {cls} {state}">{icon}{label}</span>'

STATES = '''
.board{width:1440px;padding:80px;position:relative;overflow:hidden;background:radial-gradient(60% 50% at 85% 10%,#5a0d16,transparent 70%),radial-gradient(50% 50% at 0% 100%,#2a0a10,transparent 70%),#0b0809;color:#f6f1ea;margin-bottom:60px}
.bt{font:700 12px Inter;letter-spacing:.24em;text-transform:uppercase;color:var(--accent);display:flex;gap:10px;align-items:center}
.bt::before{content:"";width:28px;height:2px;background:currentColor}
.bh{font-family:Anton;font-size:72px;line-height:.95;text-transform:uppercase;margin:14px 0 10px}
.bp{color:var(--muted);font-size:16px;line-height:1.6;max-width:760px}
.grid{display:grid;gap:20px}
.card{border-radius:24px;padding:24px}
.lbl{font:600 11px Inter;letter-spacing:.16em;text-transform:uppercase;color:var(--muted);margin-bottom:12px}
.btn-glass.is-hover::before{opacity:1}
.btn-glass.is-hover{border-color:rgba(255,255,255,.45);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 18px 44px -10px color-mix(in srgb,var(--accent) 55%,transparent);--bx:35%;--by:30%}
.btn-glass.is-press{transform:scale(.95);filter:brightness(.9)}
.sw{height:120px;border-radius:20px;display:flex;align-items:flex-end;padding:14px;font:600 13px Inter;color:#0b0809}
.mono{font-family:ui-monospace,Menlo,monospace;font-size:12px;color:var(--muted)}
.cstage{position:relative;height:200px;border-radius:24px;display:grid;place-items:center;overflow:hidden}
.cdot{position:absolute;width:8px;height:8px;border-radius:50%;background:var(--accent);box-shadow:0 0 16px var(--accent)}
.cring{position:absolute;border-radius:50%;border:1.5px solid rgba(255,255,255,.6);display:grid;place-items:center;font:700 10.5px Inter;letter-spacing:.14em;text-transform:uppercase}
.mini{width:100%;height:auto}
.flow{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.node{padding:18px 20px;border-radius:20px;min-width:180px}
.node b{display:block;font-family:Anton;font-size:22px;text-transform:uppercase;font-weight:400}
.node span{font-size:13px;color:var(--muted)}
.arrow{font-size:28px;color:var(--accent)}
table{width:100%;border-collapse:collapse;font-size:14px}
td,th{padding:14px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{font:700 11px Inter;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
td:first-child{font-weight:700;white-space:nowrap}
td{color:rgba(246,241,234,.8)}
'''

def b_cover():
    sw=''.join(f'<span style="flex:1;height:10px;background:{c}"></span>' for c in ACC.values())
    return f'''<section class="board" style="height:900px;display:grid;grid-template-columns:1.2fr .8fr;align-items:center">
<div><div class="bt">Website concept · UI / UX</div>
<div class="t-line" style="margin-top:30px">Dal 1989</div>
<div style="font-family:Anton;font-size:190px;line-height:.85" class="zebra-text">COUNTRY</div>
<div class="t-script">Club · Pontremoli</div>
<p class="bp" style="margin-top:26px">Sito one-page con glassmorphism, cursore interattivo e la zebra-mascotte che segue lo sguardo, ride, dorme e cambia look per ogni serata. Dicembre 2026 · v1</p>
<div style="display:flex;gap:10px;margin-top:30px;flex-wrap:wrap">{btn('Desktop 1440','primary sm')}{btn('Mobile 390','sm')}{btn('UI Kit','sm')}{btn('Cursore','sm')}{btn('Zebra','sm')}{btn('UX flow','sm')}</div>
<div style="display:flex;margin-top:40px;border-radius:8px;overflow:hidden;width:420px">{sw}</div></div>
<div>{zebra('cv','natale',static=True)}</div></section>'''

def b_found():
    names={'natale':'Natale','halloween':'Halloween','fluo':'Fluo','schiuma':'Schiuma','medieval':'Medieval','estate':'Estate'}
    sws=''.join(f'<div><div class="sw" style="background:{c};box-shadow:0 20px 50px -20px {c}">{names[k]}</div><div class="mono" style="margin-top:8px">{c} · --accent</div></div>' for k,c in ACC.items())
    base=''.join(f'<div><div class="sw" style="background:{c};color:{tc};border:1px solid rgba(255,255,255,.12)">{n}</div><div class="mono" style="margin-top:8px">{c}</div></div>' for n,c,tc in [('Bg','#0b0809','#f6f1ea'),('Ink','#f6f1ea','#0b0809'),('Skin zebra','#f4efe8','#0b0809'),('Stripe','#141012','#f6f1ea'),('Glass','rgba(255,255,255,.08)','#f6f1ea'),('Muted','rgba(246,241,234,.64)','#0b0809')])
    return f'''<section class="board"><div class="bt">01 — Fondamenta</div><div class="bh">Colori &amp; Tipografia</div>
<p class="bp">Base nera notturna + un accent che cambia con il tema della serata (variabile CSS animata <span class="mono">--accent / --tint</span>). La zebra è sempre bianca e nera: è il colore del marchio.</p>
<div class="lbl" style="margin-top:40px">Temi serata (accent)</div><div class="grid" style="grid-template-columns:repeat(6,1fr)">{sws}</div>
<div class="lbl" style="margin-top:34px">Base</div><div class="grid" style="grid-template-columns:repeat(6,1fr)">{base}</div>
<div class="grid" style="grid-template-columns:repeat(3,1fr);margin-top:44px">
<div class="card glass"><div class="lbl">Display · Anton</div><div style="font-family:Anton;font-size:84px;line-height:.9">COUNTRY</div><div class="mono">H1 196 / H2 92 / H3 26 · uppercase</div></div>
<div class="card glass"><div class="lbl">Accent · Permanent Marker</div><div style="font-family:'Permanent Marker';font-size:50px;color:var(--accent);transform:rotate(-3deg)">19 Dicembre</div><div class="mono" style="margin-top:16px">Date, firme, kicker · ruotato −2/−4°</div></div>
<div class="card glass"><div class="lbl">Testo · Inter</div><div style="font-size:18px;line-height:1.6">La discoteca storica della città di Pontremoli. <b>Open doors 23:30.</b></div><div class="mono" style="margin-top:16px">Body 16–18 / Label 11–13 · 400–700</div></div>
</div></section>'''

def b_comp():
    rows=''
    for lab,cls in [('Primary','primary'),('Secondary',''),('Small','sm primary')]:
        rows+=f'<div class="lbl">{lab}</div><div style="display:flex;gap:18px;margin-bottom:26px;align-items:center">{btn("Default",cls)}{btn("Hover · luce che segue il mouse",cls,"is-hover")}{btn("Pressed",cls,"is-press")}</div>'
    ev=f'<div class="ev" style="--c:#ff7a1a;min-height:300px;width:290px"><div class="ev-top"><span class="pill">Archivio</span><span>2026</span></div><div class="ev-mid"><div class="ev-date">31 Ottobre</div><div class="ev-name">Halloween Night</div><div class="ev-meta">Open doors 23:30 · In console Fulvio Romiti</div><div class="ev-more" style="opacity:1"><span class="dot"></span>Attiva il tema della serata →</div></div></div>'
    cd='<div class="countdown glass" style="margin-top:0"><div class="cd"><b>11</b><span>giorni</span></div><div class="cd"><b>12</b><span>ore</span></div><div class="cd"><b>30</b><span>min</span></div><div class="cd"><b>00</b><span>sec</span></div></div>'
    out='<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;width:440px">'+''.join(f'<span class="outfit glass{" on" if k=="natale" else ""}" style="--c:{ACC[k]}"><span class="sw" style="height:46px;padding:0"></span><span><b>{n}</b><small>{s}</small></span></span>' for k,n,s in [('natale','Natale','Selezionato'),('halloween','Halloween','Default')])+'</div>'
    return f'''<section class="board"><div class="bt">02 — Componenti</div><div class="bh">Glass UI kit</div>
<p class="bp">Vetro: blur 16–18px, saturate 160–170%, bordo 1px bianco 14–22%, riflesso superiore e luce radiale che segue il puntatore. I bottoni sono magnetici (si spostano del 22–32% verso il cursore).</p>
<div style="display:grid;grid-template-columns:1.25fr .75fr;gap:40px;margin-top:40px">
<div>{rows}<div class="lbl">Filtri (segmented)</div><div class="filters glass" style="display:inline-flex"><span class="chip on">Tutti</span><span class="chip">In arrivo</span><span class="chip">Inverno</span><span class="chip">Estate 2026</span></div>
<div class="lbl" style="margin-top:28px">Badge &amp; kicker</div><div style="display:flex;gap:14px"><span class="badge"><span class="live-dot"></span>In arrivo</span><span class="kicker glass"><span class="live-dot"></span>Prossima serata · Sabato 19 Dicembre</span></div>
<div class="lbl" style="margin-top:28px">Countdown</div>{cd}
<div class="lbl" style="margin-top:28px">Outfit selector</div>{out}</div>
<div><div class="lbl">Event card (hover: tilt 3D + glow del colore serata)</div>{ev}
<div class="lbl" style="margin-top:28px">Nav glass</div><div class="glass" style="border-radius:999px;padding:9px 9px 9px 22px;display:flex;justify-content:space-between;align-items:center;width:440px"><span class="logo"><span class="logo-c">COUNTRY</span><span class="logo-s">club</span></span><span class="btn-glass primary sm">Prenota tavolo →</span></div>
<div class="lbl" style="margin-top:28px">Toast</div><span class="glass" style="display:inline-block;padding:14px 22px;border-radius:999px;font-weight:600">Evento salvato nel calendario ✦</span></div>
</div></section>'''

def b_cursor():
    def st(title, inner, spec):
        return f'<div><div class="cstage glass">{inner}</div><div style="margin-top:14px;font-weight:700">{title}</div><div class="mono" style="margin-top:6px;line-height:1.5">{spec}</div></div>'
    s=[st('Default','<span class="cring" style="width:42px;height:42px"></span><span class="cdot"></span>','dot 8px accent (segue 1:1)<br>ring 42px · lerp 0.18'),
       st('Hover link','<span class="cring" style="width:64px;height:64px;background:rgba(255,255,255,.08);border-color:var(--accent)"></span><span class="cdot"></span>','ring 64px · vetro 8%<br>bordo accent'),
       st('Hover con etichetta','<span class="cring" style="width:92px;height:92px;background:color-mix(in srgb,var(--accent) 22%,rgba(255,255,255,.06))">Prenota</span><span class="cdot"></span>','ring 92px · label da data-cursor<br>“Prenota”, “Tema”, “Cliccami”…'),
       st('Click','<span class="cring" style="width:42px;height:42px;transform:scale(.75)"></span><span class="cdot"></span>'+''.join(f'<svg style="position:absolute;left:{50+x}%;top:{50+y}%;width:{s}px;color:{c}" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z"/></svg>' for x,y,s,c in [(-22,-30,18,'var(--accent)'),(16,-26,14,'#fff'),(20,8,20,'var(--accent)'),(-26,10,12,'var(--accent)'),(-4,-40,10,'#fff')]),'scala .75 + esplosione di cuori<br>6 normali · 14–18 sulla zebra'),
       st('Spotlight pagina','<span style="position:absolute;inset:0;background:radial-gradient(160px circle at 60% 40%,color-mix(in srgb,var(--accent) 40%,transparent),transparent 70%)"></span><span class="cring" style="left:60%;top:40%;width:42px;height:42px;transform:translate(-50%,-50%)"></span>','luce radiale 520px dell’accent<br>che illumina lo sfondo')]
    return f'''<section class="board"><div class="bt">03 — Interazione</div><div class="bh">Cursore interattivo</div>
<p class="bp">Solo su dispositivi con mouse (pointer: fine). Su touch il cursore sparisce e restano tap, vibrazione visiva e cuori. Rispetta “riduci movimento”.</p>
<div class="grid" style="grid-template-columns:repeat(5,1fr);margin-top:40px">{''.join(s)}</div>
<table style="margin-top:44px"><tr><th>Effetto</th><th>Trigger</th><th>Comportamento</th></tr>
<tr><td>Magnetic button</td><td>mouse sopra un bottone</td><td>il bottone si sposta verso il cursore (x 22%, y 32%) e torna con easing (.2,.8,.2,1)</td></tr>
<tr><td>Luce sul vetro</td><td>mouse sopra glass / card</td><td>gradiente radiale bianco 140px nella posizione del puntatore</td></tr>
<tr><td>Tilt 3D</td><td>mouse sopra event card</td><td>rotateX/Y fino a 8° (3° sulla card grande) + glow del colore serata</td></tr>
<tr><td>Titolo COUNTRY</td><td>hover lettera</td><td>la lettera salta e ruota (−4°); strisce zebra animate dentro il testo</td></tr>
<tr><td>Marquee</td><td>velocità di scroll</td><td>si inclina (skew) in base a quanto veloce scorri</td></tr>
</table></section>'''

def b_zebra():
    names=[('natale','Natale','cappello'),('halloween','Halloween','cornetti'),('fluo','Fluo','aureola neon'),('schiuma','Schiuma','bolle'),('medieval','Medieval','corona'),('estate','Estate','solo occhiali')]
    outs=''.join(f'<div class="card glass" style="text-align:center;padding:18px">{zebra("o"+k,k,static=True,cls="mini")}<b style="display:block;margin-top:6px">{n}</b><span class="mono">{d} · {ACC[k]}</span></div>' for k,n,d in names)
    ex=[('Idle','segue il cursore con occhi e testa',dict()),('Blink','ogni 2–6 s, 150 ms',dict(lid=1)),('Risata','al click: bocca ×1.5, rimbalzo, cuori, fumetto',dict(laugh=True)),('Sonno','dopo 8 s senza movimenti: palpebre 62% + “zzZ”',dict(lid=.62,zzz=True))]
    exs=''.join(f'<div class="card glass" style="text-align:center;padding:18px">{zebra("e"+str(i),"estate",static=True,cls="mini",**kw)}<b style="display:block;margin-top:6px">{n}</b><span class="mono">{d}</span></div>' for i,(n,d,kw) in enumerate(ex))
    return f'''<section class="board"><div class="bt">04 — Mascotte</div><div class="bh">Sistema Zebra</div>
<p class="bp">Zebra vettoriale animabile (SVG), pensata per le interazioni del sito. Le render 3D ufficiali della mascotte restano per locandine e social: qui servono pupille, palpebre e bocca separate per animarla.</p>
<div class="lbl" style="margin-top:36px">Look per serata (cambia anche il colore di tutto il sito)</div>
<div class="grid" style="grid-template-columns:repeat(6,1fr)">{outs}</div>
<div class="lbl" style="margin-top:36px">Espressioni</div>
<div class="grid" style="grid-template-columns:repeat(4,1fr) 1.4fr">{exs}
<div class="card glass"><div class="lbl">Fumetti al click</div><div style="display:grid;gap:8px;font-size:14px;font-weight:600">{''.join(f'<span class="glass" style="padding:10px 14px;border-radius:16px 16px 16px 4px">{l}</span>' for l in ['Ci vediamo sabato 19! ✦','Dal 1989 non ho mai smesso di ballare.','Ehi! Soffro il solletico…','Open doors 23:30. Non fare tardi!','Prova a cambiarmi look qui sotto ↓'])}</div></div></div></section>'''

def b_ux():
    n=lambda t,s,cls='glass': f'<div class="node {cls}"><b>{t}</b><span>{s}</span></div>'
    a='<span class="arrow">→</span>'
    return f'''<section class="board"><div class="bt">05 — UX</div><div class="bh">Flusso &amp; struttura</div>
<p class="bp">Obiettivo n.1: portare chi arriva da Instagram alla prossima serata in meno di 2 tap. Tutto il resto (archivio, zebra, galleria) costruisce l’affetto per il marchio.</p>
<div class="lbl" style="margin-top:40px">Percorso principale</div>
<div class="flow">{n('Link in bio','arrivo da Instagram')}{a}{n('Hero','prossima serata + countdown')}{a}{n('Card serata','orario, ingresso, indirizzo')}{a}<div style="display:grid;gap:10px">{n('Prenota tavolo','DM Instagram (ig.me)','glass" style="border-color:var(--accent)')}{n('Calendario','file .ics in 1 tap')}{n('Invita','share nativo / copia link')}</div></div>
<div class="lbl" style="margin-top:44px">Sitemap one-page</div>
<div class="grid" style="grid-template-columns:repeat(6,1fr)">{n('Nav','sticky glass, si nasconde scrollando giù')}{n('00 Hero','titolo, zebra, countdown')}{n('01 Eventi','filtri + archivio temi')}{n('02 Zebra','guardaroba + numeri')}{n('03 Galleria','foto serate, drag')}{n('04 Info','mappa, orari, ingresso, contatti')}</div>
<div class="grid" style="grid-template-columns:repeat(3,1fr);margin-top:44px">
<div class="card glass"><div class="lbl">Mobile first</div><p class="bp" style="font-size:15px">Barra “Prenota” fissa in basso, eventi a carosello con swipe, zebra sopra il titolo, countdown a 4 colonne.</p></div>
<div class="card glass"><div class="lbl">Accessibilità</div><p class="bp" style="font-size:15px">Bottoni veri, focus visibile, alt/aria sulla zebra, contrasto testo ≥ 4.5:1, “riduci movimento” spegne le animazioni.</p></div>
<div class="card glass"><div class="lbl">Da completare col club</div><p class="bp" style="font-size:15px">Locandina ufficiale nella card grande, foto vere in galleria, link Facebook/Drive esatti, eventuale WhatsApp per i tavoli.</p></div>
</div></section>'''

html=f'''<!DOCTYPE html><html lang="it" class="capture"><head><meta charset="utf-8"><title>Country Club — UI Kit</title><style>{css}{STATES}</style></head>
<body data-theme="natale" style="background:#000;padding:0">{b_cover()}{b_found()}{b_comp()}{b_cursor()}{b_zebra()}{b_ux()}</body></html>'''
(D/'capture-uikit.html').write_text(html); print(len(html))
