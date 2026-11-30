# Sotaques

Cada arquivo aqui é um sotaque em [DTCG 2025.10](https://www.designtokens.org): os mesmos 30 papéis de cor, com valores diferentes. O build falha se um sotaque tiver papel a mais ou a menos.

| Papel | Pra quê |
|---|---|
| `bg.base`, `bg.surface`, `bg.hover` | fundo da página, de cartões e de hover |
| `text.primary/secondary/tertiary/inverse` | texto e ícone |
| `border.default/strong/field` | bordas comuns, fortes e de campo |
| `primary.default/strong/soft/on` | a cor principal da marca (no Yorgute, o roxo); `on` é o texto em cima dela |
| `primary.mark` | a cor principal pra elemento gráfico (spinner, barra, seleção): tem que passar 3:1 no fundo, na superfície e no hover |
| `accent.default/strong/soft/on` | a cor de destaque (no Yorgute, o amarelo) |
| `feedback.{success,danger,info,disabled}.{bg,fg}` | estados; `fg` é texto e ícone |
| `feedback.{success,danger,info}.accent` | a cor clara do estado, só de enfeite |

## Criar o sotaque da sua marca

Copie `limpo.tokens.json`, troque os valores e o nome em `$extensions.yds.sotaque.name`, e rode `npm run tokens`. O placar em `packages/tokens/dist/contraste.md` diz o que passa AA.

Em breve: `npx yorgute-ds sotaque --cor "#e4572e"` gera tudo a partir de uma cor.

## Contraste

`npm run tokens` mede 30 pares por sotaque (texto 4,5:1, gráfico 3:1) e **falha se algum não passar**. Veja `packages/tokens/dist/contraste.md` e a [decisão 0007](../docs/decisoes/0007-contraste-garantido.md).
