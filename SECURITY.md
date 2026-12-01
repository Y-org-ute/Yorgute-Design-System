# Segurança

## Achou uma falha?

Não abra uma issue pública. Avise em particular por um destes caminhos:

1. **No GitHub:** na aba [Security](https://github.com/Y-org-ute/Yorgute-Design-System/security), em "Report a vulnerability". Só quem mantém o projeto vê.
2. **Por email:** contato@yorgute.com, com "Segurança" no assunto.

Conte o que encontrou, como reproduzir e qual versão do pacote você usa. A gente responde em até 5 dias úteis e avisa quando a correção sair. Se quiser, seu nome entra nos agradecimentos da versão.

## Versões que recebem correção

Enquanto o projeto estiver em 0.x, só a versão mais recente de `@yorgute/ds` e `@yorgute/tokens` recebe correção de segurança.

## Como o projeto se protege

- Nada vai pro npm sem aprovação manual com 2FA: o GitHub só põe a versão na fila (publicação confiável, sem token guardado). Ver [docs/publicar.md](docs/publicar.md).
- A `main` só recebe mudança por PR, com o CI passando.
- O GitHub procura segredos em cada push e bloqueia antes de entrar (secret scanning com push protection).
- O Dependabot avisa de dependência com falha conhecida e abre o PR de atualização.
