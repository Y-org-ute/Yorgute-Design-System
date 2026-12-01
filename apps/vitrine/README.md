# Vitrine

O site de documentação do Yorgute DS, feito com o próprio DS. Uma página pra cada componente, gerada do código.

```bash
npm run play           # desenvolvimento em localhost:4321, recarrega sozinho
npm run vitrine:build  # site estático em apps/vitrine/dist, pronto pra qualquer hospedagem
```

## O que tem

- **Uma página por componente** (`#c-nome`): descrição, exemplos vivos com o código do lado, props, tokens usados e "Antes" (o nome no pacote antigo).
- **Props geradas do TypeScript** (`docgen.mjs`): tipo, se é obrigatória, valor padrão e o comentário `/** */` de cada prop. Mudou o componente, a página muda junto.
- **Exemplos que são o código**: cada `export function Nome_qualquer()` em `src/examples/*.tsx` vira um exemplo de `Nome`. O código mostrado é o retorno da função, então não existe exemplo desatualizado.
- **Acessibilidade conferida ao vivo**: cada exemplo roda o axe-core (WCAG 2.2 AA) no navegador, também ao trocar o sotaque do exemplo.
- **Crie seu sotaque** (`#sotaque`): duas cores viram os 30 papéis, ajustados até passar nos mesmos pares de contraste do build (`packages/tokens/src/pairs.json`). Exporta CSS e DTCG.
- **Fundamentos** (`#fundamentos`): papéis de cor por sotaque, contraste, tipografia, espaço e raio.
- **Busca ⌘K**, que acha também pelo nome antigo ("Autocomplete" leva ao Combobox).
- **Copiar pra IA** em cada página: Markdown com descrição, import, props e exemplos.
- **Playground** (`#playground`): as cenas `*.vitrine.tsx` que juntam vários componentes.

## Escrever um exemplo

```tsx
// apps/vitrine/src/examples/acoes.tsx
/** Título do exemplo
Explicação opcional, com `código` entre crases. */
export function Button_variantes() {
  return <Button variant="accent">Participar</Button>;
}
```

Reinicie o `npm run play` depois de criar um arquivo de exemplo novo.
