# Changesets

Cada mudança que chega no npm passa por aqui. Ao terminar uma mudança num pacote publicado:

```bash
npx changeset
```

Escolha o pacote, o tipo (patch, minor ou major) e escreva uma linha pra quem usa o pacote, em português. O arquivo gerado vai junto no PR.

Os dois pacotes (`@yorgute/tokens` e `@yorgute/ds`) andam na mesma versão: sobe um, sobe o outro.

Quando entra na `main`, o GitHub abre um PR "Versionar pacotes" com o changelog. Ao mergear esse PR, ele publica no npm. Detalhes em `docs/publicar.md`.
