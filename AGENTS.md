# AGENTS.md

Regras pra qualquer agente de IA (Claude, Cursor, Copilot…) que for usar ou contribuir com o Yorgute DS. Leia inteiro antes de escrever código.

## Usar o DS num produto

1. Use um componente existente antes de criar um novo. A lista está em `llms.txt` e no servidor MCP (`mcp/`).
2. Cor, espaço, raio e tipografia vêm **só** de variáveis `--yds-*`. Nunca escreva hex, rgb ou px solto em componente.
3. Use os papéis, não a aparência: `--yds-color-primary-default`, não "o roxo".
4. O sotaque é escolhido na raiz (`data-sotaque`) ou numa área com `ThemeProvider`. Componente nunca sabe em qual sotaque está.
5. Ícones: Phosphor (`@phosphor-icons/react`) dentro de `<Icon>`. Ícone sozinho com significado leva `label`.

## Contribuir com o DS

- **Nomes em inglês** (componentes, props, tokens). Doc e microcopy em pt-BR, com acento.
- **Componente novo nasce completo** ou não nasce: código, cenas na Vitrine, doc, página no Figma e checagem de acessibilidade.
- **Acessibilidade AA é piso**, não meta: foco visível, teclado, papéis ARIA corretos, alvo de toque de 44px.
- **Texto de interface vem de `locale`**, nunca fixo no componente.
- **Ícone é Phosphor (`@phosphor-icons/react`) dentro de `<Icon>`**. Nunca SVG solto sem tamanho; ícone sozinho com significado leva `label`.
- **Nunca substitua uma versão de componente apagando a outra.** A que perde vira variante `legacy`.
- Mudou token? Rode `npm run tokens`: ele falha se algum dos 150 pares de contraste cair (texto 4,5:1, gráfico 3:1). Elemento gráfico com a cor da marca usa `--yds-color-primary-mark`, nunca `primary-default`.

## Voz da microcopy (pt-BR)

- Sem travessão na interface. Use ponto, vírgula ou dois-pontos.
- Acentuação sempre correta.
- Português que soa brasileiro, nada que pareça traduzido.
- Sem dark pattern: nada de culpa, urgência falsa ou botão escondido.
- Separador de metadados é `·`.
