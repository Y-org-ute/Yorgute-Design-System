# 0005 · Base de comportamento acessível

**Status:** proposta, falta confirmar

Overlays e campos complexos (Dialog, Alert dialog, Combobox, Menu, Popover, Tooltip, Slider) ficam sobre o Base UI, que entrega comportamento acessível sem estilo: foco preso, teclado, leitor de tela, posicionamento. O visual continua 100% do Yorgute DS.

Alternativa: manter o `useFloatingPanel` próprio do `@yorgute/ds`, com mais código pra manter e testar sozinha.
