// Gera os tokens do Yorgute DS a partir dos arquivos DTCG (2025.10).
// Entrada: packages/tokens/src/base.tokens.json + sotaques/*.tokens.json
// Saída:   packages/tokens/dist/tokens.css, tokens.json e contraste.md
// Sem dependências: roda com `node packages/tokens/scripts/build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, "..");
const root = join(pkg, "..", "..");
const DEFAULT = "limpo"; // sotaque aplicado quando nenhum data-sotaque é informado
const PREFIX = "yds";

const read = (f) => JSON.parse(readFileSync(f, "utf8"));

// Percorre a árvore DTCG e devolve [{ path, type, value }]
function flatten(node, path = [], inherited) {
  const out = [];
  const type = node.$type ?? inherited;
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith("$")) continue;
    if (v && typeof v === "object" && "$value" in v) out.push({ path: [...path, k], type: v.$type ?? type, value: v.$value });
    else if (v && typeof v === "object") out.push(...flatten(v, [...path, k], type));
  }
  return out;
}

const hex2 = (n) => Math.round(n * 255).toString(16).padStart(2, "0");
function css(t) {
  const v = t.value;
  switch (t.type) {
    case "color": return v.alpha !== undefined && v.alpha < 1 ? v.hex + hex2(v.alpha) : v.hex;
    case "dimension": case "duration": return `${v.value}${v.unit}`;
    case "shadow": {
      const c = v.color;
      const color = `rgb(${c.components.map((x) => Math.round(x * 255)).join(" ")} / ${c.alpha ?? 1})`;
      const d = (x) => `${x.value}${x.unit}`;
      return `${d(v.offsetX)} ${d(v.offsetY)} ${d(v.blur)} ${d(v.spread)} ${color}`;
    }
    case "fontFamily": return (Array.isArray(v) ? v : [v]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(", ");
    default: return String(v);
  }
}
const varName = (path) => `--${PREFIX}-${path.join("-")}`;

// Contraste WCAG 2.x
const lum = ([r, g, b]) => [r, g, b].map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
// Pares que existem de verdade na tela (mapeados nos componentes). `mix(a, %, b)` imita o color-mix do CSS.
// Texto precisa de 4,5:1 (WCAG 1.4.3). Elemento gráfico e borda de controle, 3:1 (WCAG 1.4.11).
const mix = (a, pct, b) => ({ mix: [a, pct, b] });
const TEXT_PAIRS = [
  ["texto principal / superfície", "color.text.primary", "color.bg.surface"],
  ["texto principal / fundo", "color.text.primary", "color.bg.base"],
  ["texto principal / hover", "color.text.primary", "color.bg.hover"],
  ["texto secundário / superfície", "color.text.secondary", "color.bg.surface"],
  ["texto secundário / fundo", "color.text.secondary", "color.bg.base"],
  ["texto secundário / hover", "color.text.secondary", "color.bg.hover"],
  ["texto / destaque suave (principal)", "color.text.primary", "color.primary.soft"],
  ["texto / destaque suave (amarelinho)", "color.text.primary", "color.accent.soft"],
  ["botão principal", "color.primary.on", "color.primary.default"],
  ["botão principal no hover", "color.primary.on", "color.primary.strong"],
  ["botão de destaque", "color.accent.on", "color.accent.default"],
  ["botão de destaque no hover", "color.accent.on", "color.accent.strong"],
  ["sucesso / fundo de sucesso", "color.feedback.success.fg", "color.feedback.success.bg"],
  ["perigo / fundo de perigo", "color.feedback.danger.fg", "color.feedback.danger.bg"],
  ["informação / fundo de informação", "color.feedback.info.fg", "color.feedback.info.bg"],
  ["sucesso no hover", "color.feedback.success.fg", mix("color.feedback.success.accent", 20, "color.feedback.success.bg")],
  ["perigo no hover", "color.feedback.danger.fg", mix("color.feedback.danger.accent", 20, "color.feedback.danger.bg")],
  ["mensagem de sucesso / superfície", "color.feedback.success.fg", "color.bg.surface"],
  ["mensagem de erro / superfície", "color.feedback.danger.fg", "color.bg.surface"],
  ["informação / superfície", "color.feedback.info.fg", "color.bg.surface"],
  ["avatar cor 1", "color.text.primary", mix("color.primary.strong", 40, "color.bg.surface")],
  ["avatar cor 2", "color.text.primary", mix("color.accent.strong", 35, "color.bg.surface")],
  ["avatar cor 3", "color.text.primary", mix("color.feedback.success.accent", 40, "color.bg.surface")],
  ["avatar cor 4", "color.text.primary", mix("color.feedback.danger.accent", 40, "color.bg.surface")],
  ["avatar cor 5", "color.text.primary", mix("color.feedback.info.accent", 40, "color.bg.surface")],
];
const GRAPHIC_PAIRS = [
  ["borda de campo / superfície", "color.border.field", "color.bg.surface"],
  ["borda de campo / fundo", "color.border.field", "color.bg.base"],
  ["marca gráfica / superfície", "color.primary.mark", "color.bg.surface"],
  ["marca gráfica / fundo", "color.primary.mark", "color.bg.base"],
  ["marca gráfica / trilho", "color.primary.mark", "color.bg.hover"],
];

const base = flatten(read(join(pkg, "src", "base.tokens.json")));
const sotDir = join(root, "sotaques");
const sotaques = readdirSync(sotDir).filter((f) => f.endsWith(".tokens.json")).sort().map((f) => {
  const doc = read(join(sotDir, f));
  const meta = doc.$extensions?.["yds.sotaque"] ?? {};
  return { name: meta.name ?? f.replace(".tokens.json", ""), scheme: meta.colorScheme ?? "light", desc: doc.$description ?? "", tokens: flatten(doc) };
});

// Todo sotaque precisa ter exatamente os mesmos papéis
const keyset = (s) => s.tokens.map((t) => t.path.join(".")).sort().join("|");
const ref = sotaques.find((s) => s.name === DEFAULT) ?? sotaques[0];
const errors = sotaques.filter((s) => keyset(s) !== keyset(ref)).map((s) => `O sotaque "${s.name}" não tem os mesmos papéis que "${ref.name}".`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

const block = (tokens) => tokens.map((t) => `  ${varName(t.path)}: ${css(t)};`).join("\n");
let out = `/* Yorgute DS · tokens gerados de DTCG 2025.10. Não edite à mão: rode \`npm run tokens\`. */\n\n`;
out += `:root {\n${block(base)}\n}\n\n`;
const def = sotaques.find((s) => s.name === DEFAULT);
out += `:root,\n[data-sotaque="${def.name}"] {\n  color-scheme: ${def.scheme};\n${block(def.tokens)}\n}\n`;
for (const s of sotaques.filter((s) => s.name !== DEFAULT)) {
  out += `\n/* ${s.desc} */\n[data-sotaque="${s.name}"] {\n  color-scheme: ${s.scheme};\n${block(s.tokens)}\n}\n`;
}

const dist = join(pkg, "dist");
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, "tokens.css"), out);

const json = { prefix: PREFIX, default: DEFAULT, base: Object.fromEntries(base.map((t) => [t.path.join("."), css(t)])), sotaques: Object.fromEntries(sotaques.map((s) => [s.name, { colorScheme: s.scheme, description: s.desc, tokens: Object.fromEntries(s.tokens.map((t) => [t.path.join("."), css(t)])) }])) };
writeFileSync(join(dist, "tokens.json"), JSON.stringify(json, null, 2));

let md = `# Placar de contraste dos sotaques\n\nGerado por \`npm run tokens\`. São os pares que aparecem de verdade nos componentes. Texto: 4,5:1 (WCAG 1.4.3). Elemento gráfico e borda de controle: 3:1 (WCAG 1.4.11). Se algum par falhar, o build falha.\n\n| Sotaque | Par | Contraste | Resultado |\n|---|---|---|---|\n`;
let below = 0;
let belowGraphic = 0;
const failures = [];
for (const s of sotaques) {
  // Cor com transparência é composta sobre a superfície antes de medir.
  const raw = (k) => {
    const t = s.tokens.find((x) => x.path.join(".") === k);
    if (!t) throw new Error(`O sotaque ${s.name} não tem o papel ${k}`);
    return t.value;
  };
  const surface = raw("color.bg.surface").components;
  const solid = (k) => { const v = raw(k); const a = v.alpha ?? 1; return v.components.map((c, i) => c * a + surface[i] * (1 - a)); };
  const get = (x) => {
    if (typeof x === "string") return solid(x);
    const [a, pct, b] = x.mix; const ca = solid(a), cb = solid(b);
    return ca.map((c, i) => c * (pct / 100) + cb[i] * (1 - pct / 100));
  };
  for (const [label, fg, bg] of TEXT_PAIRS) {
    const r = ratio(get(fg), get(bg));
    if (r < 4.5) { below++; failures.push(`${s.name} · ${label} · ${r.toFixed(2)}:1`); }
    md += `| ${s.name} | ${label} | ${r.toFixed(2).replace(".", ",")}:1 | ${r >= 4.5 ? "passa AA" : "não passa"} |\n`;
  }
  for (const [label, fg, bg] of GRAPHIC_PAIRS) {
    const r = ratio(get(fg), get(bg));
    if (r < 3) { belowGraphic++; failures.push(`${s.name} · ${label} · ${r.toFixed(2)}:1 (gráfico)`); }
    md += `| ${s.name} | ${label} | ${r.toFixed(2).replace(".", ",")}:1 | ${r >= 3 ? "passa (gráfico)" : "não passa (gráfico)"} |\n`;
  }
}
writeFileSync(join(dist, "contraste.md"), md);
const pairs = sotaques.length * (TEXT_PAIRS.length + GRAPHIC_PAIRS.length);
if (failures.length) {
  console.error(`✗ ${failures.length} de ${pairs} pares de contraste não passam:\n  ` + failures.join("\n  "));
  if (!process.env.YDS_ALLOW_CONTRAST_FAILURES) process.exit(1);
} else {
  console.log(`✓ ${base.length} tokens base · ${sotaques.length} sotaques × ${ref.tokens.length} papéis de cor · ${pairs} pares de contraste, todos passam (ver dist/contraste.md)`);
}
