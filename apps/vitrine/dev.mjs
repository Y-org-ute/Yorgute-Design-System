// npm run play · sobe o playground com recarregamento automático.
// Acha sozinho todo arquivo *.vitrine.tsx dos componentes e mostra as cenas.
import * as esbuild from "esbuild";
import { readdirSync, existsSync, mkdirSync, writeFileSync, watch } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const comps = join(root, "packages", "react", "src", "components");
const cache = join(here, ".cache");
const out = join(here, "public", "build");
mkdirSync(cache, { recursive: true });
mkdirSync(out, { recursive: true });

const rel = (p) => "./" + relative(cache, p).split("\\").join("/");

function generate() {
  const dirs = readdirSync(comps).sort();
  const vitrines = [];
  const css = [`@import "${rel(join(root, "packages", "tokens", "dist", "tokens.css"))}";`, `@import "${rel(join(root, "packages", "react", "src", "base.css"))}";`];
  for (const d of dirs) {
    const v = join(comps, d, `${d}.vitrine.tsx`);
    if (existsSync(v)) vitrines.push({ name: d, path: rel(v) });
    const c = join(comps, d, `${d.toLowerCase()}.css`);
    if (existsSync(c)) css.push(`@import "${rel(c)}";`);
  }
  writeFileSync(join(cache, "scenes.ts"), vitrines.map((v, i) => `import m${i} from "${v.path.replace(/\.tsx$/, ".js")}";`).join("\n") + `\nexport default [${vitrines.map((_, i) => `m${i}`).join(", ")}];\n`);
  writeFileSync(join(cache, "all.css"), css.join("\n") + "\n");
  return vitrines.length;
}

const buildTokens = () => execFileSync(process.execPath, [join(root, "packages", "tokens", "scripts", "build.mjs")], { stdio: "inherit" });

buildTokens();
const count = generate();

const ctx = await esbuild.context({
  entryPoints: { app: join(here, "src", "main.tsx"), styles: join(cache, "all.css") },
  bundle: true,
  format: "esm",
  outdir: out,
  jsx: "automatic",
  sourcemap: true,
  loader: { ".tsx": "tsx", ".ts": "ts" },
  // Os imports com .js nos fontes apontam pros .ts/.tsx (padrão NodeNext).
  resolveExtensions: [".tsx", ".ts", ".jsx", ".js", ".css"],
  plugins: [{
    name: "js-to-ts",
    setup(b) {
      b.onResolve({ filter: /^\.{1,2}\/.*\.js$/ }, (args) => {
        for (const ext of [".tsx", ".ts"]) {
          const candidate = join(args.resolveDir, args.path.replace(/\.js$/, ext));
          if (existsSync(candidate)) return { path: candidate };
        }
        return undefined;
      });
    },
  }],
  define: { "process.env.NODE_ENV": '"development"' },
  logLevel: "warning",
});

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
