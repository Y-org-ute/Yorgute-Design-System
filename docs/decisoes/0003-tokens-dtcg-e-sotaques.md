# 0003 · Tokens em DTCG 2025.10 e temas como sotaques

**Status:** aceita (30/11/2026)

- Os tokens são escritos no formato DTCG 2025.10, a primeira versão estável do padrão do W3C Design Tokens Community Group (out/2025). Dá pra gerar CSS, Figma, Tailwind e mobile da mesma fonte.
- Temas se chamam **sotaques**. Cada sotaque é um arquivo com os mesmos papéis de cor (25 na criação, 28 depois da decisão 0004); o build falha se algum papel faltar.
- Nomes dos papéis são genéricos (`primary`, `accent`, `feedback.danger`), sem a semântica por território do Yorgute (amarelo = Espaços, roxo = Boca do Povo), que fica no app de exemplo.
- O sotaque padrão é o `limpo`: neutro, serve de ponto de partida pra qualquer marca.
- Os valores dos 5 sotaques foram lidos de `src/ui/foundations` do app Yorgute em 30/11/2026, sem alteração.
