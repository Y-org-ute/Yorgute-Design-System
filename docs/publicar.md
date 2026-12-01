# Publicar no npm

Os pacotes publicados são `@yorgute/tokens` e `@yorgute/ds`. Os dois andam sempre na mesma versão. A Vitrine é privada e não vai pro npm.

## No dia a dia

1. Terminou uma mudança que chega em quem usa o pacote? Rode `npx changeset`, escolha o tipo e escreva uma linha em português.
2. Quando o PR entra na `main`, o fluxo **Publicar** (`.github/workflows/release.yml`) roda os testes e abre um PR "chore: versionar pacotes", com a versão nova e o changelog.
3. Mergeou esse PR, o mesmo fluxo publica no npm, com proveniência (o selo que liga o pacote ao commit).

Tipo de versão, enquanto for 0.x:

- **patch** (0.1.1): conserto que ninguém precisa mudar nada pra receber
- **minor** (0.2.0): componente, prop ou token novo, ou qualquer quebra (em 0.x, a quebra sobe o minor)

## Configuração, uma vez só

- **Token do npm:** em npmjs.com, Access Tokens, crie um token *Granular* com permissão de escrita só nos pacotes da org `yorgute`. No GitHub, em Settings, Secrets and variables, Actions, crie o secret `NPM_TOKEN` com ele.
- **PRs pelo GitHub Actions:** em Settings, Actions, General, marque "Allow GitHub Actions to create and approve pull requests". Sem isso, o PR de versão não abre.

Depois da primeira versão no ar, dá pra trocar o token por publicação confiável (trusted publishing): no npm, em cada pacote, Settings, Trusted Publisher, aponte pro repo `Y-org-ute/Yorgute-Design-System` e o fluxo `release.yml`. Aí o secret `NPM_TOKEN` pode sair.

## Publicar à mão

Se precisar publicar do computador (a primeira versão, por exemplo):

```bash
npm login                # conta com acesso à org yorgute
npm test                 # tokens, contraste e testes
npm run release          # build + publica o que ainda não está no npm
```

`npm run release` só publica versões que ainda não existem no npm, então rodar de novo não faz mal. Ele também cria as tags `@yorgute/tokens@0.1.0` e `@yorgute/ds@0.1.0`; mande pro GitHub com `git push --follow-tags`.

## Conferir antes

```bash
npm pack -w @yorgute/tokens -w @yorgute/ds --dry-run
```

Mostra exatamente o que vai em cada pacote. O `@yorgute/ds` leva só `dist/`, README, CHANGELOG e LICENSE.
