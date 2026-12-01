# 0006 · Ícones: Phosphor como biblioteca recomendada

**Status:** aceita (30/11/2026)

O Yorgute DS não carrega uma biblioteca de ícones dentro do pacote. A recomendação oficial é o [Phosphor Icons](https://phosphoricons.com) (`@phosphor-icons/react`, licença MIT), sempre dentro do componente `Icon`:

```tsx
import { Icon } from "@yorgute/ds";
import { HeartIcon } from "@phosphor-icons/react";

<Icon size="sm"><HeartIcon /></Icon>               // decorativo, ao lado de texto (16, decisão 0009)
<Icon label="Curtido"><HeartIcon weight="fill" /></Icon>  // sozinho, com significado
```

## Por quê

- É o que o app do Yorgute já usa, então o visual fica igual ao do produto.
- 1.500+ ícones em 6 pesos (thin, light, regular, bold, fill, duotone): cobre quase tudo sem desenhar.
- MIT, com import por ícone (o bundle leva só o que você usa).
- O `Icon` cuida do resto: tamanho dos tokens (16 ao lado de texto, 20 sozinho, 24 destaque; ver a 0009), cor herdada do texto e acessibilidade (decorativo some pro leitor de tela; com `label` vira imagem com nome).

Use os nomes com `Icon` no fim (`HeartIcon`, `ChatCircleIcon`): desde a 2.1 os nomes sem sufixo estão obsoletos. Em projeto TypeScript sem bundler (`moduleResolution: NodeNext`), os tipos do Phosphor não resolvem pelo índice; importe pelo caminho do ícone: `import { HeartIcon } from "@phosphor-icons/react/dist/csr/Heart"`.

## Como fica no pacote

`@phosphor-icons/react` é **peer dependency opcional** do `@yorgute/ds`: quem usa instala, quem não quer pode passar qualquer SVG pro `Icon`. Os ícones internos dos componentes (fechar, seta, check, lupa) continuam embutidos, pra nenhum componente depender de biblioteca externa.

## Alternativa considerada

Embutir um set próprio (os 109 ícones do Yorgute). Fica pro `@yorgute/icons`, como complemento do Phosphor, não substituto.
