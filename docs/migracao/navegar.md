# Migração: lote 3 · navegar e sobrepor

Overlays e navegação agora ficam sobre o Base UI (decisão 0005): foco, teclado, Esc, clique fora e leitor de tela vêm prontos e testados.

| Antes (`packages/yorgute-ds`) | Agora (`@yorgute/ds`) | O que muda |
|---|---|---|
| `Tabs` | `Tabs` + `TabList` + `Tab` + `TabPanel` | Setas andam entre as abas; sublinhado que desliza |
| `Accordion` (protótipo do hub) | `Accordion` + `AccordionItem title` | `headingLevel` pro título; `multiple` pra várias abertas |
| `Tooltip` | `Tooltip content` em volta do gatilho | Não aparece no toque (limite do Base UI e das dicas em geral): nunca guarde informação essencial nela |
| `Popover` + `useFloatingPanel` | `Popover trigger title` | No celular continua flutuante; pra sheet use `Drawer side="bottom"` |
| `Menu` + `Dropdown` | `Menu trigger` + `MenuItem` / `MenuLinkItem` / `MenuSeparator` / `MenuGroup` | Setas, letra pra pular, Esc devolve o foco ao botão; `tone="danger"` |
| `Drawer` + `StackSheet` | `Drawer side="right" | "left" | "bottom"` | Arrastar pra fechar; foco preso dentro; título obrigatório |
| `SideNavigation` | `NavList` (lote 4, veja [estrutura](./estrutura.md)) | |
| `Breadcrumb` | `Breadcrumbs items` | Último item é a página atual (`aria-current`); `renderLink` pro Link do Next |
| `Pagination` (protótipo do hub) | `Pagination page total onPageChange` ou `getHref` | Com `getHref` vira links (bom pra SEO); faixa com reticências |
| `AvatarStack` (com dialog próprio) | `AvatarGroup expandable` | A lista completa abre num Popover |

## Testado no navegador

Menu abre, setas navegam e Esc fecha com o foco de volta no botão; a gaveta prende o foco e fecha com Esc; popover, toast, abas no teclado, accordion e paginação funcionando; troca de sotaque e idioma sem recarregar; nenhum erro no console.
