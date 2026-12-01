// Partes comuns do dev e do build da Vitrine: acha as cenas e junta o CSS.
import * as esbuild from "esbuild";
import { readdirSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

export const here = dirname(fileURLToPath(import.meta.url));
export const root = join(here, "..", "..");
const comps = join(root, "packages", "react", "src", "components");
const cache = join(here, ".cache");
mkdirSync(cache, { recursive: true });

const rel = (p) => "./" + relative(cache, p).split("\\").join("/");

export function generate() {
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

export const buildDocs = () => execFileSync(process.execPath, [join(here, "docgen.mjs")], { stdio: "inherit" });

export const buildTokens = () => execFileSync(process.execPath, [join(root, "packages", "tokens", "scripts", "build.mjs")], { stdio: "inherit" });

// Os imports com .js nos fontes apontam pros .ts/.tsx (padrão NodeNext).
export const jsToTs = {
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
};

export const esbuildOptions = (outdir, production) => ({
  entryPoints: { app: join(here, "src", "main.tsx"), styles: join(cache, "all.css") },
  bundle: true,
  format: "esm",
  outdir,
  jsx: "automatic",
  sourcemap: !production,
  minify: production,
  loader: { ".tsx": "tsx", ".ts": "ts", ".json": "json" },
  resolveExtensions: [".tsx", ".ts", ".jsx", ".js", ".css"],
  plugins: [jsToTs],
  define: { "process.env.NODE_ENV": production ? '"production"' : '"development"' },
  logLevel: "warning",
});

export { esbuild };
