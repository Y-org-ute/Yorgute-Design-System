# @yorgute/tokens

Os tokens do Yorgute DS em [DTCG 2025.10](https://www.designtokens.org), com CSS e JSON prontos.

```bash
npm i @yorgute/tokens
```

```css
@import "@yorgute/tokens/tokens.css";
```

```html
<html data-sotaque="saudade">
```

Tudo vira variável `--yds-*`: cor, espaço, raio, traço, tipografia, tamanho e sombra.

## Sotaques

| Sotaque | Modo | Cara |
|---|---|---|
| `limpo` | claro | O padrão. Neutro, pra qualquer produto. |
| `madrugada` | escuro | O Limpo à noite. |
| `yorgute` | claro | Lilás, amarelo e contorno preto. |
| `nebulosa` | escuro | O Yorgute à noite. |
| `saudade` | claro | Azul-acinzentado e rosa-choque. |

Cada sotaque tem os mesmos 30 papéis de cor. Os 150 pares de contraste (texto 4,5:1, borda e gráfico 3:1) são medidos no build e passam WCAG 2.2 AA.

## O que vem no pacote

- `@yorgute/tokens/tokens.css`: variáveis CSS, uma regra por sotaque
- `@yorgute/tokens/tokens.json`: tudo achatado, pra ferramentas e IA
- `@yorgute/tokens/dtcg/*.tokens.json`: as fontes DTCG, pra gerar pra outra plataforma

Quer um sotaque seu? O gerador "Crie seu sotaque", na Vitrine do [repositório](https://github.com/Y-org-ute/Yorgute-Design-System), monta os 30 papéis a partir de duas cores e já ajusta o contraste.

Licença MIT.
