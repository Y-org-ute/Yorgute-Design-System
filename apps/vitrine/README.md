# Vitrine · playground

O "Storybook" do Yorgute DS, feito com o próprio DS. Hoje é o playground pra testar os componentes de verdade; depois vira o site de docs.

```bash
npm run play
```

Abre em `http://localhost:4321` (troque a porta com `PORT=5000 npm run play`).

- **Tudo interativo:** menus, gavetas, toasts e abas funcionam com mouse, teclado e toque.
- **Sotaque e idioma** no topo, sem recarregar. A escolha fica salva no navegador.
- **Recarrega sozinho** quando um componente, um CSS ou um token muda.
- **Acha as cenas sozinho:** todo arquivo `Nome.vitrine.tsx` dentro de `packages/react/src/components/` aparece aqui. Criou um novo? Reinicie o `npm run play`.

Por baixo: esbuild lendo os fontes direto (sem build do pacote), então o que você vê é o código atual.
