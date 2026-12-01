import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Kbd, ButtonGroup, ToggleGroup, Toggle, PasswordInput, NumberInput, CharacterCount, DateInput, Slider,
  Rating, Stepper, Carousel, Footer, HoverCard, ContextMenu, CommandPalette, MenuItem, Button, Field, YdsProvider,
} from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("Kbd: tecla única e atalho com várias teclas", () => {
  assert.equal(html(h(Kbd, null, "Esc")), '<kbd class="yds-kbd">Esc</kbd>');
  const combo = html(h(Kbd, { keys: ["⌘", "K"] }));
  assert.equal((combo.match(/<kbd class="yds-kbd">/g) || []).length, 2);
  assert.match(combo, /aria-hidden="true">\+</);
});

test("ButtonGroup: role group com nome", () => {
  const out = html(h(ButtonGroup, { label: "Ações do post", variant: "attached" }, h(Button, null, "A"), h(Button, null, "B")));
  assert.match(out, /role="group"/);
  assert.match(out, /aria-label="Ações do post"/);
  assert.match(out, /yds-button-group--attached/);
});

test("ToggleGroup e Toggle: aria-pressed e nome do grupo", () => {
  const out = html(h(ToggleGroup, { "aria-label": "Formatação", multiple: true, defaultValue: ["b"] }, h(Toggle, { value: "b", "aria-label": "Negrito" }), h(Toggle, { value: "i", "aria-label": "Itálico" })));
  assert.match(out, /aria-label="Formatação"/);
  assert.match(out, /aria-pressed="true"[^>]*aria-label="Negrito"|aria-label="Negrito"[^>]*aria-pressed="true"/);
  assert.match(out, /aria-pressed="false"/);
});

test("PasswordInput: type password, botão de mostrar acessível, autocomplete", () => {
  const out = html(h(Field, { label: "Senha" }, h(PasswordInput)));
  assert.match(out, /type="password"/);
  assert.match(out, /autoComplete="current-password"/i);
  assert.match(out, /<button type="button" class="yds-password__toggle" aria-pressed="false" aria-label="Mostrar senha">/);
  assert.doesNotMatch(out, /aria-hidden="true"><button/);
  assert.match(html(h(PasswordInput, { autoComplete: "new-password", "aria-label": "Nova senha" })), /new-password/);
});

test("NumberInput: botões traduzidos e ligado ao Field", () => {
  const out = html(h(Field, { label: "Vagas", id: "vagas" }, h(NumberInput, { defaultValue: 3, min: 0 })));
  assert.match(out, /aria-label="Diminuir"/);
  assert.match(out, /aria-label="Aumentar"/);
  assert.match(out, /id="vagas"/);
});

test("CharacterCount: falta, sobra e plural", () => {
  assert.match(html(h(CharacterCount, { value: "oi", max: 10 })), /Faltam 8 caracteres/);
  assert.match(html(h(CharacterCount, { value: "123456789", max: 10 })), /Falta 1 caractere/);
  const over = html(h(CharacterCount, { value: "abcdef", max: 4 }));
  assert.match(over, /2 caracteres a mais/);
  assert.match(over, /yds-count--over/);
  assert.match(over, /aria-live="polite"/);
});

test("DateInput: 3 campos com rótulo, ordem do idioma e valor ISO", () => {
  const out = html(h(DateInput, { legend: "Data de nascimento", defaultValue: "2000-05-31", name: "nasc", autoComplete: "bday" }));
  assert.match(out, /<legend[^>]*>Data de nascimento<\/legend>/);
  assert.match(out, /<label class="yds-date-input__label" for="nasc-dia">Dia<\/label>/);
  assert.match(out, /value="31"/);
  assert.match(out, /value="5"/);
  assert.match(out, /value="2000"/);
  assert.match(out, /autoComplete="bday-day"/i);
  assert.ok(out.indexOf("nasc-dia") < out.indexOf("nasc-mes"));
  const en = html(h(YdsProvider, { locale: "en" }, h(DateInput, { legend: "Birthday", name: "b" })));
  assert.ok(en.indexOf("b-mes") < en.indexOf("b-dia"));
});

test("Slider: role slider, uma ou duas alças", () => {
  const one = html(h(Slider, { label: "Raio", defaultValue: 10, max: 50 }));
  assert.match(one, /type="range"/);
  assert.match(one, /Raio/);
  const two = html(h(Slider, { label: "Preço", defaultValue: [10, 40], thumbLabels: ["Mínimo", "Máximo"] }));
  assert.equal((two.match(/type="range"/g) || []).length, 2);
});

test("Rating: só leitura vira imagem com texto; pra avaliar vira radios", () => {
  const ro = html(h(Rating, { value: 4.5, readOnly: true }));
  assert.match(ro, /role="img"/);
  assert.match(ro, /aria-label="4,5 de 5 estrelas"/);
  const input = html(h(Rating, { label: "Como foi?", defaultValue: 3 }));
  assert.equal((input.match(/type="radio"/g) || []).length, 5);
  assert.match(input, /3 estrelas/);
  assert.match(input, /checked="" value="3"/);
});

test("Stepper: lista ordenada, passo atual com aria-current", () => {
  const out = html(h(Stepper, { steps: [{ label: "Conta" }, { label: "Perfil" }, { label: "Pronto" }], current: 1, label: "Cadastro" }));
  assert.match(out, /^<ol aria-label="Cadastro"/);
  assert.match(out, /aria-current="step"/);
  assert.match(out, /Passo 1 de 3: <\/span>Conta<span class="yds-visually-hidden"> \(concluído\)/);
  assert.match(out, /\(atual\)/);
});

test("Carousel: região com roledescription e slides numerados", () => {
  const out = html(h(Carousel, { label: "Fotos" }, h("img", { alt: "a" }), h("img", { alt: "b" }), h("img", { alt: "c" })));
  assert.doesNotMatch(out, /<ul/);
  assert.match(out, /aria-roledescription="Carrossel"/);
  assert.match(out, /aria-label="2 de 3"/);
  assert.match(out, /aria-label="Anterior"[^>]*disabled=""/);
});

test("Footer: footer com navegações nomeadas e selo opcional", () => {
  const out = html(h(Footer, { brand: "Yorgute", columns: [{ title: "Produto", links: [{ label: "Novidades", href: "/novidades" }] }], bottom: "© 2026", madeWith: true }));
  assert.match(out, /^<footer class="yds-footer">/);
  assert.match(out, /<nav class="yds-footer__column" aria-labelledby="[^"]+">/);
  assert.match(out, /href="\/novidades"/);
  assert.match(out, /yds-made-with/);
});

test("HoverCard e ContextMenu: fechados mostram só o gatilho", () => {
  const hc = html(h(HoverCard, { trigger: h("a", { href: "/@ana" }, "@ana") }, "Mini perfil"));
  assert.match(hc, /href="\/@ana"/);
  assert.doesNotMatch(hc, /Mini perfil/);
  const cm = html(h(ContextMenu, { menu: h(MenuItem, null, "Copiar link") }, h("p", null, "post")));
  assert.match(cm, /yds-context-area/);
  assert.doesNotMatch(cm, /Copiar link/);
});

test("CommandPalette fechada não renderiza nada", () => {
  assert.equal(html(h(CommandPalette, { commands: [{ id: "a", label: "Ajustes" }] })), "");
});
