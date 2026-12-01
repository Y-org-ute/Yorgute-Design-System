# @yorgute/tokens

## 0.3.0

No changes in this release.

## 0.2.0

### Minor Changes

- 9d8d2d6: "Sotaque" agora se chama "tema", em tudo (decisão 0008).

  - Use `data-tema="saudade"` na raiz e `<ThemeProvider tema="saudade">` numa área. O tipo agora é `Tema`.
  - Quem está na 0.1 não quebra: `data-sotaque` continua funcionando no CSS, e `ThemeProvider` aceita `sotaque` como apelido. Os dois saem na 1.0.
  - `@yorgute/tokens`: a chave `sotaques` do `tokens.json` virou `temas`, e a extensão DTCG `yds.sotaque` virou `yds.tema` (a antiga ainda é lida no build).

### Patch Changes

- 529b8a8: A página dos pacotes no npm aponta pra Vitrine (ds.yorgute.com), com selos de versão, CI, vulnerabilidades conhecidas (Snyk) e licença no README.

## 0.1.0

### Minor Changes

- Primeira versão pública do Yorgute DS.

  - `@yorgute/tokens`: tokens em DTCG 2025.10, com CSS e JSON gerados. Cinco sotaques (limpo, madrugada, yorgute, nebulosa e saudade), cada um com 30 papéis de cor. Os 150 pares de contraste passam WCAG 2.2 AA, e o build falha se algum cair. As fontes DTCG vão junto em `@yorgute/tokens/dtcg/*`.
  - `@yorgute/ds`: 88 componentes React 19, de formulários e navegação ao kit social (Feed, Composer, ReactionBar, Notebook). Textos prontos em pt-BR, en e es. ThemeProvider aplica um sotaque numa área só, com overlays herdando o sotaque. Base UI por baixo dos componentes que precisam de foco e posicionamento. Ícones recomendados: Phosphor, dentro de `Icon`.
