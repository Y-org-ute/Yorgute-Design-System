# Migração: lote 4 · estrutura e o resto

Fecha a onda Base. Layout, texto, campos especiais e navegação. Tudo nos tokens `--yds-*`, alvo de toque de 44px e texto da interface vindo do `YdsProvider` (pt-BR, en, es).

| Antes (`packages/yorgute-ds` e app) | Agora (`@yorgute/ds`) | O que muda |
|---|---|---|
| `AppShell` / `PublicPageShell` | `AppShell header nav aside bottomNav` | Grid 280 · 1fr a partir de 900px e 320 · 1fr · 320 a partir de 1200px, até 1280px. Link "Pular pro conteúdo" já incluso; `main` recebe o foco |
| `Header` | `Header logo nav actions` | `sticky` por padrão; a nav some abaixo de 900px |
| layout de duas colunas solto | `SplitLayout aside side asideWidth` | Empilha por container query (760px do próprio container), não pela tela |
| `TableCell` + tabelas na mão | `Table caption` com `thead`, `th scope` e `td` de verdade | `caption` obrigatório; rolagem lateral só na tabela; `className="yds-num"` alinha número |
| `ListItem` / linhas de amizade | `List` + `ListItem title description leading trailing` | `href` ou `onClick` deixam a linha inteira clicável; `highlight` pro fundo amarelinho |
| `HeadingContent` | `Heading level size` | Nível (semântica) separado do tamanho (visual) |
| `RichTextContent` | `Prose` | Sanitize HTML de usuário antes (ex.: DOMPurify) |
| `IconRenderer` | `Icon size label` | Sem `label` é decorativo; com `label` vira imagem com nome |
| `Cover` + `SpaceCoverHeader` | `Cover src alt title subtitle media actions credit` | O "cover-blur": imagem desfocada no fundo, nítida no topo; sem imagem usa a cor principal |
| campo de código na mão | `OTPInput length` (Base UI OTPField) | Colar o código inteiro funciona; `autocomplete="one-time-code"` pega o SMS |
| upload na mão | `FileUpload files onFilesChange maxSize hint onReject` | Input nativo (teclado e leitor funcionam) + área de arrastar + lista com remover |
| `DatePicker` | `DatePicker kind="date" | "time" | "datetime-local" | "month"` | Seletor nativo do sistema (roleta no celular); valor em ISO |
| `Autocomplete` | `Combobox options value onValueChange` (Base UI) | Filtra digitando, setas, Enter, Esc; "Nada encontrado" traduzido |
| toggles de visualização | `SegmentedControl label options` | Radios nativos por baixo; pra trocar seção com conteúdo, use `Tabs` |
| `Scrollbar` / overflow solto | `ScrollArea maxHeight orientation label` (Base UI) | Rolagem nativa, barra fininha nos tokens e sombrinha de "tem mais" |
| `SideNavigation` | `NavList items title renderLink` | `aria-current="page"` na atual; `count` vira bolinha amarela |
| `MobileNavigation` | `BottomNav items renderLink` | Fixa embaixo com área segura do iPhone; some a partir de 900px; `badge` número ou ponto |
| `ValidationSummary` | `ErrorSummary errors` | Pega o foco ao aparecer; cada erro é link que leva o foco pro campo. Use junto com o `error` de cada `Field` |

## Testado no navegador

Combobox filtra ("ou" → Ouro Preto), Enter escolhe, mostra "Nada encontrado" e a lista abre com a largura do campo; setas trocam o segmentado; digitar 123456 preenche as 6 casas do código; enviar o formulário vazio leva o foco pro resumo e o link de erro leva o foco pro campo; casca no celular com a barra de baixo; sotaques Yorgute e Madrugada; nenhum erro no console.
