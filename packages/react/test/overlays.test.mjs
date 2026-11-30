import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Tabs, TabList, Tab, TabPanel, Accordion, AccordionItem, Tooltip, Popover, Menu, MenuItem, Drawer, Breadcrumbs, Pagination, paginationRange, Button, AvatarGroup } from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("Tabs: tablist, aba ativa com aria-selected, painel ligado", () => {
  const out = html(h(Tabs, { defaultValue: "posts" }, h(TabList, { "aria-label": "Perfil" }, h(Tab, { value: "posts" }, "Posts"), h(Tab, { value: "fotos" }, "Fotos")), h(TabPanel, { value: "posts" }, "Lista de posts")));
  assert.match(out, /role="tablist"/);
  assert.match(out, /role="tab"[^>]*aria-selected="true"[^>]*>Posts|aria-selected="true"[^>]*role="tab"[^>]*>Posts/);
  assert.match(out, /role="tabpanel"/);
});

test("Accordion: título num h3 com botão aria-expanded", () => {
  const out = html(h(Accordion, null, h(AccordionItem, { title: "Como criar um espaço?" }, "Toque em Criar.")));
  assert.match(out, /<h3[^>]*class="yds-accordion__header"/);
  assert.match(out, /aria-expanded="false"/);
  const out2 = html(h(Accordion, null, h(AccordionItem, { title: "X", headingLevel: 2 }, "y")));
  assert.match(out2, /<h2/);
});

test("Tooltip, Popover, Menu e Drawer: fechados renderizam só o gatilho, com aria certa", () => {
  const tip = html(h(Tooltip, { content: "Editar espaço" }, h(Button, { "aria-label": "Editar" })));
  assert.match(tip, /aria-label="Editar"/);
  assert.doesNotMatch(tip, /Editar espaço/);
  const pop = html(h(Popover, { trigger: h(Button, null, "Quem curtiu"), title: "Pessoas" }, "lista"));
  assert.match(pop, /aria-expanded="false"/);
  const menu = html(h(Menu, { trigger: h(Button, null, "Opções") }, h(MenuItem, null, "Editar")));
  assert.match(menu, /aria-haspopup="menu"/);
  const drawer = html(h(Drawer, { trigger: h(Button, null, "Filtros"), title: "Filtros" }, "conteúdo"));
  assert.match(drawer, />Filtros</);
});

test("Breadcrumbs: nav com rótulo, último é a página atual sem link", () => {
  const out = html(h(Breadcrumbs, { items: [{ label: "Espaços", href: "/espacos" }, { label: "Música", href: "/categorias/musica" }, { label: "Clube do Vinil" }] }));
  assert.match(out, /<nav aria-label="Você está aqui"/);
  assert.match(out, /<a class="yds-breadcrumbs__link" href="\/espacos">Espaços<\/a>/);
  assert.match(out, /aria-current="page">Clube do Vinil</);
});

test("Pagination: faixa com reticências, atual com aria-current, links com getHref", () => {
  assert.deepEqual(paginationRange(5, 20), [1, "…", 4, 5, 6, "…", 20]);
  assert.deepEqual(paginationRange(1, 4), [1, 2, 3, 4]);
  assert.deepEqual(paginationRange(3, 20), [1, 2, 3, 4, "…", 20]);
  const out = html(h(Pagination, { page: 5, total: 20, getHref: (p) => `?p=${p}` }));
  assert.match(out, /<nav aria-label="Paginação"/);
  assert.match(out, /href="\?p=5" aria-label="Página 5" aria-current="page"/);
  assert.equal(html(h(Pagination, { page: 1, total: 1 })), "");
});

test("AvatarGroup expandable vira botão que abre a lista", () => {
  const out = html(h(AvatarGroup, { people: [{ name: "Ana" }, { name: "Bia" }], expandable: true }));
  assert.match(out, /<button type="button" class="yds-avatar-group__faces yds-avatar-group__button" aria-label="Ana, Bia"/);
  assert.match(out, /aria-expanded="false"/);
});
