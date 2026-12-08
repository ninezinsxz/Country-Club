"""Rebuild everything from the sources in this folder.

    python3 source/build_all.py

Writes: site/index.html, app/index.html, ios/CountryClub/Web/index.html
and figma/*.html (static layouts for the html.to.design Figma plugin).
"""
import base64, pathlib, re, shutil, sys

S = pathlib.Path(__file__).resolve().parent
ROOT = S.parent
sys.path.insert(0, str(S))

import build, appbuild  # noqa: E402

FONTS = S / 'vendor' / 'fonts'


def font_faces():
    def ff(fam, file, w):
        b64 = base64.b64encode((FONTS / file).read_bytes()).decode()
        return (f"@font-face{{font-family:'{fam}';font-weight:{w};font-style:normal;font-display:swap;"
                f"src:url(data:font/woff2;base64,{b64}) format('woff2')}}")
    faces = [ff('Anton', 'anton-latin-400-normal.woff2', 400),
             ff('Permanent Marker', 'permanent-marker-latin-400-normal.woff2', 400)]
    faces += [ff('Inter', f'inter-latin-{w}-normal.woff2', w) for w in (400, 500, 600, 700, 800)]
    return '\n'.join(faces)


def embed_fonts(html, drop_manifest=False):
    html = re.sub(r'<link rel="preconnect"[^>]*>', '', html)
    html = re.sub(r'<link href="https://fonts\.googleapis\.com[^>]*>', '', html)
    if drop_manifest:
        html = re.sub(r'<link rel="manifest"[^>]*>', '', html)
    return html.replace('<style>', '<style>\n' + font_faces() + '\n', 1)


def main():
    # site (+ static Figma captures)
    build.build('', 'site.html')
    build.build('capture', 'capture-desktop.html')
    build.build('capture m', 'capture-mobile.html')
    shutil.move(str(S / 'site.html'), ROOT / 'site' / 'index.html')
    (ROOT / 'figma').mkdir(exist_ok=True)
    for src, dst in [('capture-desktop.html', '1 Desktop 1440.html'), ('capture-mobile.html', '2 Mobile 390.html')]:
        (ROOT / 'figma' / dst).write_text(embed_fonts((S / src).read_text()))
        (S / src).unlink()

    # UI kit board for Figma
    import uikit  # noqa: F401  (writes capture-uikit.html on import)
    (ROOT / 'figma' / '3 UI Kit e UX.html').write_text(embed_fonts((S / 'capture-uikit.html').read_text()))
    (S / 'capture-uikit.html').unlink()

    # web app (PWA)
    appbuild.build_app(ROOT / 'app' / 'index.html')

    # iOS bundle: same app, offline fonts, no manifest
    ios_web = ROOT / 'ios' / 'CountryClub' / 'Web' / 'index.html'
    ios_web.write_text(embed_fonts((ROOT / 'app' / 'index.html').read_text(), drop_manifest=True))
    print('done')


if __name__ == '__main__':
    main()
