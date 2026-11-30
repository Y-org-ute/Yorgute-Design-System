# Migração: Button e ButtonLink → Button

O `Button` do Yorgute DS público junta o `Button` e o `ButtonLink` do pacote antigo (`packages/yorgute-ds`). Com `href`, ele vira link.

## Props

| Antes | Agora | Observação |
|---|---|---|
| `label="Salvar"` | `children`: `<Button>Salvar</Button>` | Sem texto padrão "Label" |
| `tone="primary"` (lilás) | `variant="primary"` | O roxo/lilás é o principal |
| `tone="secondary"` (amarelo) | `variant="accent"` | O amarelo é o destaque |
| `tone="neutral"`, `"danger"`, `"success"`, `"ghost"` | mesmo nome em `variant` | |
| `size="medium"` / `"large"` | `size="md"` / `"lg"` | md tem área de toque de 44px |
| `iconName="Heart"` + `iconPosition="left"` | `startIcon={<Heart />}` | Recebe qualquer ícone (sprite, Phosphor, SVG) |
| `iconPosition="right"` | `endIcon={...}` | |
| `iconPosition="only"` + `label` | sem `children` + `aria-label` | Aviso no console se faltar `aria-label` |
| `customIcon={...}` | `startIcon={...}` | |
| `visualState="hover"` etc. | removido | Era pra doc; a Vitrine força estados sozinha |
| `<ButtonLink href label />` | `<Button href>texto</Button>` | |
| — | `loading` | Novo: spinner, `aria-busy`, continua focável, texto do `locale` |
| — | `fullWidth` | Novo |
| `data-sound` | removido | Som é coisa do app Yorgute, não do DS |

## O que mudou de comportamento

- **Sem ícone por padrão.** O antigo mostrava o ícone "Default" quando ninguém passava `iconName`.
- **Link desabilitado** perde o `href`, ganha `role="link"` e `aria-disabled`: não navega e o leitor anuncia "desabilitado".
- **Sombra sólida** saiu do componente. Acabamentos por sotaque (gradiente do Saudade, brilho do Nebulosa) entram numa camada própria depois.
- **Classes** `.ds-button*` viraram `.yds-button*`; tokens `--color-*` viraram `--yds-color-*`.
