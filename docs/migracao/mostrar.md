# Migração: lote 2 · mostrar coisas

| Antes (`packages/yorgute-ds`) | Agora (`@yorgute/ds`) | O que muda |
|---|---|---|
| `Alert state="attention"` | `Alert status="danger"` | status: `info`, `success`, `danger`, `neutral`. Erro vira `role="alert"` (anunciado na hora) |
| `Alert linkLabel linkHref` | `Alert action={<Link …/>}` | Qualquer ação, não só link |
| `Banner variant="cadastre"` etc. | `Banner title actions media tone` | Genérico. Os 3 banners do Yorgute viram exemplos montados com ele |
| `Toast` (card solto) | `ToastProvider` + `useToast().show({...})` | Fila, tempo, pausa no hover e aviso pro leitor de tela pelo Base UI |
| `Tag tone variation edgeVariation` | `Tag tone shape` | `shape="flag"` é a bandeirola; tons seguem os papéis do sotaque |
| `Chip label` | `Chip>{texto}</Chip>` | `onSelectedChange`; remover com `onRemove` (rótulo "Remover X" no idioma) |
| `Avatar size="small"…` | `Avatar size="sm" | "md" | "lg" | "xl"` + `name` obrigatório | Sem foto ou foto quebrada: iniciais em cor fixa pelo nome. `decorative` ao lado do nome escrito |
| `AvatarStack actors` | `AvatarGroup people max label` | O popover com a lista completa volta no lote 3 |
| `Skeleton shape="line"` + `SkeletonTextBlock` | `Skeleton shape="text" lines` | Para de brilhar com "menos movimento" |
| `EmptyState` | `EmptyState title description media actions size` | `title` obrigatório: um convite, não uma desculpa |
| `StatusPill tone="highlight"` | `StatusLabel status="highlight"` | + `info`, `success`, `danger` e a bolinha `dot` |
| `FallbackImage fallbackSrc` | `Image alt fallbackSrc fallback fit` | `alt` obrigatório, lazy por padrão, proporção real (sem caixa fixa) |
| `ClampedText` | `Truncate lines expandable` | "Ver mais" só aparece se o texto foi cortado de verdade |

## O placeholder colorido do Yorgute

O app usa os avatares placeholder (uzumaki) quando não tem foto. No DS público, o padrão são as iniciais com cor pelo nome, porque as imagens são da marca Yorgute. No app, passe o uzumaki como `fallback` do `Image` ou troque o fundo do `Avatar` por CSS.
