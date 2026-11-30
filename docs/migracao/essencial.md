# v1.0 · essencial

Os componentes que faltavam pra qualquer produto começar. Dialog, AlertDialog, ProgressBar e Separator ficam sobre o Base UI (decisão 0005); o resto é HTML nativo.

| Antes (`packages/yorgute-ds` e app) | Agora (`@yorgute/ds`) | O que muda |
|---|---|---|
| `Modal` (legado) / `FormPanel` em overlay | `Dialog trigger title description footer size` | Foco preso, Esc fecha, foco volta pro botão que abriu; `dismissible={false}` em formulário longo; `DialogClose` pros botões do rodapé |
| confirmações na mão | `AlertDialog title description confirmLabel onConfirm tone` | Não fecha clicando fora; foco começa no Cancelar; `onConfirm` assíncrono mostra carregando e só fecha no fim |
| `Counters` / bolinhas de aviso | `Badge count max dot tone label` | Gruda no canto do filho; `label` diz pro leitor o que o número significa; 99+ |
| `DSBox`, `ContentCard` | `Card title href eyebrow media footer tone` | Com `href`, o link é o título (o leitor lê só o título) e o card inteiro clica; botões do rodapé continuam clicáveis |
| grupos de campo soltos | `Fieldset legend description error` | `disabled` desliga todos os campos de dentro (nativo) |
| `Progress Bar` (Figma) | `ProgressBar value label showValue tone` | `value={null}` = indeterminada; número formatado no idioma |
| `HeaderSearch` / `Search Field` | `SearchInput onSearch` | Lupa, borracha, Esc, teclado do celular com "Buscar"; dentro de Field usa o rótulo dele |
| `Divider` | `Separator label decorative` | Com `label` vira o "ou" entre opções de login |
| link de pular dentro da AppShell | `SkipLink href` | A AppShell agora usa este componente |
| `UzumakiLoading` (genérico) | `Spinner size label decorative` | `role="status"` com texto; o uzumaki da marca fica pro app de exemplo |
| `margin` entre componentes | `Stack direction gap align justify wrap` | Espaço só dos tokens |
| `ThemeToggle` + `data-theme` | `ThemeProvider sotaque locale global` | Sotaque e idioma num lugar só; sem `global`, vale só na caixa, e os overlays abertos ali herdam o sotaque |
| `.ds-sr-only` | `VisuallyHidden` | |

## Ícones

Recomendação oficial: Phosphor (`@phosphor-icons/react`) dentro de `<Icon>`. Veja a [decisão 0006](../decisoes/0006-icones-phosphor.md).

## Testado no navegador

Dialog abre com o foco no fechar, Tab circula só dentro, Esc fecha e devolve o foco; AlertDialog começa no Cancelar, ignora clique fora, mostra carregando no confirmar e fecha com o aviso; Menu aberto dentro de um ThemeProvider Madrugada sai no sotaque Madrugada; ícones Phosphor nos tamanhos dos tokens; nenhum erro no console.

## Achado de contraste

Spinner e barra de progresso usam a cor do texto: o roxo principal não passa 3:1 (mínimo pra elemento gráfico) no Yorgute (1,6:1) nem na Nebulosa (2:1). O placar de contraste agora mede também a borda de campo e mostra que, no Saudade, ela tem 1,45:1.
