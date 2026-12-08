# Country Club — app iOS

App nativo para iPhone (SwiftUI + WKWebView) do web app Country Club. Funciona offline: o app e as fontes ficam dentro do pacote. Copiar, compartilhar, calendário e vibração usam os recursos do iOS.

O IPA é gerado automaticamente pelo GitHub Actions num Mac na nuvem. Não é preciso ter um Mac.

## 1. IPA sem assinatura (grátis, com Sideloadly ou AltStore)

1. Cada envio para a branch `main` (ou **Actions → Build IPA → Run workflow**) gera o IPA.
2. Abra a execução concluída em **Actions** e baixe o artefato **CountryClub-unsigned-ipa**. Ele vem em `.zip`; o `.ipa` está dentro.
3. No PC (Windows ou Mac), instale com o **Sideloadly** e o seu Apple ID grátis.
4. No iPhone: **Ajustes → Geral → VPN e Gerenciamento de Dispositivos** → confie no seu Apple ID. No iOS 16 ou mais novo, ative também **Ajustes → Privacidade e Segurança → Modo de Desenvolvedor**.

Com Apple ID grátis o app vale 7 dias. Depois disso, reinstale pelo Sideloadly.

## 2. IPA assinado, TestFlight e App Store (conta Apple Developer paga)

Em **Settings → Secrets and variables → Actions**, cadastre:

| Nome | Tipo | Conteúdo |
|---|---|---|
| `TEAM_ID` | Secret | Team ID da sua conta (developer.apple.com → Membership) |
| `BUILD_CERTIFICATE_BASE64` | Secret | Certificado de distribuição `.p12` em base64 |
| `P12_PASSWORD` | Secret | Senha do `.p12` |
| `BUILD_PROVISION_PROFILE_BASE64` | Secret | Perfil `.mobileprovision` do app em base64 |
| `BUNDLE_ID` | Variable | Bundle ID registrado na Apple (padrão: `it.countryclub.pontremoli`) |
| `EXPORT_METHOD` | Variable | `app-store` (padrão), `ad-hoc` ou `development` |

Para enviar também ao **TestFlight**, adicione uma chave da API do App Store Connect:

| Nome | Tipo | Conteúdo |
|---|---|---|
| `ASC_KEY_ID` | Secret | Key ID da chave |
| `ASC_ISSUER_ID` | Secret | Issuer ID |
| `ASC_KEY_P8` | Secret | Conteúdo do arquivo `AuthKey_XXXX.p8` |

Com esses dados, cada build também gera o artefato **CountryClub-signed-ipa** e, no modo `app-store`, envia o app para o TestFlight.

## Atualizar o conteúdo do app

O app usa `CountryClub/Web/index.html`. Para mudar o conteúdo, substitua esse arquivo e envie para a `main`; um novo IPA é gerado.

## Estrutura

- `project.yml`: projeto Xcode, gerado com XcodeGen
- `CountryClub/CountryClubApp.swift` e `WebViewController.swift`: app nativo
- `CountryClub/Assets.xcassets`: ícone e cor da tela de abertura
- `.github/workflows/build-ipa.yml`: compilação dos IPAs
