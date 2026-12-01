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

A publicação usa **publicação confiável** (trusted publishing): o npm confere pelo GitHub que quem está publicando é o fluxo `release.yml` deste repo. Não tem token pra guardar nem pra vencer, e cada versão sai com o selo de proveniência.

- **No npm**, em cada pacote (`@yorgute/tokens` e `@yorgute/ds`): Settings, Trusted Publisher, GitHub Actions. Organização ou usuário `Y-org-ute`, repositório `Yorgute-Design-System`, arquivo `release.yml`, ambiente em branco.
- **No GitHub**, em Settings, Actions, General: marque "Allow GitHub Actions to create and approve pull requests". Sem isso, o PR de versão não abre.

Depois de configurar e ver a primeira publicação automática funcionar, dá pra endurecer cada pacote no npm em Settings, Publishing access: "Require two-factor authentication and disallow tokens". Aí só o fluxo do GitHub e você, com 2FA, conseguem publicar.

Não use token com bypass de 2FA: o npm vai desligar a publicação direta com esse tipo de token em janeiro de 2027.

## Publicar à mão

Se precisar publicar do computador (a primeira versão, por exemplo):

A conta precisa ter 2FA ligada pra publicar (o npm exige desde 2025). Publique um pacote de cada vez, tokens primeiro, porque o `npm publish` pede a confirmação da 2FA no terminal:

```bash
npm login                          # conta com 2FA e acesso à org yorgute
npm test                           # tokens, contraste e testes
npm publish -w @yorgute/tokens     # o build roda sozinho antes
npm publish -w @yorgute/ds
git tag -a @yorgute/tokens@X.Y.Z -m "@yorgute/tokens X.Y.Z"
git tag -a @yorgute/ds@X.Y.Z -m "@yorgute/ds X.Y.Z"
git push --follow-tags            # só leva tag anotada (-a)
```

Foi assim que saiu a 0.1.0, em 30/11/2026.

## Conferir antes

```bash
npm pack -w @yorgute/tokens -w @yorgute/ds --dry-run
```

Mostra exatamente o que vai em cada pacote. O `@yorgute/ds` leva só `dist/`, README, CHANGELOG e LICENSE.
