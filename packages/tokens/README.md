# @yorgute/tokens

[![npm](https://img.shields.io/npm/v/@yorgute/tokens?label=npm&color=6d47c0)](https://www.npmjs.com/package/@yorgute/tokens) [![CI](https://github.com/Y-org-ute/Yorgute-Design-System/actions/workflows/ci.yml/badge.svg)](https://github.com/Y-org-ute/Yorgute-Design-System/actions/workflows/ci.yml) [![Vulnerabilidades conhecidas](https://snyk.io/test/npm/@yorgute/tokens/badge.svg)](https://snyk.io/test/npm/@yorgute/tokens) [![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-151515)](https://github.com/Y-org-ute/Yorgute-Design-System/blob/main/LICENSE)

Os tokens do Yorgute DS em [DTCG 2025.10](https://www.designtokens.org), com CSS e JSON prontos.

```bash
npm i @yorgute/tokens
```

```css
@import "@yorgute/tokens/tokens.css";
```

```html
<html data-tema="saudade">
```

Tudo vira variável `--yds-*`: cor, espaço, raio, traço, tipografia, tamanho e sombra.

## Temas

| Tema | Modo | Cara |
|---|---|---|
| `limpo` | claro | O padrão. Neutro, pra qualquer produto. |
| `madrugada` | escuro | O Limpo à noite. |
| `yorgute` | claro | Lilás, amarelo e contorno preto. |
| `nebulosa` | escuro | O Yorgute à noite. |
| `saudade` | claro | Azul-acinzentado e rosa-choque. |

Cada tema tem os mesmos 30 papéis de cor. Os 150 pares de contraste (texto 4,5:1, borda e gráfico 3:1) são medidos no build e passam WCAG 2.2 AA.

## O que vem no pacote

- `@yorgute/tokens/tokens.css`: variáveis CSS, uma regra por tema
- `@yorgute/tokens/tokens.json`: tudo achatado, pra ferramentas e IA
- `@yorgute/tokens/dtcg/*.tokens.json`: as fontes DTCG, pra gerar pra outra plataforma

Quer um tema seu? O gerador [Crie seu tema](https://ds.yorgute.com/#tema), na Vitrine, monta os 30 papéis a partir de duas cores e já ajusta o contraste.

Licença MIT.
