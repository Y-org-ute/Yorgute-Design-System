// npm run play · sobe o playground com recarregamento automático.
// Acha sozinho todo arquivo *.vitrine.tsx dos componentes e mostra as cenas.
import { mkdirSync, watch } from "node:fs";
import { join } from "node:path";
import { here, root, generate, buildTokens, buildDocs, esbuildOptions, esbuild } from "./shared.mjs";

const out = join(here, "public", "build");
mkdirSync(out, { recursive: true });

buildTokens();
const count = generate();
buildDocs();

const ctx = await esbuild.context(esbuildOptions(out, false));
await ctx.watch();
const port = Number(process.env.PORT) || 4321;
const { port: real } = await ctx.serve({ servedir: join(here, "public"), port });

// Mudou token ou sotaque: refaz o CSS dos tokens (o esbuild percebe e recarrega a página).
for (const dir of [join(root, "sotaques"), join(root, "packages", "tokens", "src")]) {
  watch(dir, { persistent: true }, () => { try { buildTokens(); } catch {} });
}

console.log(`\n  🌼 Vitrine do Yorgute DS · ${count} grupos de cenas`);
console.log(`  → http://localhost:${real}\n`);
console.log("  Salvou um componente? A página recarrega sozinha.");
console.log("  Criou um *.vitrine.tsx novo? Pare (Ctrl+C) e rode npm run play de novo.\n");
