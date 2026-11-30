# @yorgute/ds

Os componentes React do Yorgute DS.

```tsx
import { YdsProvider, Button } from "@yorgute/ds";
import "@yorgute/tokens/tokens.css";
import "@yorgute/ds/styles.css";

<html data-sotaque="yorgute">
  <YdsProvider locale="pt-BR">
    <Button>Postar</Button>
    <Button variant="accent" href="/espacos">Ver espaços</Button>
  </YdsProvider>
</html>
```

## Comandos

- `npm run build`: compila pra `dist/` (ESM + tipos) e junta o CSS
- `npm test`: build + testes de renderização (node:test)
- `npm run preview`: gera `preview/button.html` com todas as cenas nos 5 sotaques

## Componentes

| Componente | Status |
|---|---|
| Button | piloto da onda Base · [migração](../../docs/migracao/button.md) |

Cada componente tem: `Nome.tsx`, `nome.css` (só tokens `--yds-*`), `Nome.vitrine.tsx` (cenas) e teste em `test/`.

Overlays e campos complexos (Dialog, Combobox, Menu, Popover, Slider) vão sobre o Base UI. Ver `docs/decisoes/0005`.
