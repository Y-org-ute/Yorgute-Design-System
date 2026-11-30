# @yorgute/tokens

Fonte da verdade dos tokens do Yorgute DS, no formato DTCG 2025.10.

- `src/base.tokens.json`: o que vale igual em todo sotaque (espaço, raio, traço, tipografia)
- `../../sotaques/*.tokens.json`: as cores de cada sotaque
- `scripts/build.mjs`: gera `dist/tokens.css`, `dist/tokens.json` e `dist/contraste.md`, sem dependências

Próximos alvos de geração: preset do Tailwind, variáveis do Figma, iOS e Android.
