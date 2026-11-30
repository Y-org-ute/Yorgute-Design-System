# 0004 · Cores de feedback dos sotaques Yorgute e Saudade

**Status:** em aberto

O placar de contraste gerado no build mostrou que, nos sotaques `yorgute` e `saudade`, a cor de destaque de sucesso, perigo e informação não passa AA quando usada como texto sobre o próprio fundo de feedback:

| Par | Contraste |
|---|---|
| sucesso | 2,74:1 |
| perigo | 2,07:1 |
| informação | 2,37:1 |

No app, essas cores são usadas sobretudo em ícone e borda, onde o mínimo é 3:1 e ainda assim não chega.

Opções:

1. Escurecer o `fg` desses dois sotaques (como o `limpo` já faz, com 4,98 / 5,71 / 4,55).
2. Separar em dois papéis: `fg` (texto, AA) e `icon` (decorativo).
3. Manter como está e documentar que essas cores não podem ser usadas como texto.

Recomendação: opção 2, que preserva o visual atual e deixa a regra explícita.
