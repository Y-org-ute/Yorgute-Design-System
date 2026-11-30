import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Alert, Banner, ToastProvider, Tag, Chip, Avatar, AvatarGroup, Skeleton, EmptyState, StatusLabel, Image, Truncate, initials, avatarColorIndex, YdsProvider } from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("Alert: erro é anunciado na hora (role=alert); o resto é status", () => {
  assert.match(html(h(Alert, { status: "danger", title: "Não deu pra salvar" })), /^<div role="alert"/);
  assert.match(html(h(Alert, { status: "success" }, "Salvo")), /^<div role="status"/);
});

test("Alert com onDismiss tem X com rótulo do idioma", () => {
  assert.match(html(h(Alert, { onDismiss: () => {} }, "Oi")), /aria-label="Fechar"/);
  assert.match(html(h(YdsProvider, { locale: "es" }, h(Alert, { onDismiss: () => {} }, "Hola"))), /aria-label="Cerrar"/);
});

test("Banner: título em h2, mídia decorativa", () => {
  const out = html(h(Banner, { title: "Dando uma olhadinha?", media: h("svg") }, "Crie sua conta."));
  assert.match(out, /<h2 class="yds-banner__title">Dando uma olhadinha\?<\/h2>/);
  assert.match(out, /class="yds-banner__media" aria-hidden="true"/);
});

test("ToastProvider renderiza sem quebrar no servidor", () => {
  assert.doesNotThrow(() => html(h(ToastProvider, null, h("main", null, "app"))));
});

test("Tag: estática, formas incluindo a bandeirola", () => {
  const out = html(h(Tag, { tone: "accent", shape: "flag" }, "Música"));
  assert.match(out, /^<span class="yds-tag yds-tag--accent yds-tag--flag">/);
  assert.doesNotMatch(out, /<button/);
});

test("Chip: aria-pressed; com remover vira dois botões, X com rótulo", () => {
  assert.match(html(h(Chip, { selected: true }, "Música")), /aria-pressed="true"/);
  const out = html(h(Chip, { onRemove: () => {} }, "Jogos"));
  assert.equal((out.match(/<button/g) || []).length, 2);
  assert.match(out, /aria-label="Remover Jogos"/);
});

test("Avatar: sem foto mostra iniciais com cor fixa pelo nome; tem nome pro leitor", () => {
  const out = html(h(Avatar, { name: "Natasha Kaweski" }));
  assert.match(out, /role="img" aria-label="Natasha Kaweski"/);
  assert.match(out, />NK</);
  assert.match(out, new RegExp(`yds-avatar--c${avatarColorIndex("Natasha Kaweski")}`));
  assert.equal(avatarColorIndex("Ana"), avatarColorIndex("Ana"));
  assert.equal(initials("@clubedovinil"), "C");
  assert.equal(initials("ana maria souza"), "AS");
});

test("Avatar decorativo some pro leitor de tela; com foto usa <img alt=''>", () => {
  const out = html(h(Avatar, { name: "Ana", src: "/ana.jpg", decorative: true }));
  assert.match(out, /aria-hidden="true"/);
  assert.match(out, /<img class="yds-avatar__img" src="\/ana.jpg" alt=""/);
});

test("AvatarGroup: +N e um nome só pro leitor de tela", () => {
  const people = ["Ana", "Bia", "Caio", "Duda", "Edu"].map((name) => ({ name }));
  const out = html(h(AvatarGroup, { people, max: 3, label: "curtiram" }));
  assert.match(out, />\+2</);
  assert.match(out, /aria-label="Ana, Bia, Caio, e mais 2 pessoas"/);
});

test("Skeleton: escondido do leitor de tela; várias linhas", () => {
  const out = html(h(Skeleton, { lines: 3 }));
  assert.match(out, /aria-hidden="true"/);
  assert.equal((out.match(/yds-skeleton--text/g) || []).length, 3);
  assert.match(out, /yds-skeleton--last/);
});

test("EmptyState e StatusLabel", () => {
  assert.match(html(h(EmptyState, { title: "Comece seu primeiro espaço", actions: h("button", null, "Criar") })), /yds-empty__actions/);
  assert.match(html(h(StatusLabel, { status: "success", dot: true }, "Online")), /yds-status__dot/);
});

test("Image: alt obrigatório, lazy por padrão, sem caixa fixa", () => {
  const out = html(h(Image, { src: "/capa.jpg", alt: "Capa do espaço", width: 1200, height: 630 }));
  assert.match(out, /alt="Capa do espaço"/);
  assert.match(out, /loading="lazy"/);
  assert.match(out, /width="1200" height="630"/);
});

test("Truncate: no servidor não mostra o botão (só aparece se cortar de verdade)", () => {
  const out = html(h(Truncate, { lines: 2 }, "Texto"));
  assert.match(out, /--yds-truncate-lines:2/);
  assert.doesNotMatch(out, /yds-truncate__toggle/);
});
