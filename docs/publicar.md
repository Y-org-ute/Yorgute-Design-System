# Publicar no npm

Os pacotes publicados são `@yorgute/tokens` e `@yorgute/ds`. Os dois andam sempre na mesma versão. A Vitrine é privada e não vai pro npm.

## No dia a dia

1. Terminou uma mudança que chega em quem usa o pacote? Rode `npx changeset`, escolha o tipo e escreva uma linha em português.
2. Quando o PR entra na `main`, o fluxo **Publicar** (`.github/workflows/release.yml`) roda os testes e abre um PR "chore: versionar pacotes", com a versão nova e o changelog.
3. Mergeou esse PR, o fluxo põe a versão **na fila do npm** (`npm stage publish`, pelo `scripts/stage-publish.sh`) e marca as tags no git. Ainda não está no ar.
4. **Você aprova no npm.** Em npmjs.com, em cada pacote, abra as versões em fila, confira e aprove com a 2FA. Aprove primeiro o `@yorgute/tokens`, depois o `@yorgute/ds`. Só aí a versão vai pro ar, com o selo de proveniência.

Nada vai pro npm sem você aprovar: o GitHub não tem permissão de publicar direto.

Tipo de versão, enquanto for 0.x:

- **patch** (0.1.1): conserto que ninguém precisa mudar nada pra receber
- **minor** (0.2.0): componente, prop ou token novo, ou qualquer quebra (em 0.x, a quebra sobe o minor)

## Configuração, uma vez só

A publicação usa **publicação confiável** (trusted publishing): o npm confere pelo GitHub que quem está mandando a versão é o fluxo `release.yml` deste repo. Não tem token pra guardar nem pra vencer.

**No npm**, em cada pacote (`@yorgute/tokens` e `@yorgute/ds`), em Settings, Trusted Publisher, GitHub Actions:

- Organization or user: `Y-org-ute`, com essas maiúsculas e minúsculas. O npm compara letra por letra com o nome da org no GitHub: se a org mudar de grafia (ex.: `y-ORG-ute`), a fila recusa com **E401** até as duas grafias baterem
- Repository: `Yorgute-Design-System`
- Workflow filename: `release.yml`
- Environment: **vazio** (o fluxo não usa ambiente; se preencher, o npm recusa)
- Permissões: só **npm stage publish** (a fila). Não marque "npm publish"

Uma configuração nova expira se nenhuma versão passar por ela em 48 horas. Se expirar, apague e crie de novo logo antes de mergear o próximo PR de versão.

**No GitHub**, nas configurações da org `Y-org-ute`, em Actions, General: em "Policies", este repositório liberado (em "Selected repositories" ou "All repositories"), "Allow all actions and reusable workflows" e, em Workflow permissions, "Allow GitHub Actions to create and approve pull requests". Sem isso, o PR de versão não abre.

Não use token com bypass de 2FA: o npm desliga a publicação direta com esse tipo de token em janeiro de 2027.

## Publicar à mão

Se precisar publicar do computador (a primeira versão, por exemplo):

A conta precisa ter 2FA ligada pra publicar (o npm exige desde 2025). Publique um pacote de cada vez, tokens primeiro, porque o `npm publish` pede a confirmação da 2FA no terminal:

```bash
npm login                          # conta com 2FA e acesso à org yorgute
npm test                           # tokens, contraste e testes
npm publish -w @yorgute/tokens     # o build roda sozinho antes
npm publish -w @yorgute/ds
git tag @yorgute/tokens@X.Y.Z && git tag @yorgute/ds@X.Y.Z
git push --follow-tags
```

Foi assim que saiu a 0.1.0, em 30/11/2026.

## Conferir antes

```bash
npm pack -w @yorgute/tokens -w @yorgute/ds --dry-run
```

Mostra exatamente o que vai em cada pacote. O `@yorgute/ds` leva só `dist/`, README, CHANGELOG e LICENSE.
