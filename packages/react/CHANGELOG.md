# @yorgute/ds

## 0.1.0

### Minor Changes

- Primeira versão pública do Yorgute DS.

  - `@yorgute/tokens`: tokens em DTCG 2025.10, com CSS e JSON gerados. Cinco sotaques (limpo, madrugada, yorgute, nebulosa e saudade), cada um com 30 papéis de cor. Os 150 pares de contraste passam WCAG 2.2 AA, e o build falha se algum cair. As fontes DTCG vão junto em `@yorgute/tokens/dtcg/*`.
  - `@yorgute/ds`: 88 componentes React 19, de formulários e navegação ao kit social (Feed, Composer, ReactionBar, Notebook). Textos prontos em pt-BR, en e es. ThemeProvider aplica um sotaque numa área só, com overlays herdando o sotaque. Base UI por baixo dos componentes que precisam de foco e posicionamento. Ícones recomendados: Phosphor, dentro de `Icon`.

### Patch Changes

- Dependências atualizadas
  - @yorgute/tokens@0.1.0
