# v1.2 · kit social

O que nenhum dos grandes design systems tem: as peças de uma rede social de verdade, com a régua de acessibilidade do resto do Yorgute DS.

| Componente | Pra quê | Acessibilidade | Antes |
|---|---|---|---|
| `Feed` + `FeedItem` | lista de posts | `role="feed"` da W3C, Page Down/Up entre posts, `aria-posinset`/`setsize`, "Carregar mais" em vez de rolagem infinita | listas soltas |
| `Composer` | escrever post ou recado | combobox de sugestões: `@` pessoas, `#` hashtags; setas, Enter/Tab completam, Esc fecha; ⌘ Enter envia; contador | composer do app |
| `SocialText` | mostrar o post com @, # e links clicáveis | só texto e `<a>`, nunca HTML injetado; e-mail não vira menção | `RichTextContent` |
| `ReactionBar` | curtir e responder | coração com `aria-pressed`, texto "Curtir, 12 curtidas" pro leitor; números compactos no idioma; pulinho some com movimento reduzido | `InteractionBar` |
| `UserIdentity` | avatar, nome e @ | nome só se for diferente do @; o link é o bloco todo | `UserIdentity` + `UserHandle` |
| `RelativeTime` | "há 2 h" | `<time dateTime>` com data completa no `title`; atualiza sozinho; vira data fixa depois de 7 dias | datas formatadas na mão |
| `Notebook` | o caderninho do perfil | itens numa lista de verdade; foto com `alt` | `Notebook` |
| `Masonry` | mural de alturas diferentes | a ordem do HTML é a ordem dos itens (Tab e leitor seguem 1, 2, 3) | `MasonryGrid` (CSS columns, ordem por coluna) |
| `Marquee` | letreiro de avisos | botão de pausar (WCAG 2.2.2), para no hover e no foco, parado com movimento reduzido, texto lido uma vez | `Marquee` (sem pausa) |
| `LiveIndicator` | presença e "Ao vivo" | cada status tem forma própria além da cor (cheia, meia-lua, traço, vazia) e nome pro leitor | `StatusPill` / bolinhas |
| `InlineEdit` | editar ali mesmo | lápis com nome do campo; Enter salva, Esc desiste, foco volta pro lápis; erro anunciado | edição na mão |
| `ImageCropper` + `cropImage` | enquadrar foto de perfil ou capa | área focável com instrução; setas movem, + e − dão zoom; slider de zoom | novo |
| `ColorPicker` | escolher cor de marca ou de espaço | mostra o contraste ao vivo e oferece a cor mais parecida que passa | novo |

Também exportado: `contrastRatio(a, b)` e `fixContrast(cor, fundo, mínimo)`, pra quem quiser checar cor no próprio produto.

## Testado no navegador

Compositor sugere "@a" (Ana) e "#su" (#surf, #surfbh), completa com Enter e Tab, publica com ⌘ Enter e limpa; curtir alterna; Page Down pula pro próximo post; "Carregar mais" traz o resto e mostra "Você viu tudo por aqui"; tempo relativo ("agora", "há 12 min.", "ontem", "21 de nov."); letreiro pausa; mural na ordem 1 a 6; InlineEdit recusa vazio, salva e devolve o foco; ColorPicker ajusta de 1,62:1 pra 4,64:1; recorte responde a teclado e zoom. Nenhum erro no console.
