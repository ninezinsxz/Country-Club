import json, urllib.parse, pathlib
from build import zebra, ACC, D, IC, ICONS as SITE_ICONS, img64, TILES, TILE_PH

I = {
 'I_HOME':IC('<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'),
 'I_CAL':IC('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>'),
 'I_PLUS':IC('<path d="M12 5v14M5 12h14" stroke-width="2.4"/>'),
 'I_QR':IC('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>'),
 'I_ZEBRA':IC('<path d="M7 4l2 4M17 4l-2 4"/><path d="M5 12c0-4 3-6 7-6s7 2 7 6-2 8-7 8-7-4-7-8z"/><path d="M8 11l4 2 4-2M9 16h6"/>'),
 'I_BELL':IC('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>'),
 'I_STAR':IC('<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z" fill="currentColor"/>'),
 'I_HEART':IC('<path d="M12 21C5 16 2 12.5 2 8.5 2 5.4 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.4 22 8.5c0 4-3 7.5-10 12.5z" fill="currentColor"/>'),
 'I_PIN':IC('<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>'),
 'I_LIST':IC('<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>'),
 'I_TABLE':IC('<path d="M3 9h18M5 9l-1 10M19 9l1 10M12 9v10M7 5h10"/>'),
 'I_CAKE':IC('<path d="M4 21h16v-8H4zM4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 3 1.5 4 0M12 13V9M12 6v.01"/>'),
}
JSI = {
 'ICON_BELL':I['I_BELL'],'ICON_CAL':I['I_CAL'],
 'ICON_SEND':IC('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>'),
 'ICON_LOCK':'<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
 'ICON_IG':SITE_ICONS['I_IG'],'ICON_FB':SITE_ICONS['I_FB'],
 'ICON_DL':IC('<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>'),
 'ICON_KV':'<div>'+IC('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')+'<span><b>Open doors 23:30</b></span></div><div>'+IC('<path d="M3 9a2 2 0 0 0 0 6v3h18v-3a2 2 0 0 1 0-6V6H3z"/>')+'<span><b>Ingresso con consumazione</b> · vedi locandina</span></div><div>'+IC('<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>')+'<span>Via Veterani dello Sport, Pontremoli</span></div>',
}

EV = [
 dict(id='xmas',theme='natale',day='19',mon='Dic',long='Sabato 19 Dicembre',name='Christmas Party',meta='Open doors 23:30 · Ingresso con consumazione 10€, nessun biglietto invito necessario',color='#ff3b4e',next=True,iso='2026-12-19T23:30:00+01:00',short='XMAS'),
 dict(id='hall',theme='halloween',day='31',mon='Ott',long='Sabato 31 Ottobre',name='Halloween Night',meta='In console Fulvio Romiti',color='#ff7a1a',next=False),
 dict(id='chiusura',theme='estate',day='5',mon='Set',long='5 Settembre',name='Chiusura stagione estiva',meta='In console Fulvio Romiti',color='#ff2d8a',next=False),
 dict(id='medieval',theme='medieval',day='21',mon='Ago',long='21 e 22 Agosto',name='Medieval Party',meta='Venerdì e sabato · In console Fulvio Romiti',color='#ffcc33',next=False),
 dict(id='fluowhite',theme='schiuma',day='13',mon='Ago',long='13 Agosto',name='Fluo White Party',meta='In console Fulvio Romiti',color='#9fe8ff',next=False),
 dict(id='traffic',theme='estate',day='30',mon='Lug',long='30 Luglio',name='Trafficlight Party',meta='Rosso, giallo o verde? · In console Fulvio Romiti',color='#ffd21f',next=False),
 dict(id='schiuma',theme='schiuma',day='16',mon='Lug',long='16 Luglio',name='Schiuma Party',meta='In console Fulvio Romiti',color='#53dcff',next=False),
 dict(id='fluo',theme='fluo',day='2',mon='Lug',long='2 Luglio',name='Fluo Party',meta='In console Fulvio Romiti',color='#b46bff',next=False),
]

def sprite(look):
    s = zebra('sp'+look, look, static=True)
    s = s.replace('<svg class="zebra "', '<svg xmlns="http://www.w3.org/2000/svg"', 1)
    s = s.replace('font-family="Permanent Marker, cursive"', '')
    return 'data:image/svg+xml;charset=utf-8,' + urllib.parse.quote(s)

def build_app(out):
    t = (D/'app_template.html').read_text()
    js = ''.join(f'const {k}={json.dumps(v)};\n' for k,v in JSI.items()) + (D/'app_main.js').read_text()
    rep = {'ZHOME':zebra('zh','natale'),'ZBIG':zebra('zb','natale'),'ZONB':zebra('zo','natale'),
           'EVENTS':json.dumps(EV,ensure_ascii=False),'SPRITES':json.dumps({k:sprite(k) for k in ACC}),'JS':js}
    rep.update(I)
    for k in ['I_IG','I_FB','I_SHARE','I_CLOCK','I_TICKET','I_MUSIC']: rep[k]=SITE_ICONS[k]
    rep['MARQ']=' '.join(f'<span>{x}</span><i>✦</i>' for x in ['#DISCOCOUNTRY','CHRISTMAS PARTY · 19.12','OPEN DOORS 23:30','DAL 1989','PONTREMOLI']*2)
    rep['BANNER']=img64('xmas_banner')
    gal=[]
    for n,d,c in TILES:
        sub='presto le foto' if n=='Christmas Party' else 'foto'
        gal.append(f'<a class="gt" style="--c:{c};background-image:url({img64(TILE_PH[n])})" href="https://www.instagram.com/country_club_pontremoli/" target="_blank" rel="noopener" aria-label="{n}, {d}"><figcaption><span><b>{n}</b><span>{d} · {sub}</span></span><i>↗</i></figcaption></a>')
    rep['GALLERY']=''.join(gal)
    lib=(D/'vendor'/'qrcode.js').read_text()
    t=t.replace('<script src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js"></script>','<script>'+lib+'\ntry{qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"]}catch(e){}</script>')
    for k,v in rep.items(): t = t.replace('{{'+k+'}}', v)
    assert '{{' not in t
    app_css='.has-drop .chip.on,.has-drop button.on{background:none!important;color:#fff;box-shadow:none}.has-drop>button{position:relative;z-index:1}.seg .lg-drop{border-radius:15px;background:radial-gradient(120% 90% at 50% -10%,rgba(255,255,255,.35),transparent 60%),color-mix(in srgb,var(--accent) 70%,transparent)}.chips .lg-drop{background:radial-gradient(120% 90% at 50% -10%,rgba(255,255,255,.4),transparent 60%),rgba(246,241,234,.16)}.tabbar .lg-drop{border-radius:20px}.lg.lg.primary{--lg-ta:82%;--lg-tb:42%}.lg.lg.fab{--lg-ta:95%;--lg-tb:58%;overflow:visible}.tab{position:relative;z-index:1}.lg.lg.top{position:absolute;background:radial-gradient(130% 85% at 50% -15%,rgba(255,255,255,.16),transparent 58%),rgba(16,10,12,.6)}'
    t=t.replace('</style>',(D/'lg.css').read_text()+app_css+'</style>',1)
    targets='window.LG_TARGETS=[[".btn",{glass:"regular",interactive:true,skip:".pass-act"}],[".fab",{glass:"regular",interactive:true}],[".tabbar",{glass:"regular",bar:true}],[".top",{glass:"regular",bar:true}],[".seg",{glass:"regular"}],[".chips",{glass:"regular"}],[".pts",{glass:"regular",interactive:true}],[".lk",{glass:"regular",interactive:true}],[".tile",{glass:"regular",interactive:true}],[".bell",{glass:"regular",interactive:true}],[".stepper button",{glass:"clear",interactive:true}],["#g-x",{glass:"clear",interactive:true}]];'
    t=t.replace('<script>\nconst EVENTS','<script>'+targets+'</script><script>\nconst EVENTS',1)
    t=t.replace('</body>','<script>'+(D/'lg.js').read_text()+'</script>\n</body>')
    pathlib.Path(out).write_text(t); print(out, len(t))

if __name__ == '__main__':
    import os; os.makedirs(D/'appdist', exist_ok=True)
    build_app(D/'appdist'/'index.html')
