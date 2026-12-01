// Gera os tokens do Yorgute DS a partir dos arquivos DTCG (2025.10).
// Entrada: packages/tokens/src/base.tokens.json + temas/*.tokens.json
// Saída:   packages/tokens/dist/tokens.css, tokens.json e contraste.md
// Sem dependências: roda com `node packages/tokens/scripts/build.mjs`.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkg = join(here, "..");
const root = join(pkg, "..", "..");
const DEFAULT = "limpo"; // tema aplicado quando nenhum data-tema é informado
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
// Pares que existem de verdade na tela: src/pairs.json (o gerador de tema da Vitrine usa o mesmo arquivo).
const PAIRS = read(join(pkg, "src", "pairs.json"));
const TEXT_PAIRS = PAIRS.text.map((p) => [p.label, p.fg, p.bg]);
const GRAPHIC_PAIRS = PAIRS.graphic.map((p) => [p.label, p.fg, p.bg]);

const base = flatten(read(join(pkg, "src", "base.tokens.json")));
const temaDir = join(root, "temas");
const temas = readdirSync(temaDir).filter((f) => f.endsWith(".tokens.json")).sort().map((f) => {
  const doc = read(join(temaDir, f));
  // "yds.sotaque" é o nome antigo da extensão (até a 0.1): ainda é lido, pra temas feitos antes da troca.
  const meta = doc.$extensions?.["yds.tema"] ?? doc.$extensions?.["yds.sotaque"] ?? {};
  return { name: meta.name ?? f.replace(".tokens.json", ""), scheme: meta.colorScheme ?? "light", desc: doc.$description ?? "", tokens: flatten(doc) };
});

// Todo tema precisa ter exatamente os mesmos papéis
const keyset = (s) => s.tokens.map((t) => t.path.join(".")).sort().join("|");
const ref = temas.find((s) => s.name === DEFAULT) ?? temas[0];
const errors = temas.filter((s) => keyset(s) !== keyset(ref)).map((s) => `O tema "${s.name}" não tem os mesmos papéis que "${ref.name}".`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }

const block = (tokens) => tokens.map((t) => `  ${varName(t.path)}: ${css(t)};`).join("\n");
let out = `/* Yorgute DS · tokens gerados de DTCG 2025.10. Não edite à mão: rode \`npm run tokens\`. */\n\n`;
out += `:root {\n${block(base)}\n}\n\n`;
// data-sotaque é o nome antigo do atributo (até a 0.1). Continua funcionando até a 1.0.
const sel = (name) => `[data-tema="${name}"],\n[data-sotaque="${name}"]`;
const def = temas.find((s) => s.name === DEFAULT);
out += `:root,\n${sel(def.name)} {\n  color-scheme: ${def.scheme};\n${block(def.tokens)}\n}\n`;
for (const s of temas.filter((s) => s.name !== DEFAULT)) {
  out += `\n/* ${s.desc} */\n${sel(s.name)} {\n  color-scheme: ${s.scheme};\n${block(s.tokens)}\n}\n`;
}

const dist = join(pkg, "dist");
mkdirSync(dist, { recursive: true });
writeFileSync(join(dist, "tokens.css"), out);

const json = { prefix: PREFIX, default: DEFAULT, base: Object.fromEntries(base.map((t) => [t.path.join("."), css(t)])), temas: Object.fromEntries(temas.map((s) => [s.name, { colorScheme: s.scheme, description: s.desc, tokens: Object.fromEntries(s.tokens.map((t) => [t.path.join("."), css(t)])) }])) };
writeFileSync(join(dist, "tokens.json"), JSON.stringify(json, null, 2));
// Fontes DTCG publicadas junto, pra quem quiser gerar pra outra plataforma.
mkdirSync(join(dist, "dtcg"), { recursive: true });
copyFileSync(join(pkg, "src", "base.tokens.json"), join(dist, "dtcg", "base.tokens.json"));
for (const f of readdirSync(temaDir).filter((f) => f.endsWith(".tokens.json"))) copyFileSync(join(temaDir, f), join(dist, "dtcg", f));

let md = `# Placar de contraste dos temas\n\nGerado por \`npm run tokens\`. São os pares que aparecem de verdade nos componentes. Texto: 4,5:1 (WCAG 1.4.3). Elemento gráfico e borda de controle: 3:1 (WCAG 1.4.11). Se algum par falhar, o build falha.\n\n| Tema | Par | Contraste | Resultado |\n|---|---|---|---|\n`;
let below = 0;
let belowGraphic = 0;
const failures = [];
for (const s of temas) {
  // Cor com transparência é composta sobre a superfície antes de medir.
  const raw = (k) => {
    const t = s.tokens.find((x) => x.path.join(".") === k);
    if (!t) throw new Error(`O tema ${s.name} não tem o papel ${k}`);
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
const pairs = temas.length * (TEXT_PAIRS.length + GRAPHIC_PAIRS.length);
if (failures.length) {
  console.error(`✗ ${failures.length} de ${pairs} pares de contraste não passam:\n  ` + failures.join("\n  "));
  if (!process.env.YDS_ALLOW_CONTRAST_FAILURES) process.exit(1);
} else {
  console.log(`✓ ${base.length} tokens base · ${temas.length} temas × ${ref.tokens.length} papéis de cor · ${pairs} pares de contraste, todos passam (ver dist/contraste.md)`);
}
