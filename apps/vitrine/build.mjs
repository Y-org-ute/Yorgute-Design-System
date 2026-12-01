// npm run vitrine:build · gera a Vitrine estática em apps/vitrine/dist (dá pra abrir em qualquer hospedagem).
import { mkdirSync, readFileSync, writeFileSync, copyFileSync, cpSync, rmSync } from "node:fs";
import { join } from "node:path";
import { here, generate, buildTokens, buildDocs, esbuildOptions, esbuild } from "./shared.mjs";

const dist = join(here, "dist");
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
buildTokens();
const count = generate();
buildDocs();
await esbuild.build(esbuildOptions(dist, true));

// Mesma página do dev, com caminhos relativos e sem o recarregamento automático.
const html = readFileSync(join(here, "public", "index.html"), "utf8")
  .replace('href="/build/styles.css"', 'href="styles.css"')
  .replace('href="/vitrine.css"', 'href="vitrine.css"')
  .replace('src="/build/app.js"', 'src="app.js"')
  .replace(/\s*<script>new EventSource[^<]*<\/script>/, "");
writeFileSync(join(dist, "index.html"), html);
copyFileSync(join(here, "public", "vitrine.css"), join(dist, "vitrine.css"));
cpSync(join(here, "public", "marca"), join(dist, "marca"), { recursive: true });
console.log(`✓ Vitrine estática em apps/vitrine/dist · ${count} grupos de cenas`);
