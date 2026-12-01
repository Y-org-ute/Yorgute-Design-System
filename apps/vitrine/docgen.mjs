// Gera os dados das páginas de componente a partir do código: props (tipos + comentários),
// valores padrão, descrição, tokens usados no CSS e o código dos exemplos.
import ts from "typescript";
import { readdirSync, readFileSync, existsSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { here, root } from "./shared.mjs";

const src = join(root, "packages", "react", "src");
const comps = join(src, "components");
const exDir = join(here, "src", "examples");
const cache = join(here, ".cache");

const files = [];
for (const d of readdirSync(comps)) for (const f of readdirSync(join(comps, d))) if (/\.tsx$/.test(f) && !f.includes(".vitrine.")) files.push(join(comps, d, f));
const exFiles = existsSync(exDir) ? readdirSync(exDir).filter((f) => f.endsWith(".tsx")).map((f) => join(exDir, f)) : [];

const program = ts.createProgram([...files, ...exFiles], {
  jsx: ts.JsxEmit.ReactJSX, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022, strict: true, skipLibCheck: true, noEmit: true,
});
const checker = program.getTypeChecker();
// Lê o comentário /** */ cru: o JSDoc do TypeScript corta o texto em "@pessoas" achando que é tag.
const rawDoc = (node) => {
  const docs = node ? ts.getJSDocCommentsAndTags(node).filter((d) => d.kind === ts.SyntaxKind.JSDoc) : [];
  const last = docs[docs.length - 1];
  if (!last) return "";
  return last.getText().replace(/^\/\*\*\s?/, "").replace(/\s*\*\/$/, "").split("\n").map((l) => l.replace(/^\s*\* ?/, "")).join("\n").split(/\n@\w+/)[0].trim();
};
const doc = (sym) => rawDoc(sym?.valueDeclaration ?? sym?.declarations?.[0]);
const isOwn = (decl) => decl && decl.getSourceFile().fileName.startsWith(src);
const origin = (decl) => {
  const f = decl?.getSourceFile().fileName ?? "";
  if (f.includes("@base-ui")) return "Base UI";
  if (f.includes("@types/react") || f.includes("typescript/lib")) return "HTML";
  return "outro";
};
const typeText = (t) => {
  let s = checker.typeToString(t, undefined, ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType);
  s = s.replace(/import\("[^"]+"\)\./g, "").replace(/ \| undefined$/, "").replace(/^undefined \| /, "");
  if (/ReactElement<any, string \| JSXElementConstructor<any>>/.test(s)) s = s.replace(/ReactElement<any, string \| JSXElementConstructor<any>>/g, "ReactElement");
  if (s.includes("ReactPortal") && s.includes("Iterable<ReactNode>")) s = "ReactNode";
  return s.length > 160 ? s.slice(0, 157) + "…" : s;
};

function componentsIn(file) {
  const sf = program.getSourceFile(file);
  const out = [];
  if (!sf) return out;
  for (const st of sf.statements) {
    if (!ts.isFunctionDeclaration(st) || !st.name || !/^[A-Z]/.test(st.name.text)) continue;
    if (!st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
    const sym = checker.getSymbolAtLocation(st.name);
    const param = st.parameters[0];
    const defaults = {};
    const collect = (pattern) => { for (const el of pattern.elements) if (el.initializer) defaults[(el.propertyName ?? el.name).getText()] = el.initializer.getText(); };
    if (param && ts.isObjectBindingPattern(param.name)) collect(param.name);
    else if (param && ts.isIdentifier(param.name) && st.body) {
      // function X(props) { const { a = 1 } = props; }
      for (const s2 of st.body.statements) if (ts.isVariableStatement(s2)) for (const d of s2.declarationList.declarations) if (ts.isObjectBindingPattern(d.name) && d.initializer?.getText() === param.name.text) collect(d.name);
    }
    const props = [];
    const inherited = {};
    if (param) {
      const t = checker.getTypeAtLocation(param);
      // União (ex.: Button como botão ou como link): junta as props de todos os lados.
      const seen = new Map();
      const empty = (p) => /^(undefined|never)$/.test(typeText(checker.getTypeOfSymbol(p)));
      const parts = t.isUnion() ? t.types : [t];
      const count = new Map();
      for (const part of parts) for (const p of part.getProperties()) {
        if (!empty(p)) count.set(p.name, (count.get(p.name) ?? 0) + 1);
        if (!seen.has(p.name) || (empty(seen.get(p.name)) && !empty(p))) seen.set(p.name, p);
      }
      const partial = (name) => parts.length > 1 && (count.get(name) ?? 0) < parts.length;
      for (const p of seen.values()) {
        const decl = p.valueDeclaration ?? p.declarations?.[0];
        if (!isOwn(decl)) { const o = origin(decl); inherited[o] = (inherited[o] ?? 0) + 1; continue; }
        const pt = checker.getTypeOfSymbol(p);
        props.push({ name: p.name, type: typeText(pt), optional: (p.flags & ts.SymbolFlags.Optional) !== 0 || partial(p.name), default: defaults[p.name] ?? null, description: doc(p) });
      }
    }
    props.sort((a, b) => Number(a.optional) - Number(b.optional));
    out.push({ name: st.name.text, description: rawDoc(st) || doc(sym), props, inherited });
  }
  return out;
}

// getText() começa na primeira linha sem recuo; o recuo das outras vem do arquivo. Tira o recuo comum das linhas 2+.
const dedent = (s) => {
  const lines = s.replace(/^\n+|\s+$/g, "").split("\n");
  const rest = lines.slice(1).filter((l) => l.trim());
  if (!rest.length) return lines.join("\n");
  const last = lines[lines.length - 1].match(/^ */)[0].length;
  const pad = Math.min(last, ...rest.map((l) => l.match(/^ */)[0].length));
  return [lines[0], ...lines.slice(1).map((l) => l.slice(pad))].join("\n");
};

// Exemplos: cada `export function Nome_qualquer()` em src/examples vira um exemplo do componente "Nome".
// A primeira linha do comentário é o título; o resto, a explicação. O código mostrado é o retorno da função.
const examples = {};
const exImports = [];
exFiles.forEach((file, fi) => {
  const sf = program.getSourceFile(file);
  exImports.push(`import * as ex${fi} from "./${relative(cache, file).split("\\").join("/").replace(/\.tsx$/, ".js")}";`);
  for (const st of sf.statements) {
    if (!ts.isFunctionDeclaration(st) || !st.name || !st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
    const fn = st.name.text;
    const comp = fn.split("_")[0];
    const text = rawDoc(st);
    const [title, ...rest] = text.split("\n");
    const body = st.body?.statements ?? [];
    const only = body.length === 1 && ts.isReturnStatement(body[0]) ? body[0].expression : null;
    let code = only ? only.getText(sf) : st.getText(sf).replace(/^export /, "");
    if (only && ts.isParenthesizedExpression(only)) code = only.expression.getText(sf);
    (examples[comp] ??= []).push({ id: fn, title: title || fn, description: rest.join("\n").trim(), code: dedent(code), module: `ex${fi}` });
  }
});

const pages = [];
for (const d of readdirSync(comps).sort()) {
  const dir = join(comps, d);
  const main = join(dir, `${d}.tsx`);
  const all = readdirSync(dir).filter((f) => /\.tsx$/.test(f) && !f.includes(".vitrine.")).map((f) => join(dir, f));
  const list = [main, ...all.filter((f) => f !== main)].filter(existsSync).flatMap(componentsIn);
  const cssFile = join(dir, `${d.toLowerCase()}.css`);
  const css = existsSync(cssFile) ? readFileSync(cssFile, "utf8") : "";
  const tokens = [...new Set([...css.matchAll(/var\((--yds-[a-z0-9-]+)/g)].map((m) => m[1]))].filter((t) => !/^--yds-(alert|avatar|button|status|tag|toast|split|scroll|masonry|stack|marquee|progress|carousel|notebook|rating)-/.test(t)).sort();
  const mainComp = list.find((c) => c.name === d) ?? list[0];
  const src = all.map((f) => readFileSync(f, "utf8")).join("\n");
  const baseUI = /from "@base-ui\/react/.test(src);
  // Idioma: os textos que o componente tira do YdsProvider e se ele formata número ou data pelo locale.
  const messages = [...new Set([...src.matchAll(/\bmessages\.(\w+)/g)].map((m) => m[1]))];
  const intl = /useYds\(\)/.test(src) && /Intl\.|toLocale/.test(src);
  pages.push({ baseUI, messages, intl, name: d, slug: d.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase(), description: mainComp?.description ?? "", components: list, tokens, examples: examples[d] ?? [] });
}

writeFileSync(join(cache, "docs.json"), JSON.stringify(pages, null, 1));
writeFileSync(join(cache, "examples.ts"), exImports.join("\n") + `\nexport default { ${exFiles.map((_, i) => `ex${i}`).join(", ")} } as Record<string, Record<string, () => unknown>>;\n`);
console.log(`✓ docs: ${pages.length} componentes, ${pages.reduce((s, p) => s + p.components.reduce((a, c) => a + c.props.length, 0), 0)} props, ${Object.values(examples).flat().length} exemplos`);
