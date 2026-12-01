# 0003 · Tokens em DTCG 2025.10 e temas como sotaques

**Status:** aceita (30/11/2026). O nome "sotaque" virou "tema" na [0008](0008-sotaque-vira-tema.md); o resto continua valendo.

- Os tokens são escritos no formato DTCG 2025.10, a primeira versão estável do padrão do W3C Design Tokens Community Group (out/2025). Dá pra gerar CSS, Figma, Tailwind e mobile da mesma fonte.
- Temas se chamam **sotaques**. Cada sotaque é um arquivo com os mesmos papéis de cor (25 na criação, 29 depois da decisão 0004 e do `accent.on`); o build falha se algum papel faltar.
- Nomes dos papéis são genéricos (`primary`, `accent`, `feedback.danger`), sem a semântica por território do Yorgute (amarelo = Espaços, roxo = Boca do Povo), que fica no app de exemplo.
- O sotaque padrão é o `limpo`: neutro, serve de ponto de partida pra qualquer marca.
- Os valores dos 5 sotaques foram lidos de `src/ui/foundations` do app Yorgute em 30/11/2026, sem alteração.

## Correção (30/11/2026): primary é o roxo, accent é o amarelo

Na primeira versão, o sotaque `yorgute` tinha o amarelo como `primary`, copiando o nome antigo `action-primary` do app. Corrigido pra seguir a decisão da Natasha (primary = roxo, accent = amarelo) e o uso real: no app, o botão padrão (tom "primary") é lilás e o amarelo é o tom "secondary".

Valores sólidos por sotaque; os acabamentos especiais dos botões (gradiente do Saudade, brilho do Nebulosa, contorno do Limpo) ficam pra uma camada de acabamento do sotaque. No Saudade, o azul e o rosa foram escurecidos um passo (`#2f6ea0` e `#cb037b`) pra passar AA com texto branco.
