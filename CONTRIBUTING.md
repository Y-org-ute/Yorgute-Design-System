# Como contribuir

Que bom que você chegou. O Yorgute DS é mantido por uma pessoa só, então contribuição boa é contribuição fácil de revisar.

## Antes de abrir um PR

- **Bug:** abra uma issue com o modelo "Bug de componente".
- **Componente novo ou mudança grande:** abra uma issue com o modelo "Proposta de componente" e espere a conversa. Componente novo precisa responder: que problema resolve, onde já existe no mercado, e por que não dá pra compor com o que já existe.
- **Doc, typo, tradução:** pode mandar PR direto.

## Rodando local

```bash
npm install
npm run tokens
```

## Definição de pronto de um componente

- [ ] Código em `packages/react`, só com tokens `--yds-*`
- [ ] Cenas na Vitrine cobrindo variantes e estados
- [ ] Doc: quando usar, quando não usar, faça e não faça
- [ ] Acessibilidade AA conferida nos 5 sotaques
- [ ] Textos de interface vindo do `locale`
- [ ] Página no Figma com as props iguais às do código

## Changeset

Se a mudança chega em quem usa o pacote (componente, prop, token, CSS), rode `npx changeset` e mande o arquivo junto no PR. Uma linha em português, escrita pra quem usa. Doc, teste e Vitrine não precisam.

## Commits

Mensagens em português, no formato `tipo: o que mudou` (`feat`, `fix`, `docs`, `chore`, `tokens`).
