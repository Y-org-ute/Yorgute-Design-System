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
- [ ] Acessibilidade AA conferida nos 5 temas
- [ ] Textos de interface vindo do `locale`
- [ ] Página no Figma com as props iguais às do código

## Do branch ao merge

Nada entra direto na `main`. Toda mudança, até typo, passa por um PR.

1. **Branch a partir da `main` atualizada**, com o nome no formato `tipo/assunto-curto`:
   ```bash
   git switch main && git pull
   git switch -c feat/menu-com-icones
   ```
   Tipos: `feat` (componente ou recurso novo), `fix` (conserto), `docs` (doc e Vitrine), `tokens` (tokens e temas), `chore` (build, CI, dependência).
2. **Commits** no formato `tipo: o que mudou`, em português (veja Commits, abaixo). Um commit por passo que faça sentido sozinho.
3. **Antes de abrir o PR**, rode o mesmo que o CI roda:
   ```bash
   npm test              # tokens, contraste e testes
   npm run vitrine:build # a Vitrine monta sem erro
   ```
   E confira na Vitrine o que mudou: `npm run play` abre em http://localhost:4321.
4. **Changeset**, se a mudança chega em quem usa o pacote (veja abaixo).
5. **PR pra `main`**, com o título também no formato `tipo: o que mudou` e o modelo preenchido. Se fecha uma issue, escreva `Fecha #123` na descrição.
6. **Merge** com "Squash and merge", depois que o CI passar. O título do PR vira a mensagem do commit na `main`. Apague a branch depois.

Mudança grande pode ir em PRs pequenos, um depois do outro: fica mais fácil de revisar e de voltar atrás.

Quando o PR tem changeset, o merge faz o GitHub abrir (ou atualizar) o PR "chore: versionar pacotes". Mergear esse PR é o que põe a versão na fila do npm (veja `docs/publicar.md`).

## Changeset

Se a mudança chega em quem usa o pacote (componente, prop, token, CSS), rode `npx changeset` e mande o arquivo junto no PR. Uma linha em português, escrita pra quem usa. Doc, teste e Vitrine não precisam.

## Commits

Mensagens em português, no formato `tipo: o que mudou` (`feat`, `fix`, `docs`, `chore`, `tokens`).
