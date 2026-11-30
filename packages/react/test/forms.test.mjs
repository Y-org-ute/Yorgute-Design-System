import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Field, TextInput, Textarea, Select, Checkbox, RadioGroup, Radio, Switch, Link, YdsProvider } from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);
const idOf = (out, attr) => out.match(new RegExp(`${attr}="([^"]+)"`))?.[1];

test("Field liga rótulo, campo, ajuda e erro sozinho", () => {
  const out = html(h(Field, { label: "E-mail", description: "Só pra login.", error: "E-mail inválido", required: true }, h(TextInput, { type: "email" })));
  const labelFor = idOf(out, "for");
  assert.match(out, new RegExp(`<input[^>]*id="${labelFor}"`));
  assert.match(out, /aria-describedby="[^"]*-desc [^"]*-msg"/);
  assert.match(out, /aria-invalid="true"/);
  assert.match(out, / required=""/);
  assert.match(out, /role="alert">E-mail inválido</);
  assert.match(out, /\(obrigatório\)/);
  assert.match(out, /yds-control--invalid/);
});

test("TextInput: sem texto não mostra a borracha; com texto mostra, com rótulo do idioma", () => {
  assert.doesNotMatch(html(h(TextInput, { "aria-label": "Busca" })), /yds-control__clear/);
  const out = html(h(TextInput, { "aria-label": "Busca", defaultValue: "orkut" }));
  assert.match(out, /<button type="button" class="yds-control__clear" aria-label="Limpar">/);
  const en = html(h(YdsProvider, { locale: "en" }, h(TextInput, { "aria-label": "Search", defaultValue: "x" })));
  assert.match(en, /aria-label="Clear"/);
});

test("TextInput desabilitado pelo Field não mostra borracha", () => {
  const out = html(h(Field, { label: "Nome", disabled: true }, h(TextInput, { defaultValue: "Ana" })));
  assert.match(out, / disabled=""/);
  assert.doesNotMatch(out, /yds-control__clear/);
});

test("Textarea conta caracteres e liga o contador ao campo", () => {
  const out = html(h(Field, { label: "Recado" }, h(Textarea, { maxLength: 280, defaultValue: "oi" })));
  assert.match(out, />2\/280</);
  assert.match(out, /2 de 280 caracteres/);
  const countId = out.match(/<span id="([^"]+)" class="yds-control__count/)[1];
  assert.match(out, new RegExp(`aria-describedby="[^"]*${countId}`));
});

test("Select nativo com placeholder e opções", () => {
  const out = html(h(Field, { label: "Categoria" }, h(Select, { placeholder: "Escolha", options: [{ value: "musica", label: "Música" }, { value: "jogos", label: "Jogos" }] })));
  assert.match(out, /<select[^>]*id="[^"]+"/);
  assert.match(out, /<option value="" disabled="" selected="">Escolha<\/option>/);
  assert.match(out, /<option value="musica">Música<\/option>/);
});

test("Checkbox: input nativo, descrição ligada, indeterminado anuncia mixed", () => {
  const out = html(h(Checkbox, { description: "Pode mudar depois.", indeterminate: true }, "Receber novidades"));
  assert.match(out, /type="checkbox"/);
  assert.match(out, /aria-checked="mixed"/);
  assert.match(out, /aria-describedby="[^"]+"/);
  assert.match(out, />Receber novidades</);
});

test("RadioGroup: fieldset + legend, mesmo name, valor marcado", () => {
  const out = html(h(RadioGroup, { label: "Quem vê", defaultValue: "amizades" }, h(Radio, { value: "todos" }, "Todo mundo"), h(Radio, { value: "amizades" }, "Só amizades")));
  assert.match(out, /^<fieldset/);
  assert.match(out, /<legend class="yds-field__label">Quem vê<\/legend>/);
  const names = [...out.matchAll(/name="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(names).size, 1);
  const inputs = [...out.matchAll(/<input[^>]*>/g)].map((m) => m[0]);
  assert.ok(inputs.find((i) => i.includes('value="amizades"')).includes('checked=""'));
  assert.ok(!inputs.find((i) => i.includes('value="todos"')).includes('checked=""'));
});

test("Switch é checkbox com role=switch", () => {
  const out = html(h(Switch, { defaultChecked: true }, "Notificações"));
  assert.match(out, /type="checkbox" role="switch"/);
  assert.match(out, /checked=""/);
});

test("Link externo: nova aba, rel seguro, aviso pro leitor de tela", () => {
  const out = html(h(Link, { href: "https://yorgute.com", external: true }, "Yorgute"));
  assert.match(out, /target="_blank"/);
  assert.match(out, /rel="noopener noreferrer"/);
  assert.match(out, /\(abre em outra aba\)/);
});
