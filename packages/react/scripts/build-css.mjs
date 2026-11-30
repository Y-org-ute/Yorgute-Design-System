// Junta o CSS de base + o de cada componente em dist/styles.css.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const parts = [readFileSync(join(root, "src", "base.css"), "utf8")];
const compDir = join(root, "src", "components");
for (const name of readdirSync(compDir).sort()) {
  const css = join(compDir, name, `${name.toLowerCase()}.css`);
  if (existsSync(css)) parts.push(readFileSync(css, "utf8"));
}
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "styles.css"), `/* Yorgute DS · componentes. Use junto com @yorgute/tokens/tokens.css. */\n\n${parts.join("\n")}`);
console.log(`✓ styles.css com ${parts.length - 1} componente(s)`);
