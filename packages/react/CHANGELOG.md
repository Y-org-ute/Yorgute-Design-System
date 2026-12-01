# @yorgute/ds

## 0.3.0

### Minor Changes

- b343533: Ícone ao lado de texto passa a ter 16 px (decisão 0009). Muda em Button com rótulo, Menu, NavList, CommandPalette, Alert, ErrorSummary, Notebook, ReactionBar, ToggleGroup com rótulo, Accordion, ícone dentro do campo e Pagination. Ícone sozinho (Button e ToggleGroup só de ícone, fechar, setas) continua com 20 px.

### Patch Changes

- @yorgute/tokens@0.3.0

## 0.2.0

### Minor Changes

- 30bf0ed: AppShell ganha `footer`: um rodapé de ponta a ponta, fora do grid da navegação e do conteúdo. Passe um `Footer` e ele fica sempre depois do miolo, com a largura toda da tela.
- ca1c404: Carousel ganha bolinhas de posição: mostram em que parte da fila você está e levam direto até ela. A barra de rolagem some (a posição já aparece nas bolinhas). Novo texto no idioma: `goToSlide`.
- 9d8d2d6: "Sotaque" agora se chama "tema", em tudo (decisão 0008).

  - Use `data-tema="saudade"` na raiz e `<ThemeProvider tema="saudade">` numa área. O tipo agora é `Tema`.
  - Quem está na 0.1 não quebra: `data-sotaque` continua funcionando no CSS, e `ThemeProvider` aceita `sotaque` como apelido. Os dois saem na 1.0.
  - `@yorgute/tokens`: a chave `sotaques` do `tokens.json` virou `temas`, e a extensão DTCG `yds.sotaque` virou `yds.tema` (a antiga ainda é lida no build).

- ca1c404: Spinner vira o uzumaki do Yorgute: a espiral da discada do app, desenhada e desdesenhada em vaivém, na cor do tema e sem depender de biblioteca de animação. Com movimento reduzido, a espiral fica parada inteira.

### Patch Changes

- f9a54e4: AvatarGroup: o "+N" agora tem fundo opaco em todos os temas (no Limpo e no Madrugada dava pra ver o avatar de baixo através dele). Avatar: as iniciais se espalham pelas 5 cores; antes quase todo nome caía na mesma cor.
- 269e907: BottomNav: o contador e o pontinho de novidade ficam colados no canto do ícone, em vez de na borda da área de toque.
- 8111534: Cover ocupa a largura toda de onde estiver. Antes, dentro de um container flex, a capa encolhia até sumir.
- ca1c404: DatePicker mostra um ícone só: o nosso vira o botão que abre o seletor do sistema e o do navegador some (no Firefox fica o do navegador). Novo texto no idioma: `openPicker`.
- 766fe4c: Fieldset: com campos de rótulo (Field) dentro, o espaço entre eles sobe de 8px pra 16px, pra o rótulo de baixo não grudar no campo de cima. Lista de checkboxes continua com 8px.
- 529b8a8: A página dos pacotes no npm aponta pra Vitrine (ds.yorgute.com), com selos de versão, CI, vulnerabilidades conhecidas (Snyk) e licença no README.
- ca1c404: SplitLayout e Footer ocupam a largura toda de onde estiverem, como o Cover. Os três medem o próprio espaço (container query) e, por isso, sumiam dentro de um container flex.
- c929cb9: Menu: o item em foco ou com o mouse em cima fica na cor principal do tema (com o texto no par dela). Antes usava o fundo de hover, translúcido demais no Limpo e no Madrugada pra dar pra ver.

  Button `neutral`: o hover fica por cima da superfície, opaco. No Limpo e no Madrugada o fundo de hover é translúcido e, em cima de um fundo colorido (um header, por exemplo), o botão perdia o contraste.

- ff8a9fb: NavList: o item atual deixa a barrinha na lateral e passa a ser preenchido na cor primária forte do tema, com o texto em negrito.
- 4269153: Select: a seta não cobre mais o texto da opção (o espaço dela era zerado por outro estilo) e o campo tem largura mínima de 200px, pra não encolher demais dentro de um container flex.
- 4e497fb: Stepper: a linha entre os passos e o título ficam sempre na altura do meio do círculo. A descrição é um adendo embaixo e não desalinha mais o passo.
- b13d603: Texto dos componentes com anti-aliasing em escala de cinza no macOS (`-webkit-font-smoothing: antialiased`), como no app do Yorgute.
- Updated dependencies [529b8a8]
- Updated dependencies [9d8d2d6]
  - @yorgute/tokens@0.2.0

## 0.1.0

### Minor Changes

- Primeira versão pública do Yorgute DS.

  - `@yorgute/tokens`: tokens em DTCG 2025.10, com CSS e JSON gerados. Cinco sotaques (limpo, madrugada, yorgute, nebulosa e saudade), cada um com 30 papéis de cor. Os 150 pares de contraste passam WCAG 2.2 AA, e o build falha se algum cair. As fontes DTCG vão junto em `@yorgute/tokens/dtcg/*`.
  - `@yorgute/ds`: 88 componentes React 19, de formulários e navegação ao kit social (Feed, Composer, ReactionBar, Notebook). Textos prontos em pt-BR, en e es. ThemeProvider aplica um sotaque numa área só, com overlays herdando o sotaque. Base UI por baixo dos componentes que precisam de foco e posicionamento. Ícones recomendados: Phosphor, dentro de `Icon`.

### Patch Changes

- Dependências atualizadas
  - @yorgute/tokens@0.1.0
