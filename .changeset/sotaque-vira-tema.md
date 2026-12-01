---
"@yorgute/tokens": minor
"@yorgute/ds": minor
---

"Sotaque" agora se chama "tema", em tudo (decisão 0008).

- Use `data-tema="saudade"` na raiz e `<ThemeProvider tema="saudade">` numa área. O tipo agora é `Tema`.
- Quem está na 0.1 não quebra: `data-sotaque` continua funcionando no CSS, e `ThemeProvider` aceita `sotaque` como apelido. Os dois saem na 1.0.
- `@yorgute/tokens`: a chave `sotaques` do `tokens.json` virou `temas`, e a extensão DTCG `yds.sotaque` virou `yds.tema` (a antiga ainda é lida no build).
