import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Dialog, AlertDialog, Badge, Card, Fieldset, ProgressBar, SearchInput, Separator, SkipLink, Spinner, Stack, ThemeProvider, VisuallyHidden,
  Button, Field, TextInput, AppShell, YdsProvider,
} from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("Dialog e AlertDialog fechados: só o gatilho, com aria-haspopup", () => {
  const d = html(h(Dialog, { trigger: h(Button, null, "Editar"), title: "Editar espaço" }, "corpo"));
  assert.match(d, /aria-haspopup="dialog"/);
  assert.doesNotMatch(d, /Editar espaço/);
  const a = html(h(AlertDialog, { trigger: h(Button, null, "Sair"), title: "Sair?", description: "Você perde o acesso.", confirmLabel: "Sair", onConfirm: () => {} }));
  assert.match(a, /aria-haspopup="dialog"/);
});

test("AlertDialog: cancelar traduzido existe nas mensagens (o portal só abre no navegador)", async () => {
  const { messages } = await import("../dist/index.js");
  assert.equal(messages["pt-BR"].cancel, "Cancelar");
  assert.equal(messages.en.cancel, "Cancel");
});

test("Badge: número, teto 99+, some no zero, label pro leitor", () => {
  assert.match(html(h(Badge, { count: 3 })), />3</);
  assert.match(html(h(Badge, { count: 150 })), />99\+</);
  assert.equal(html(h(Badge, { count: 0 })), "");
  const anchored = html(h(Badge, { count: 3, label: "3 recados novos" }, h("svg")));
  assert.match(anchored, /yds-badge-anchor/);
  assert.match(anchored, /<span aria-hidden="true">3<\/span><span class="yds-visually-hidden">3 recados novos<\/span>/);
  assert.match(html(h(Badge, { dot: true })), /yds-badge--dot/);
});

test("Card: article com título h3; com href o link é o título", () => {
  const out = html(h(Card, { title: "Surf BH", href: "/espacos/surf", eyebrow: "Esportes", footer: h(Button, null, "Participar") }, "texto"));
  assert.match(out, /^<article class="yds-card yds-card--default yds-card--interactive">/);
  assert.match(out, /<h3 class="yds-card__title"><a class="yds-card__link" href="\/espacos\/surf">Surf BH<\/a><\/h3>/);
  assert.match(html(h(Card, { title: "x", headingLevel: 2, as: "li" })), /^<li[^>]*><div class="yds-card__body"><h2/);
});

test("Fieldset: legend, descrição e erro ligados por aria", () => {
  const out = html(h(Fieldset, { legend: "Endereço", description: "Onde você mora.", error: "Falta a cidade" }, h(Field, { label: "Cidade" }, h(TextInput))));
  assert.match(out, /<legend class="yds-fieldset__legend">Endereço<\/legend>/);
  assert.match(out, /aria-invalid="true"/);
  assert.match(out, /aria-describedby="[^"]+-desc [^"]+-err"/);
});

test("ProgressBar: role progressbar com valor; sem valor é indeterminada", () => {
  const out = html(h(ProgressBar, { value: 40, label: "Enviando foto", showValue: true }));
  assert.match(out, /role="progressbar"/);
  assert.match(out, /aria-valuenow="40"/);
  assert.match(out, /Enviando foto/);
  assert.match(html(h(ProgressBar, { value: null })), /data-indeterminate/);
  assert.match(html(h(ProgressBar, { value: 10 })), /aria-label="Progresso"/);
});

test("SearchInput: type search, lupa, nome padrão e teclado de busca", () => {
  const out = html(h(SearchInput, { placeholder: "Buscar espaços" }));
  assert.match(out, /type="search"/);
  assert.match(out, /aria-label="Buscar"/);
  assert.match(out, /enterKeyHint="search"/i);
  const inField = html(h(Field, { label: "Buscar pessoas" }, h(SearchInput)));
  assert.doesNotMatch(inField, /aria-label="Buscar"/);
});

test("Separator, SkipLink, Spinner e VisuallyHidden", () => {
  assert.match(html(h(Separator)), /role="separator"/);
  assert.match(html(h(Separator, { label: "ou" })), /<span class="yds-separator__label">ou<\/span>/);
  assert.match(html(h(Separator, { decorative: true })), /aria-hidden="true"/);
  assert.match(html(h(SkipLink)), /<a href="#conteudo" class="yds-skip-link">Pular pro conteúdo<\/a>/);
  assert.match(html(h(AppShell, null, "x")), /class="yds-skip-link"/);
  const sp = html(h(Spinner));
  assert.match(sp, /role="status"/);
  assert.match(sp, /Carregando/);
  assert.doesNotMatch(html(h(Spinner, { decorative: true })), /role="status"/);
  assert.match(html(h(VisuallyHidden, null, "oi")), /<span class="yds-visually-hidden">oi<\/span>/);
});

test("Stack: gap vira variável do token", () => {
  const out = html(h(Stack, { direction: "horizontal", gap: 8, justify: "between", wrap: true }, "a", "b"));
  assert.match(out, /--yds-stack-gap:var\(--yds-space-8\)/);
  assert.match(out, /--yds-stack-justify:space-between/);
  assert.match(out, /yds-stack--horizontal yds-stack--wrap/);
});

test("ThemeProvider: tema na caixa e idioma pros filhos", () => {
  const out = html(h(ThemeProvider, { tema: "madrugada", locale: "en" }, h(Spinner)));
  assert.match(out, /data-tema="madrugada"/);
  assert.match(out, /Loading/);
  const nested = html(h(YdsProvider, { locale: "es" }, h(ThemeProvider, { tema: "saudade" }, h(SkipLink))));
  assert.doesNotMatch(nested, /Pular pro conteúdo/);
});

test("ThemeProvider: sotaque, o nome antigo, ainda funciona até a 1.0", () => {
  const out = html(h(ThemeProvider, { sotaque: "nebulosa" }, h(Spinner)));
  assert.match(out, /data-tema="nebulosa"/);
  const both = html(h(ThemeProvider, { tema: "limpo", sotaque: "nebulosa" }, h(Spinner)));
  assert.match(both, /data-tema="limpo"/, "tema ganha do apelido antigo");
});

test("tokens.css: data-tema e data-sotaque (nome antigo) valem pros 5 temas", async () => {
  const { readFileSync } = await import("node:fs");
  const css = readFileSync(new URL("../../tokens/dist/tokens.css", import.meta.url), "utf8");
  for (const t of ["limpo", "madrugada", "yorgute", "nebulosa", "saudade"]) {
    assert.match(css, new RegExp(`\\[data-tema="${t}"\\],\\s*\\[data-sotaque="${t}"\\]`));
  }
});
