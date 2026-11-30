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
const PAIRS = [
  ["texto principal / superfície", "color.text.primary", "color.bg.surface"],
  ["texto secundário / superfície", "color.text.secondary", "color.bg.surface"],
  ["texto principal / fundo", "color.text.primary", "color.bg.base"],
  ["texto no botão principal", "color.primary.on", "color.primary.default"],
  ["texto no botão de destaque", "color.accent.on", "color.accent.default"],
  ["sucesso", "color.feedback.success.fg", "color.feedback.success.bg"],
  ["perigo", "color.feedback.danger.fg", "color.feedback.danger.bg"],
  ["informação", "color.feedback.info.fg", "color.feedback.info.bg"],
];

// Elementos que não são texto (borda de campo, ícone, foco) precisam de 3:1 (WCAG 1.4.11).
const GRAPHIC_PAIRS = [
  ["borda de campo / superfície", "color.border.field", "color.bg.surface"],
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

let md = `# Placar de contraste dos sotaques\n\nGerado por \`npm run tokens\`. Texto: AA = 4,5:1 (3:1 vale só pra texto grande). Elemento gráfico (borda de campo): 3:1.\n\n| Sotaque | Par | Contraste | Resultado |\n|---|---|---|---|\n`;
let below = 0;
let belowGraphic = 0;
for (const s of sotaques) {
  // Cor com transparência é composta sobre a superfície antes de medir.
  const raw = (k) => s.tokens.find((t) => t.path.join(".") === k).value;
  const surface = raw("color.bg.surface").components;
  const get = (k) => { const v = raw(k); const a = v.alpha ?? 1; return v.components.map((c, i) => c * a + surface[i] * (1 - a)); };
  for (const [label, fg, bg] of PAIRS) {
    const r = ratio(get(fg), get(bg));
    const res = r >= 4.5 ? "passa AA" : r >= 3 ? "só texto grande" : "não passa";
    if (r < 4.5) below++;
    md += `| ${s.name} | ${label} | ${r.toFixed(2).replace(".", ",")}:1 | ${res} |\n`;
  }
  for (const [label, fg, bg] of GRAPHIC_PAIRS) {
    const r = ratio(get(fg), get(bg));
    if (r < 3) belowGraphic++;
    md += `| ${s.name} | ${label} | ${r.toFixed(2).replace(".", ",")}:1 | ${r >= 3 ? "passa (gráfico)" : "não passa (gráfico)"} |\n`;
  }
}
writeFileSync(join(dist, "contraste.md"), md);
console.log(`✓ ${base.length} tokens base · ${sotaques.length} sotaques × ${ref.tokens.length} papéis de cor · ${below} pares de texto abaixo de AA · ${belowGraphic} elementos gráficos abaixo de 3:1 (ver dist/contraste.md)`);
