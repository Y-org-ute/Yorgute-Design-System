# 0008 · "Sotaque" vira "tema"

**Status:** aceita (01/12/2026), sai na 0.2.0

Até a 0.1.0, os temas do Yorgute DS se chamavam **sotaques** (decisão 0003). A partir da 0.2.0, o nome é **tema**, em tudo: código, tokens, Vitrine e documentação.

## Por quê

- "Tema" é a palavra que quem chega já conhece. "Sotaque" pedia explicação antes de qualquer coisa.
- O app do Yorgute, o Figma e o case no kawe.ski já falam em tema. O DS ficava sozinho com outro nome.

## O que muda

| Antes (0.1) | Agora (0.2) |
|---|---|
| `data-sotaque="saudade"` | `data-tema="saudade"` |
| `<ThemeProvider sotaque="saudade">` | `<ThemeProvider tema="saudade">` |
| tipo `Sotaque` | tipo `Tema` |
| pasta `sotaques/` | pasta `temas/` |
| `tokens.json` → `sotaques` | `tokens.json` → `temas` |
| extensão DTCG `yds.sotaque` | extensão DTCG `yds.tema` |
| Vitrine `#sotaque`, "Crie seu sotaque" | Vitrine `#tema`, "Crie seu tema" |

## Compatibilidade até a 1.0

- O CSS dos tokens responde aos dois atributos: `data-sotaque` continua funcionando.
- O `ThemeProvider` aceita `sotaque` como apelido de `tema`, e o tipo `Sotaque` continua exportado. Os dois estão marcados como obsoletos.
- O build dos tokens ainda lê a extensão `yds.sotaque` em temas feitos antes da troca.
- O endereço `#sotaque` da Vitrine leva pro `#tema`.

Só a chave `sotaques` do `tokens.json` muda sem apelido: quem lia o JSON passa a ler `temas`.

Na 1.0, os nomes antigos saem.
