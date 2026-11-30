# 0004 · Cores de feedback dos sotaques Yorgute e Saudade

**Status:** aceita (30/11/2026): opção 2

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

Decisão: opção 2.

- Papel novo `feedback.{success,danger,info}.accent`: a cor clara, só de enfeite (borda, barra). Nunca em texto nem em ícone, porque ícone também precisa de 3:1.
- `feedback.*.fg` passa a ser texto **e** ícone. Nos sotaques yorgute e saudade virou a versão escura que o sotaque limpo já usava: `#0b724a` (sucesso), `#a8304e` (perigo), `#2f6ea0` (informação).
- Resultado no placar: todos os pares dos 5 sotaques passam AA.
