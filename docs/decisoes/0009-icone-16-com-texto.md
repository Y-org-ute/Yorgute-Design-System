# 0009 · Ícone ao lado de texto é 16

**Status:** aceita (01/12/2026)

Ícone que acompanha texto tem **16 px** (`--yds-size-icon-sm`). Ícone sozinho, que é o próprio controle, fica em **20 px** (`--yds-size-icon-md`).

| Situação | Tamanho | Exemplos |
|---|---|---|
| Ao lado de texto | 16 | Button com rótulo, item de Menu, NavList e CommandPalette, Alert, ErrorSummary, Accordion, ícone dentro do campo, ToggleGroup com rótulo, ReactionBar, Pagination, Chip, Tag |
| Sozinho | 20 | Button só de ícone, ToggleGroup só de ícone, fechar do Dialog, setas do Carousel, mostrar senha, BottomNav |
| Destaque | 24 | `Icon size="lg"`, avisos e ilustrações pequenas |

No componente `Icon`, use `size="sm"` quando ele estiver ao lado de texto. O padrão continua `md`, pensado pro ícone sozinho.

## Por quê

- O texto do DS vai de 13 a 16 px. Um ícone de 20 do lado pesa mais que a palavra e empurra o layout: o botão, o item de menu e a linha da lista ficam mais altos e mais espaçados do que precisam.
- Com 16, ícone e texto ficam na mesma altura visual e o alinhamento pela linha fica certo sem ajuste manual.
- Fica uma regra só, fácil de lembrar e de revisar.

## Alternativa considerada

Ícone em `1em`, acompanhando o tamanho da fonte de cada componente. Descartada: dá tamanhos quebrados (13, 14, 15) que o Phosphor não desenha bem, e foge dos tokens.
