# v1.1 · completo

Os 15 componentes que deixam o DS completo pra produto de verdade. Slider, NumberInput, ToggleGroup, ContextMenu e HoverCard ficam sobre o Base UI; CommandPalette usa o Dialog do Base UI com uma lista própria; o resto é HTML nativo.

| Componente | Pra quê | Acessibilidade |
|---|---|---|
| `CommandPalette commands hotkey` | ⌘K / Ctrl+K: busca que leva a qualquer página ou ação | combobox com `aria-activedescendant`, setas, Enter, Esc; busca sem acento; grupos |
| `ContextMenu menu` | clique direito ou toque longo | mesmos itens do `Menu` (`MenuItem`, `MenuSeparator`); é atalho, a ação precisa existir num botão |
| `HoverCard trigger` | prévia de link (@menção mostra mini perfil) | abre no foco do teclado também; no toque o link só navega |
| `Slider label value min max format` | régua de valor ou faixa (dois valores) | `type="range"` nativo por baixo, setas, Page Up/Down, Home/End; `thumbLabels` nomeia cada alça |
| `NumberInput min max step format` | número com − e + | Shift pula de 10; formata no idioma (1.234,5) |
| `PasswordInput autoComplete` | senha com mostrar/esconder | botão com `aria-pressed`; aviso de Caps Lock; `new-password` faz o navegador sugerir senha forte |
| `DateInput legend name autoComplete="bday"` | data que a pessoa sabe de cor (aniversário) | 3 campos com rótulo; ordem do idioma (dia/mês/ano ou mês/dia/ano); recusa 31/2 |
| `CharacterCount value max` | "Faltam 12 caracteres" pra qualquer campo | anuncia só perto do limite, com respiro, pra não falar a cada tecla |
| `Rating value readOnly label` | nota em estrelas | pra avaliar: radios ("3 estrelas"); pra mostrar: imagem com "4,5 de 5 estrelas" |
| `Stepper steps current orientation` | em que passo do fluxo a pessoa está | `<ol>` com `aria-current="step"`; no celular só o atual mostra o texto, o leitor lê todos |
| `Carousel label perView` | fila de slides | sem autoplay; cada slide "2 de 5"; rolagem nativa com scroll-snap |
| `ToggleGroup` + `Toggle` | liga/desliga (formatação, filtro rápido) | `aria-pressed`; setas andam no grupo |
| `ButtonGroup label variant` | botões relacionados, separados ou colados | `role="group"` com nome |
| `Kbd keys` | tecla ou atalho | `<kbd>` de verdade |
| `Footer brand columns bottom madeWith` | rodapé do site | cada coluna é uma `<nav>` com título |

Antes, no pacote antigo: `Autocomplete` virou `Combobox` (lote 4), `Input Code` virou `OTPInput`, `StatusPill` continua `StatusLabel`. Os outros 15 são novos.

## Ajustes na base

- `.yds-control` agora encolhe dentro de grid e flex (`min-width: 0`). Antes, campo em coluna estreita estourava a coluna.
- `TextInput` ganhou `endAction`: um botão no fim do campo que continua acessível. O `endIcon` é decorativo (`aria-hidden`) e não serve pra botão.

## Testado no navegador

⌘K abre a paleta, "config" acha Ajustes pela palavra-chave, "criar espaco" acha "Criar espaço", setas e Enter executam; senha mostra e esconde; número sobe com seta e Shift+seta; contador avisa perto do limite e passa a vermelho; data monta o ISO e recusa 31/2; slider pelo teclado; nota pelas setas; carrossel; prévia no hover; menu de clique direito. Nenhum erro no console.
