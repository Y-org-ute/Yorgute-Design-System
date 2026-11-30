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
- `npm run play` (na raiz): playground interativo
- `npm run preview`: gera `preview/index.html` com todas as cenas nos 5 sotaques

## Componentes

| Componente | Status |
|---|---|
| Button | onda Base · [migração](../../docs/migracao/button.md) |
| Field, TextInput, Textarea, Select | lote 1 · [migração](../../docs/migracao/formularios.md) |
| Checkbox, RadioGroup + Radio, Switch | lote 1 · [migração](../../docs/migracao/formularios.md) |
| Link | lote 1 |
| Alert, Banner, ToastProvider + useToast | lote 2 · [migração](../../docs/migracao/mostrar.md) |
| Tag, Chip, StatusLabel | lote 2 |
| Avatar, AvatarGroup, Image | lote 2 |
| Skeleton, EmptyState, Truncate | lote 2 |
| Tabs, Accordion, Breadcrumbs, Pagination | lote 3 · [migração](../../docs/migracao/navegar.md) |
| Menu, Popover, Tooltip, Drawer (lateral e sheet) | lote 3, sobre o Base UI |
| MadeWithYorgute | selo de crédito, opcional |

Cada componente tem: `Nome.tsx`, `nome.css` (só tokens `--yds-*`), `Nome.vitrine.tsx` (cenas) e teste em `test/`.

Overlays e campos complexos (Dialog, Combobox, Menu, Popover, Slider) vão sobre o Base UI. Ver `docs/decisoes/0005`.
