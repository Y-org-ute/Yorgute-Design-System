# Roadmap

Saiu do benchmark de 30/11/2026, que cruzou os 75 componentes do pacote `@yorgute/ds` com Carbon, Primer, Atlassian, GOV.UK, Base UI e shadcn/ui, e com a frequência de cada tipo no component.gallery. Resultado: dos 90 tipos de componente do mercado, 50 já existem, 14 existem pela metade e 26 faltam.

## Onda 0 · Fundação (agora)

- [x] Repo, licença, marca, regras pra IA
- [x] Tokens em DTCG 2025.10 e os 5 sotaques, com placar de contraste
- [x] CI rodando o build dos tokens e os testes
- [x] Decidir as cores de feedback dos sotaques Yorgute e Saudade (ver `docs/decisoes/0004`)

## Onda Base · padronizar os 46 que já existem

Trazer do pacote antigo (`packages/yorgute-ds` do repo Yorgute-Design-System) pro `@yorgute/ds` deste repo, com nome de mercado, API revisada e tokens `--yds-*`.

- [x] **Button** (piloto, junta Button + ButtonLink)
- [x] **Lote 1 · formulários:** Field, Link, TextInput, Textarea, Checkbox, Radio, Switch, Select
- [x] **Lote 2 · mostrar coisas:** Alert, Banner, Toast, Tag, Chip, Avatar, Avatar group, Skeleton, Empty state, Status label, Image, Truncate
- [x] **Lote 3 · navegar e sobrepor:** Tabs, Menu, Popover, Tooltip, Drawer / Sheet, Accordion, Breadcrumbs, Pagination
- [x] **Lote 4 · estrutura e o resto:** App shell, Header, Split layout, Table, OTP input, File upload, Date picker, Combobox, Segmented control, Scroll area, List, Navigation, Heading, Prose, Hero / Cover, Icon, Error summary

Juntar ou renomear: Button + ButtonLink, CheckboxControl + CheckboxOption, RadioControl + RadioOption, Menu + Dropdown, Autocomplete → Combobox, SwitchToggle → Switch, Hyperlink → Link, FormInputText → TextInput.

Fica fora do núcleo: DocHeader, DocSection, ComponentsIndexDrawer e TokenTable (vão pra Vitrine); BrandLogo, LegalOverlay, PageIntro, SpaceCoverHeader, PublicPageShell e os cards de atividade (vão pro app de exemplo).

## Publicação

- [x] `@yorgute/tokens` e `@yorgute/ds` prontos pro npm: Changesets, changelog, fluxo de publicação no GitHub e teste de instalação num projeto limpo
- [x] 0.1.0 publicada no npm em 30/11/2026: [`@yorgute/ds`](https://www.npmjs.com/package/@yorgute/ds) e [`@yorgute/tokens`](https://www.npmjs.com/package/@yorgute/tokens)
- [x] Publicação confiável (trusted publishing) com fila: o GitHub põe na fila do npm e a Natasha aprova com 2FA
- [ ] Primeira versão pela fila (valida a configuração no npm)

## Vitrine

- [x] Página por componente gerada do código (props do TypeScript, tokens do CSS, exemplos que são o próprio código)
- [x] Crie seu sotaque: 2 cores viram os 30 papéis com contraste garantido (testado em 2.060 combinações aleatórias)
- [x] axe-core ao vivo em cada exemplo; 0 problemas WCAG 2.2 AA nos 89 exemplos e nos 5 sotaques
- [x] Busca ⌘K (inclusive por nome antigo) e Copiar pra IA
- [ ] Conteúdo "quando usar / quando não usar" escrito à mão pra cada componente
- [ ] No ar num endereço público (GitHub Pages ou Vercel)

## v1.0 · essencial (14) ✓

- [x] Dialog, Alert dialog, Badge, Card, Field, Fieldset, Progress bar, Search input, Separator, Skip link, Spinner, Stack / layout, Theme provider, Visually hidden
- [x] Contraste garantido no build: 150 pares, papel `primary.mark`, Saudade e hovers corrigidos (decisão 0007)

## v1.1 · completo (15) ✓

- [x] Button group, Carousel, Character count, Command palette, Context menu, Date input, Footer, Hover card, Kbd, Number input, Password input, Rating, Slider, Stepper, Toggle group (ver `docs/migracao/completo.md`)

## v1.2 · kit social (12) ✓

- [x] Reaction bar, User identity, Notebook, Timeline / feed, Rich text composer (+ SocialText), Relative time, Inline edit, Image cropper, Color picker com aviso de contraste, Masonry, Marquee, Live indicator (ver `docs/migracao/social.md`)

## Depois

Tree view, Video, Quote.
