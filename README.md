# Country Club Pontremoli

Site, web app e app iOS do Country Club, a discoteca histórica de Pontremoli desde 1989.

| Pasta | Conteúdo |
|---|---|
| `site/` | O site (`index.html`): eventos, reserva com pass QR, a zebra com os looks, mini-game, galeria, FAQ e informações. É um arquivo só e funciona abrindo no navegador. |
| `app/` | O web app instalável no celular (PWA): `index.html`, `manifest.webmanifest`, `sw.js` (offline) e os ícones. |
| `ios/` | O app de iPhone (SwiftUI + WKWebView) e o projeto XcodeGen. O IPA é compilado pelo GitHub Actions. |
| `figma/` | Layouts estáticos (Desktop 1440, Mobile 390, UI Kit e UX) para importar no Figma com o plugin html.to.design. |
| `source/` | Os códigos-fonte que geram tudo: templates, scripts, fotos, fontes e a biblioteca de QR. |

## IPA para iPhone

Cada mudança em `ios/` na branch `main` (ou **Actions → Build IPA → Run workflow**) compila o app num Mac na nuvem:

- **CountryClub-unsigned-ipa**: sempre. Instala com Sideloadly ou AltStore e um Apple ID grátis (vale 7 dias).
- **CountryClub-signed-ipa** e envio ao **TestFlight**: só depois de cadastrar os dados da conta Apple Developer nos secrets. Instruções em [`ios/README.md`](ios/README.md).

## Colocar o site ou o web app no ar

Basta enviar o conteúdo de `site/` ou `app/` para uma hospedagem estática com HTTPS (GitHub Pages, Netlify, Vercel…). O web app precisa de todos os arquivos da pasta para poder ser instalado.

## Mudar e gerar de novo

Edite os arquivos em `source/` (por exemplo `template.html` para o site, `app_template.html` e `app_main.js` para o app) e rode:

```sh
pip install pillow
python3 source/build_all.py
```

O script gera de novo `site/index.html`, `app/index.html`, `ios/CountryClub/Web/index.html` e os arquivos em `figma/`.

## Observações

- As fotos em `source/photos/` são recortes dos posts do Instagram do clube, em baixa resolução: troque pelas originais (mesmo nome de arquivo) e gere de novo. As pessoas nas fotos precisam ter autorizado a publicação.
- As reservas não têm servidor: o pass é criado no celular e a confirmação acontece por DM no Instagram.
- A zebra animada do site é um desenho vetorial original; o cartaz e as fotos são do clube.
