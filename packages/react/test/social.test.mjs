import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  ReactionBar, UserIdentity, Notebook, RelativeTime, LiveIndicator, Marquee, Feed, FeedItem, Composer, SocialText,
  InlineEdit, ImageCropper, ColorPicker, Masonry, contrastRatio, fixContrast, YdsProvider, Avatar,
} from "../dist/index.js";

const html = (el) => renderToStaticMarkup(el);

test("ReactionBar: coração antes do balão, aria-pressed, números compactos e texto pro leitor", () => {
  const out = html(h(ReactionBar, { likes: 1200, replies: 3, liked: true }));
  assert.ok(out.indexOf("Curtir") < out.indexOf("Responder"));
  assert.match(out, /aria-pressed="true"/);
  assert.match(out, /1,2\s+mil/);
  assert.match(out, /Curtir, 1200 curtidas/);
  const ro = html(h(ReactionBar, { likes: 1, replies: 1, readOnly: true }));
  assert.doesNotMatch(ro, /<button/);
  assert.match(ro, /1 curtida/);
});

test("UserIdentity: nome só se for diferente do @, link no bloco", () => {
  const both = html(h(UserIdentity, { handle: "ana", name: "Ana Souza", href: "/@ana", meta: "há 2 h" }));
  assert.match(both, /<a href="\/@ana" class="yds-identity yds-identity--md yds-identity--link">/);
  assert.match(both, /Ana Souza<\/span>/);
  assert.match(both, /@ana<\/span>/);
  const same = html(h(UserIdentity, { handle: "ana", name: "Ana" }));
  assert.equal((same.match(/@ana/g) || []).length, 1);
  assert.doesNotMatch(same, /yds-identity__handle/);
});

test("Notebook: lista de verdade, título com nível, foto com alt", () => {
  const out = html(h(Notebook, { title: "Sobre a Ana", items: [{ id: "a", label: "Mora em BH" }, { id: "b", label: "Surf", highlight: true }], photo: { src: "/a.jpg", alt: "Ana na praia" } }));
  assert.match(out, /<h2 class="yds-notebook__title">Sobre a Ana<\/h2>/);
  assert.equal((out.match(/<li /g) || []).length, 2);
  assert.match(out, /alt="Ana na praia"/);
});

test("RelativeTime: <time> com ISO, texto relativo no idioma e data fixa depois de 7 dias", () => {
  const now = new Date("2026-11-30T12:00:00Z");
  const out = html(h(RelativeTime, { date: "2026-11-30T10:00:00Z", now }));
  assert.match(out, /dateTime="2026-11-30T10:00:00.000Z"/i);
  assert.match(out, /há 2 h/);
  assert.match(html(h(RelativeTime, { date: "2026-11-30T11:59:50Z", now })), /agora/);
  assert.match(html(h(YdsProvider, { locale: "en" }, h(RelativeTime, { date: "2026-11-29T12:00:00Z", now }))), /yesterday/);
  assert.match(html(h(RelativeTime, { date: "2026-11-01T12:00:00Z", now })), /1 de nov/);
});

test("LiveIndicator: nome do status sempre presente, forma no ponto", () => {
  assert.match(html(h(LiveIndicator, { status: "live" })), /Ao vivo/);
  assert.match(html(h(LiveIndicator, { status: "away", label: false })), /yds-visually-hidden">Ausente/);
  assert.match(html(h(LiveIndicator, { status: "online" }, h(Avatar, { name: "Ana" }))), /yds-live-anchor/);
});

test("Marquee: botão de pausar e texto lido uma vez", () => {
  const out = html(h(Marquee, { label: "Avisos" }, "Encontro sábado na praça"));
  assert.match(out, /aria-label="Pausar"/);
  assert.match(out, /aria-pressed="false"/);
  assert.equal((out.match(/aria-hidden="true">Encontro/g) || []).length, 1);
});

test("Feed: role feed, posições, carregar mais e fim", () => {
  const out = html(h(Feed, { label: "Recados", hasMore: true }, h(FeedItem, { index: 1 }, "a"), h(FeedItem, { index: 2 }, "b")));
  assert.match(out, /role="feed"/);
  assert.match(out, /aria-posinset="2" aria-setsize="-1"/);
  assert.match(out, /Carregar mais/);
  const end = html(h(Feed, { label: "Recados" }, h(FeedItem, { index: 1 }, "a")));
  assert.match(end, /aria-setsize="1"/);
  assert.match(end, /Você viu tudo por aqui/);
});

test("Composer: combobox com lista de sugestões e contador", () => {
  const out = html(h(Composer, { label: "Escrever recado", labelHidden: true, maxLength: 280, onSubmit: () => {}, mentions: [{ handle: "ana" }] }));
  assert.match(out, /role="combobox"/);
  assert.match(out, /role="listbox"[^>]*aria-label="Sugestões"/);
  assert.match(out, /Faltam 280 caracteres/);
  assert.match(out, />Enviar</);
});

test("SocialText: @menção, #hashtag e link viram links, sem HTML injetado", () => {
  const out = html(h(SocialText, { text: "Oi @ana, bora? #surf <b>x</b> https://yorgute.com/espacos", mentionHref: (u) => `/@${u}`, hashtagHref: (t) => `/tag/${t}` }));
  assert.match(out, /<a class="yds-social__mention" href="\/@ana">@ana<\/a>/);
  assert.match(out, /<a class="yds-social__hashtag" href="\/tag\/surf">#surf<\/a>/);
  assert.match(out, /href="https:\/\/yorgute.com\/espacos"[^>]*>yorgute.com\/espacos<\/a>/);
  assert.match(out, /&lt;b&gt;x&lt;\/b&gt;/);
  assert.doesNotMatch(html(h(SocialText, { text: "email@ana.com" })), /yds-social__mention/);
});

test("InlineEdit: botão de editar com o nome do campo", () => {
  const out = html(h(InlineEdit, { value: "Surf BH", label: "Nome do espaço", onSave: () => {} }));
  assert.match(out, /aria-label="Editar: Nome do espaço"/);
  assert.match(out, /Surf BH/);
});

test("ImageCropper: área focável com instrução e zoom", () => {
  const out = html(h(ImageCropper, { src: "/a.jpg", alt: "Sua foto" }));
  assert.match(out, /tabindex="0"[^>]*role="group"|role="group"[^>]*tabindex="0"/i);
  assert.match(out, /Sua foto. Arraste a imagem/);
  assert.match(out, /Zoom/);
});

test("ColorPicker e contraste: avisa, e o ajuste mínimo passa", () => {
  const fail = html(h(ColorPicker, { label: "Cor do espaço", defaultValue: "#dbc1f6", contrastWith: "#ffffff" }));
  assert.match(fail, /precisa de 4,5:1/);
  assert.match(fail, /Ajustar pro mínimo/);
  assert.match(html(h(ColorPicker, { label: "Cor", defaultValue: "#4a3290", contrastWith: "#ffffff" })), /passa/);
  assert.equal(Math.round(contrastRatio("#000000", "#ffffff")), 21);
  const fixed = fixContrast("#dbc1f6", "#ffffff", 4.5);
  assert.ok(contrastRatio(fixed, "#ffffff") >= 4.5);
  assert.ok(contrastRatio(fixContrast("#4a2d7a", "#1a1726", 3), "#1a1726") >= 3);
});

test("Masonry: lista na ordem do HTML", () => {
  const out = html(h(Masonry, { label: "Fotos" }, h("img", { alt: "1" }), h("img", { alt: "2" })));
  assert.match(out, /^<ul aria-label="Fotos" class="yds-masonry"/);
  assert.ok(out.indexOf('alt="1"') < out.indexOf('alt="2"'));
});
