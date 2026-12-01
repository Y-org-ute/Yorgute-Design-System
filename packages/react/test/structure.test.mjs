import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  AppShell, Footer, Header, SplitLayout, Table, List, ListItem, Heading, Prose, Icon, Cover,
  OTPInput, FileUpload, DatePicker, Combobox, SegmentedControl, ScrollArea, NavList, BottomNav, ErrorSummary,
  Field, YdsProvider,
} from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("AppShell: link de pular pro conteúdo aponta pro main com id", () => {
  const out = html(h(AppShell, { header: h(Header, { logo: "Yorgute" }), nav: "nav", aside: "lado" }, "miolo"));
  assert.match(out, /<a href="#conteudo" class="yds-skip-link">Pular pro conteúdo<\/a>/);
  assert.match(out, /<main[^>]*id="conteudo"[^>]*tabindex="-1"|<main[^>]*tabindex="-1"[^>]*id="conteudo"/);
  assert.match(out, /<header/);
  assert.match(out, /<aside/);
});

test("AppShell: footer fica fora do grid, depois do miolo", () => {
  const out = html(h(AppShell, { footer: h(Footer, { brand: "Yorgute DS" }) }, "miolo"));
  assert.match(out, /<\/div><footer class="yds-footer"/, "o footer vem depois do corpo (grid), não dentro do main");
  assert.doesNotMatch(out, /<main[^>]*>[^]*<footer[^]*<\/main>/);
});

test("SplitLayout: largura da lateral vira variável", () => {
  const out = html(h(SplitLayout, { aside: "lado", asideWidth: 360 }, "miolo"));
  assert.match(out, /--yds-split-aside:360px/);
});

test("Table: caption obrigatório, região rolável com nome", () => {
  const out = html(h(Table, { caption: "Membros" }, h("thead", null, h("tr", null, h("th", { scope: "col" }, "Nome"))), h("tbody", null, h("tr", null, h("td", null, "Ana")))));
  assert.match(out, /<caption class="yds-table__caption">Membros<\/caption>/);
  assert.match(out, /role="region"[^>]*aria-label="Membros"|aria-label="Membros"[^>]*role="region"/);
  const hidden = html(h(Table, { caption: "X", captionHidden: true }, h("tbody")));
  assert.match(hidden, /<caption class="yds-visually-hidden">/);
});

test("List: linha vira link ou botão, com leading e trailing", () => {
  const out = html(h(List, null, h(ListItem, { title: "Ana", description: "@ana", href: "/ana", trailing: "x" }), h(ListItem, { title: "Bia", onClick: () => {} })));
  assert.match(out, /<ul class="yds-list yds-list--divided">/);
  assert.match(out, /<a class="yds-list__row yds-list__row--action" href="\/ana">/);
  assert.match(out, /<button type="button" class="yds-list__row yds-list__row--action">/);
});

test("Heading: nível e tamanho separados", () => {
  assert.match(html(h(Heading, { level: 2, size: "display" }, "Oi")), /<h2 class="yds-heading yds-heading--display">Oi<\/h2>/);
  assert.match(html(h(Heading, { level: 3 }, "Oi")), /<h3 class="yds-heading yds-heading--md">/);
});

test("Prose e Icon: decorativo some, com label vira img", () => {
  assert.match(html(h(Prose, null, h("p", null, "texto"))), /<div class="yds-prose"><p>texto<\/p><\/div>/);
  assert.match(html(h(Icon, null, h("svg"))), /aria-hidden="true"/);
  const named = html(h(Icon, { label: "Verificado" }, h("svg")));
  assert.match(named, /role="img"/);
  assert.match(named, /aria-label="Verificado"/);
});

test("Cover: imagem nítida com alt, desfocada escondida, título h1", () => {
  const out = html(h(Cover, { src: "/c.jpg", alt: "Praia", title: "Surf BH" }));
  assert.match(out, /class="yds-cover__blur"[^>]*alt=""[^>]*aria-hidden="true"|alt=""[^>]*aria-hidden="true"[^>]*class="yds-cover__blur"|class="yds-cover__blur" src="\/c.jpg" alt="" aria-hidden="true"/);
  assert.match(out, /alt="Praia"/);
  assert.match(out, /<h1 class="yds-cover__title">Surf BH<\/h1>/);
  assert.match(html(h(Cover, { title: "Sem capa" })), /yds-cover--empty/);
});

test("OTPInput: 6 casas, a primeira usa o rótulo do Field e as outras se anunciam", () => {
  const out = html(h(Field, { label: "Código", id: "otp" }, h(OTPInput)));
  assert.equal((out.match(/class="yds-otp__slot"/g) || []).length, 6);
  assert.match(out, /id="otp"/);
  assert.match(out, /aria-label="Caractere 2 de 6"/);
  assert.match(out, /autocomplete="one-time-code"/i);
});

test("FileUpload: input nativo dentro do rótulo, ligado ao Field", () => {
  const out = html(h(Field, { label: "Foto", id: "foto", description: "JPG" }, h(FileUpload, { accept: "image/*" })));
  assert.match(out, /<input[^>]*id="foto"[^>]*type="file"|<input[^>]*type="file"[^>]*id="foto"/);
  assert.match(out, /aria-describedby="foto-desc"/);
  assert.match(out, /Escolher arquivo/);
});

test("DatePicker: input nativo de data e um ícone só, que abre o seletor", () => {
  const out = html(h(DatePicker, { min: "2026-01-01" }));
  assert.match(out, /type="date"/);
  assert.match(out, /min="2026-01-01"/);
  assert.match(out, /<button type="button" class="yds-control__icon yds-date__trigger" tabindex="-1" aria-label="Abrir o seletor"/);
  assert.match(html(h(DatePicker, { kind: "time" })), /type="time"/);
});

test("Combobox: input com role combobox ligado ao Field e botão de abrir", () => {
  const out = html(h(Field, { label: "Cidade", id: "cidade" }, h(Combobox, { options: [{ value: "bh", label: "Belo Horizonte" }] })));
  assert.match(out, /role="combobox"/);
  assert.match(out, /id="cidade"/);
  assert.match(out, /aria-label="Abrir lista"/);
});

test("SegmentedControl: fieldset com legend e radios nativos", () => {
  const out = html(h(SegmentedControl, { label: "Ver como", options: [{ value: "lista", label: "Lista" }, { value: "grade", label: "Grade" }], defaultValue: "grade" }));
  assert.match(out, /<fieldset/);
  assert.match(out, /<legend class="yds-visually-hidden">Ver como<\/legend>/);
  assert.equal((out.match(/type="radio"/g) || []).length, 2);
  assert.match(out, /value="grade" checked=""|checked=""[^>]*value="grade"/);
});

test("ScrollArea: altura máxima vira variável", () => {
  const out = html(h(ScrollArea, { maxHeight: 200, label: "Membros" }, "conteúdo"));
  assert.match(out, /--yds-scroll-max:200px/);
  assert.match(out, /aria-label="Membros"/);
});

test("NavList e BottomNav: nav com nome e página atual marcada", () => {
  const items = [{ href: "/", label: "Início", icon: h("svg"), current: true }, { href: "/recados", label: "Recados", icon: h("svg"), badge: 3 }];
  const side = html(h(NavList, { items }));
  assert.match(side, /<nav aria-label="Navegação"/);
  assert.match(side, /href="\/"[^>]*aria-current="page"|aria-current="page"[^>]*href="\/"/);
  const bottom = html(h(BottomNav, { items }));
  assert.match(bottom, /yds-bottomnav__badge">3</);
  assert.match(bottom, /\(3\)/);
  const custom = html(h(NavList, { items, renderLink: (p) => h("span", { "data-link": p.href }, p.children) }));
  assert.match(custom, /data-link="\/recados"/);
});

test("ErrorSummary: alerta com links pros campos, some sem erros", () => {
  const out = html(h(ErrorSummary, { errors: [{ fieldId: "email", message: "Falta o email" }] }));
  assert.match(out, /role="alert"/);
  assert.match(out, /href="#email"/);
  assert.match(out, /Tem coisa pra arrumar/);
  assert.equal(html(h(ErrorSummary, { errors: [] })), "");
});

test("Lote 4 em inglês e espanhol", () => {
  const en = html(h(YdsProvider, { locale: "en" }, h(AppShell, null, "x"), h(OTPInput, { length: 4 })));
  assert.match(en, /Skip to content/);
  assert.match(en, /Character 2 of 4/);
  const es = html(h(YdsProvider, { locale: "es" }, h(FileUpload)));
  assert.doesNotMatch(es, /Escolher arquivo/);
});
