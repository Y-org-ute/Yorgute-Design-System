# @yorgute/ds

[![npm](https://img.shields.io/npm/v/@yorgute/ds?label=npm&color=6d47c0)](https://www.npmjs.com/package/@yorgute/ds) [![CI](https://github.com/Y-org-ute/Yorgute-Design-System/actions/workflows/ci.yml/badge.svg)](https://github.com/Y-org-ute/Yorgute-Design-System/actions/workflows/ci.yml) [![Vulnerabilidades conhecidas](https://snyk.io/test/npm/@yorgute/ds/badge.svg)](https://snyk.io/test/npm/@yorgute/ds) [![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-151515)](https://github.com/Y-org-ute/Yorgute-Design-System/blob/main/LICENSE)

Os componentes React do Yorgute DS: 88 componentes acessíveis, com textos em português, inglês e espanhol e cinco temas de cor.

```bash
npm i @yorgute/ds
```

O `@yorgute/tokens` vem junto. React 19 é peer dependency.

```tsx
import "@yorgute/tokens/tokens.css";
import "@yorgute/ds/styles.css";
import { YdsProvider, Button } from "@yorgute/ds";

// no <html>: data-tema="yorgute" (ou limpo, madrugada, nebulosa, saudade)
<YdsProvider locale="pt-BR">
  <Button>Postar</Button>
  <Button variant="accent" href="/espacos">Ver espaços</Button>
</YdsProvider>
```

Pra trocar o tema só de uma área, use `ThemeProvider`. Menus, janelas e afins abertos ali dentro herdam o tema.

## Ícones

Recomendamos o [Phosphor](https://phosphoricons.com), sempre dentro do `Icon`, que cuida de tamanho, cor e acessibilidade:

```bash
npm i @phosphor-icons/react
```

```tsx
import { Icon } from "@yorgute/ds";
import { HeartIcon } from "@phosphor-icons/react";

<Icon label="Curtido"><HeartIcon weight="fill" /></Icon>
```

## Componentes

| Categoria | Componentes |
|---|---|
| Ações | Button, ButtonGroup, Link, ToggleGroup, Chip, Kbd |
| Formulários | Field, Fieldset, TextInput, Textarea, PasswordInput, SearchInput, NumberInput, Checkbox, Radio, Switch, Select, Combobox, DatePicker, DateInput, OTPInput, FileUpload, Slider, Rating, SegmentedControl, CharacterCount, ColorPicker, ErrorSummary |
| Feedback | Alert, Banner, Toast, ProgressBar, Spinner, Skeleton, EmptyState, StatusLabel, Badge |
| Conteúdo | Avatar, AvatarGroup, Card, Cover, Heading, Prose, Icon, Image, List, Table, Tag, Truncate |
| Navegação | Tabs, Accordion, Breadcrumbs, Pagination, NavList, BottomNav, Stepper, Carousel, ScrollArea, SkipLink, CommandPalette |
| Sobreposição | Dialog, AlertDialog, Drawer, Popover, Tooltip, Menu, ContextMenu, HoverCard |
| Estrutura | AppShell, Header, Footer, SplitLayout, Stack, Separator, ThemeProvider, VisuallyHidden, MadeWithYorgute |
| Kit social | Feed, Composer, ReactionBar, UserIdentity, RelativeTime, Notebook, Masonry, Marquee, LiveIndicator, InlineEdit, ImageCropper |

## Acessibilidade

Mirado em WCAG 2.2 AA. Os pares de contraste dos cinco temas são medidos no build e o build falha se algum cair. A Vitrine roda o axe-core em cada exemplo.

## Mais

- [Vitrine: uma página por componente, com exemplos vivos](https://ds.yorgute.com)
- [Repositório e guias de migração](https://github.com/Y-org-ute/Yorgute-Design-System)
- [Changelog](./CHANGELOG.md)

Licença MIT. O nome e a marca Yorgute têm regras próprias: veja `MARCA.md` no repositório.
