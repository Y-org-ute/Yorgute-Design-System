// Gera preview/index.html: todas as cenas do Button nos 5 sotaques, com o CSS real.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const comps = ["Button", "Field", "Checkbox", "Alert", "Tag", "EmptyState", "MadeWithYorgute"];
const scenes = [];
for (const c of comps) {
  const mod = await import(join(root, `.vitrine-build/components/${c}/${c}.vitrine.js`));
  scenes.push(...mod.scenes.map((s) => ({ ...s, name: `${c} · ${s.name}` })));
}
const tokens = readFileSync(join(root, "../tokens/dist/tokens.css"), "utf8");
const styles = readFileSync(join(root, "dist/styles.css"), "utf8");
const sotaques = ["yorgute", "nebulosa", "saudade", "limpo", "madrugada"];

const col = (s) => `<section data-sotaque="${s}" class="sot"><h2>${s}</h2>${scenes
  .map((sc) => `<div class="scene"><h3>${sc.name}</h3><div class="row">${renderToStaticMarkup(h("div", { style: { display: "contents" } }, sc.render()), { identifierPrefix: `${s}-` })}</div></div>`)
  .join("")}</section>`;

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Vitrine · Yorgute DS</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700&family=Figtree:wght@400;700&display=swap">
<style>${tokens}\n${styles}
body{margin:0;font-family:var(--yds-font-family-text);background:#eee}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:0}
.sot{background:var(--yds-color-bg-base);color:var(--yds-color-text-primary);padding:var(--yds-space-24) var(--yds-space-16)}
.sot>h2{font:700 20px var(--yds-font-family-display);margin:0 0 var(--yds-space-16);text-transform:capitalize}
.scene{margin-bottom:var(--yds-space-20)}.scene>h3{font:400 13px var(--yds-font-family-text);color:var(--yds-color-text-secondary);margin:0 0 var(--yds-space-8)}
.row{display:flex;flex-wrap:wrap;gap:var(--yds-space-12);align-items:center}
</style></head><body><div class="grid">${sotaques.map(col).join("")}</div></body></html>`;
mkdirSync(join(root, "preview"), { recursive: true });
writeFileSync(join(root, "preview/index.html"), html);
console.log("✓ preview/index.html");
