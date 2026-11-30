import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button, YdsProvider } from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("botão padrão: <button type=button>, variante primary, tamanho md", () => {
  const out = html(h(Button, null, "Salvar"));
  assert.match(out, /^<button type="button" class="yds-button yds-button--primary yds-button--md"/);
  assert.match(out, /<span class="yds-button__label">Salvar<\/span>/);
});

test("sem ícone nem texto padrão inventado", () => {
  const out = html(h(Button, null, "Salvar"));
  assert.doesNotMatch(out, /yds-button__icon/);
  assert.doesNotMatch(out, /Label/);
});

test("com href vira link <a> com a mesma aparência", () => {
  const out = html(h(Button, { href: "/perfil", variant: "accent" }, "Ver perfil"));
  assert.match(out, /^<a href="\/perfil" class="yds-button yds-button--accent yds-button--md"/);
});

test("link desabilitado perde o href e anuncia desabilitado", () => {
  const out = html(h(Button, { href: "/x", disabled: true }, "Ir"));
  assert.doesNotMatch(out, /href=/);
  assert.match(out, /role="link"/);
  assert.match(out, /aria-disabled="true"/);
});

test("carregando: continua focável, aria-busy e texto em pt-BR", () => {
  const out = html(h(Button, { loading: true }, "Enviar"));
  assert.doesNotMatch(out, / disabled=""/);
  assert.match(out, /aria-busy="true"/);
  assert.match(out, /yds-button__spinner/);
  assert.match(out, />Carregando<\/span>/);
});

test("o texto de carregando segue o idioma do provider", () => {
  const out = html(h(YdsProvider, { locale: "es" }, h(Button, { loading: true }, "Enviar")));
  assert.match(out, />Cargando<\/span>/);
});

test("só ícone: classe icon-only e aria-label preservado", () => {
  const out = html(h(Button, { "aria-label": "Fechar", startIcon: h("svg") }));
  assert.match(out, /yds-button--icon-only/);
  assert.match(out, /aria-label="Fechar"/);
  assert.match(out, /<span class="yds-button__icon" aria-hidden="true"><svg><\/svg><\/span>/);
});

test("desabilitado de verdade usa o atributo disabled", () => {
  const out = html(h(Button, { disabled: true }, "Salvar"));
  assert.match(out, / disabled=""/);
});

import { MadeWithYorgute } from "../dist/index.js";

test("selo: link pro repo, abre em nova aba, texto do idioma", () => {
  const out = html(h(MadeWithYorgute));
  assert.match(out, /href="https:\/\/github.com\/Y-org-ute\/Yorgute-Design-System"/);
  assert.match(out, /target="_blank"/);
  assert.match(out, /Feito com <strong class="yds-made-with__name">Yorgute DS<\/strong>/);
  const en = html(h(YdsProvider, { locale: "en" }, h(MadeWithYorgute, { variant: "filled" })));
  assert.match(en, /yds-made-with--filled/);
  assert.match(en, /Made with/);
});
