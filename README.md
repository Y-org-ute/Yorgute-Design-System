# Yorgute DS

**O design system do [Yorgute](https://yorgute.com), aberto pra qualquer produto.** Brasileiro, pt-BR primeiro e pronto pra IA. É o mesmo sistema que roda o Yorgute, uma rede social sem algoritmo de engajamento, agora com sotaques pra vestir qualquer marca.

> 🚧 **Versão 0.1.** Tokens em DTCG, os 5 sotaques e 88 componentes (onda Base, v1.0 essencial, v1.1 completo e v1.2 kit social). Falta pôr a Vitrine num endereço público (veja o [ROADMAP](./ROADMAP.md)).

```bash
npm i @yorgute/ds
```

```tsx
import "@yorgute/tokens/tokens.css";
import "@yorgute/ds/styles.css";
import { YdsProvider, Button } from "@yorgute/ds";
```

## Por que mais um design system

- **pt-BR primeiro.** Doc, exemplos e microcopy nascem em português e ganham inglês e espanhol depois. Quase nenhum DS grande nasce em português.
- **Sotaques, não só temas.** O mesmo componente fala com o jeito da sua marca. Troca com um atributo, sem recarregar.
- **Kit social.** Componentes que só uma rede social de verdade precisa: barra de reações, identidade de pessoa, caderninho, linha do tempo, compositor com @menção e #hashtag.
- **Feito pra IA ler.** `llms.txt`, servidor MCP, skills prontas e regras em `AGENTS.md`. A IA usa o componente certo em vez de inventar.
- **Contraste garantido no build.** 150 pares medidos (todos os que aparecem na tela, de texto no hover a borda de campo). Se um falhar, o build falha: sotaque sem contraste não vai pro ar.

## Sotaques

| Sotaque | Esquema | Jeito |
|---|---|---|
| `limpo` (padrão) | claro | Neutro e leve, roxo forte. O ponto de partida pra qualquer marca. |
| `madrugada` | escuro | O Limpo à noite. |
| `yorgute` | claro | Lilás, amarelo e contorno preto. O sotaque original. |
| `nebulosa` | escuro | O Yorgute à noite. |
| `saudade` | claro | Cara de 2004: azul-acinzentado e rosa-choque. |

```html
<link rel="stylesheet" href="@yorgute/tokens/tokens.css">
<html data-sotaque="saudade">
```

## Ícones

Recomendamos o [Phosphor Icons](https://phosphoricons.com), o mesmo do app do Yorgute. Sempre dentro do `Icon`, que cuida de tamanho, cor e acessibilidade:

```bash
npm i @phosphor-icons/react
```

```tsx
import { Icon } from "@yorgute/ds";
import { HeartIcon } from "@phosphor-icons/react";

<Icon><HeartIcon /></Icon>                              // decorativo, ao lado de texto
<Icon label="Curtido"><HeartIcon weight="fill" /></Icon> // sozinho, com significado
```

Por quê e como: [decisão 0006](./docs/decisoes/0006-icones-phosphor.md).

## Testar os componentes

A **Vitrine** é o site de docs, feito com o próprio DS: uma página por componente, com props geradas do código, exemplos vivos, checagem de acessibilidade ao vivo (axe-core) e o gerador **Crie seu sotaque**. Veja `apps/vitrine/README.md`.

```bash
npm install
npm run play      # Vitrine em localhost:4321, recarrega sozinho
npm run vitrine:build  # Vitrine estática em apps/vitrine/dist
npm test          # tokens + testes de renderização e acessibilidade
npm run preview   # página estática com todas as cenas nos 5 sotaques lado a lado
```

## Tokens

Os tokens seguem o formato [DTCG 2025.10](https://www.designtokens.org), o padrão aberto do W3C Design Tokens Community Group.

```bash
npm run tokens
```

Gera em `packages/tokens/dist/`:

- `tokens.css`: variáveis `--yds-*`, uma regra por sotaque
- `tokens.json`: tudo achatado, pra ferramentas e IA
- `contraste.md`: o placar de contraste de cada sotaque

## Estrutura

```
packages/
  tokens/     DTCG → CSS e JSON (funcionando)
  react/      componentes React
  css/        só CSS, pra quem não usa React
  icons/      ícones
  cli/        npx yorgute-ds add · npx yorgute-ds sotaque
apps/
  vitrine/    o nosso "Storybook", feito com o próprio DS
  yorgute/    o Yorgute como produto de exemplo
sotaques/     um arquivo DTCG por sotaque
receitas/     telas prontas
skills/       skills pra agentes de IA
mcp/          servidor MCP do DS
snippets/     snippets de VS Code
figma/        arquivo da Community e Code Connect
docs/         decisões (ADRs) e guias
```

## Contribuir

Leia o [CONTRIBUTING](./CONTRIBUTING.md). Agentes de IA: leiam o [AGENTS.md](./AGENTS.md) primeiro.

## Dar crédito (opcional)

A licença MIT não obriga, mas se o Yorgute DS ajudou o seu projeto, coloque o selo no rodapé. É o jeito mais simples de ajudar o DS a crescer.

**React:**

```tsx
import { MadeWithYorgute } from "@yorgute/ds";

<footer>
  <MadeWithYorgute />
</footer>
```

**HTML puro** (qualquer site, com ou sem o DS): copie o trecho de [`snippets/feito-com-yorgute.html`](./snippets/feito-com-yorgute.html).

O texto segue o idioma (Feito com / Made with / Hecho con) e há a variante `filled`, com fundo.

## Licença

Código sob [MIT](./LICENSE). A marca Yorgute não entra na licença: veja [MARCA.md](./MARCA.md).
