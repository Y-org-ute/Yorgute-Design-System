# 0007 · Contraste garantido no build

**Status:** aceita (30/11/2026)

A Natasha decidiu: tudo tem que passar na acessibilidade, mesmo que isso mude a cor de um sotaque.

## O que mudou

1. **O placar mede os pares que existem de verdade na tela**, não só texto sobre fundo. São 30 pares por sotaque (150 no total), mapeados lendo o CSS dos componentes: texto do botão no hover, texto sobre os fundos suaves de destaque, iniciais do Avatar sobre as cores misturadas, mensagem de erro direto na superfície, borda de campo e a marca gráfica.
2. **Texto precisa de 4,5:1** (WCAG 1.4.3). **Borda de controle e elemento gráfico, 3:1** (WCAG 1.4.11).
3. **Se um par falhar, `npm run tokens` falha** e o CI fica vermelho. Ninguém publica sotaque sem contraste. Pra investigar sem travar, use `YDS_ALLOW_CONTRAST_FAILURES=1`.
4. **Papel novo `color.primary.mark`** (30 papéis agora): a cor principal em versão que passa 3:1 no fundo, na superfície e no trilho. Usada no Spinner, na ProgressBar, no item atual da NavList e no anel do SegmentedControl. O `primary.default` continua livre pra ser suave (o lilás do Yorgute).

## O que o placar novo achou e como ficou

| Problema | Antes | Depois |
|---|---|---|
| Texto do botão de destaque sumia no hover (Limpo e Madrugada) | 1:1 | `accent.strong` virou um cinza um degrau mais forte que o `accent.default` (11:1 e 9:1) |
| Borda de campo do Saudade | 1,45:1 | `#808080` (3,95:1) |
| Texto dos botões de sucesso e perigo no hover | 2,7 a 4,5:1 | hover mistura 20% (era 35%) e o texto ficou um tom mais firme nos 5 sotaques |
| Roxo pra spinner e barra | 1,6:1 (Yorgute), 2:1 (Nebulosa) | `primary.mark`: Limpo `#6d47c0`, Madrugada `#dbc1f6`, Nebulosa `#b496ff`, Saudade `#2f6ea0`, Yorgute `#9d69d3` |

Os tons de sucesso, perigo e informação mudaram pouco (ex.: sucesso `#0b724a` → `#0b6d47`), o suficiente pra ter folga e não morar no limite de 4,5:1.
