# Roadmap

Saiu do benchmark de 30/11/2026, que cruzou os 75 componentes do pacote `@yorgute/ds` com Carbon, Primer, Atlassian, GOV.UK, Base UI e shadcn/ui, e com a frequência de cada tipo no component.gallery. Resultado: dos 90 tipos de componente do mercado, 50 já existem, 14 existem pela metade e 26 faltam.

## Onda 0 · Fundação (agora)

- [x] Repo, licença, marca, regras pra IA
- [x] Tokens em DTCG 2025.10 e os 5 sotaques, com placar de contraste
- [ ] CI rodando o build dos tokens
- [ ] Decidir as cores de feedback dos sotaques Yorgute e Saudade (ver `docs/decisoes/0004`)

## Onda Base · padronizar os 46 que já existem

Trazer do `@yorgute/ds` pro `@yorgute/ds`, com nome de mercado, API revisada e tokens `--yds-*`.

- [x] **Button** (piloto, junta Button + ButtonLink)
- [x] **Lote 1 · formulários:** Field, TextInput, Select

Accordion, Alert, App shell, Avatar, Avatar group, Banner, Breadcrumbs, Checkbox, Chip, Combobox, Date picker, Drawer / Sheet, Empty state, Error summary, File upload, Header, Heading, Hero / Cover, Icon, Image, Link, List, Menu, Navigation, OTP input, Pagination, Popover, Prose, Radio, Scroll area, Segmented control, Skeleton, Split layout, Status label, Table, Tabs, Tag, Textarea, Toast, Switch, Tooltip, Truncate.

Juntar ou renomear: Button + ButtonLink, CheckboxControl + CheckboxOption, RadioControl + RadioOption, Menu + Dropdown, Autocomplete → Combobox, SwitchToggle → Switch, Hyperlink → Link, FormInputText → TextInput.

Fica fora do núcleo: DocHeader, DocSection, ComponentsIndexDrawer e TokenTable (vão pra Vitrine); BrandLogo, LegalOverlay, PageIntro, SpaceCoverHeader, PublicPageShell e os cards de atividade (vão pro app de exemplo).

## v1.0 · essencial (14)

Dialog, Alert dialog, Badge, Card, Field, Fieldset, Progress bar, Search input, Separator, Skip link, Spinner, Stack / layout, Theme provider, Visually hidden.

## v1.1 · completo (15)

Button group, Carousel, Character count, Command palette, Context menu, Date input, Footer, Hover card, Kbd, Number input, Password input, Rating, Slider, Stepper, Toggle group.

## v1.2 · kit social (12)

Reaction bar, User identity, Notebook, Timeline / feed, Rich text composer, Relative time, Inline edit, Image cropper, Color picker com aviso de contraste, Masonry, Marquee, Live indicator.

## Depois

Tree view, Video, Quote.
