import { createElement, useEffect, useRef, useState } from "react";
import {
  Breadcrumbs, Heading, Tag, Table, Stack, SegmentedControl, ThemeProvider, StatusLabel, Spinner, Link, Button, Card, Icon,
  YdsProvider, useYds, messages as MENSAGENS, type YdsLocale, type YdsMessages,
} from "../../../../packages/react/src/index.js";
import { ArrowLeftIcon, ArrowRightIcon, CameraIcon, GithubLogoIcon, PhosphorLogoIcon, SparkleIcon } from "@phosphor-icons/react";
import { FOTOS_POR_PAGINA, PHOSPHOR, UNSPLASH, creditoFoto } from "../lib/creditos.js";
import examples from "../../.cache/examples.js";
import { DOCS, REPO, Code, Rich, copy, firstSentence, type ExampleDoc, type PageDoc } from "../lib/site.js";
import { categoryOf, CATEGORIES, FORMERLY } from "../lib/categories.js";
import { checkA11y } from "../lib/axe.js";
import { useToast } from "../../../../packages/react/src/index.js";

const TEMAS = ["página", "limpo", "madrugada", "yorgute", "nebulosa", "saudade"];
const IDIOMAS = [
  { value: "página", label: "Da página" },
  { value: "pt-BR", label: "PT" },
  { value: "en", label: "EN" },
  { value: "es", label: "ES" },
];

// Valores de exemplo pros textos que recebem parâmetro; o resto recebe (1, 5): "Página 1", "Passo 1 de 5".
const AMOSTRA: Record<string, unknown[]> = { remove: ["Música"], removeFile: ["foto.jpg"], fileTooBig: ["foto.jpg", "5 MB"], ratingLabel: ["4", 5], contrast: ["4,5"], contrastFail: ["4,5"] };
function amostra(m: YdsMessages, key: string): string | null {
  const v = (m as Record<string, unknown>)[key];
  if (typeof v === "string") return v;
  if (typeof v === "function") return String(v(...(AMOSTRA[key] ?? [1, 5])));
  if (v && typeof v === "object") return Object.values(v).join(" · ");
  return null;
}

/** A linha que diz o que a troca de idioma muda neste componente. */
function OQueMuda({ page, locale }: { page: PageDoc; locale: YdsLocale }) {
  const textos = page.messages.map((k) => amostra(MENSAGENS[locale], k)).filter((t): t is string => !!t);
  const mostra = textos.slice(0, 4);
  const partes: React.ReactNode[] = [];
  if (textos.length) partes.push(<>os textos que o {page.name} escreve sozinho ({mostra.map((t, i) => <span key={i}>{i ? " · " : ""}<q>{t}</q></span>)}{textos.length > mostra.length ? ` e mais ${textos.length - mostra.length}` : ""})</>);
  if (page.intl) partes.push(<>o formato de números e datas</>);
  return <p className="v-example__idioma">Idioma muda {partes.map((p, i) => <span key={i}>{i ? " e " : ""}{p}</span>)}. O texto do exemplo continua em português.</p>;
}

function A11yCheck({ target, deps }: { target: React.RefObject<HTMLDivElement | null>; deps: unknown[] }) {
  const [state, setState] = useState<{ status: "idle" | "running" | "done" | "error"; version?: string; violations?: { id: string; help: string; count: number }[] }>({ status: "idle" });
  useEffect(() => {
    let alive = true;
    const t = setTimeout(async () => {
      if (!target.current) return;
      setState({ status: "running" });
      try {
        const r = await checkA11y(target.current);
        if (alive) setState({ status: "done", ...r });
      } catch {
        if (alive) setState({ status: "error" });
      }
    }, 500);
    return () => { alive = false; clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  if (state.status === "idle" || state.status === "running") return <span className="v-a11y"><Spinner size="sm" decorative /> Conferindo acessibilidade…</span>;
  if (state.status === "error") return <span className="v-a11y">A checagem automática não carregou (sem internet?).</span>;
  if (!state.violations!.length) return <StatusLabel status="success" dot>axe-core {state.version}: nenhum problema WCAG 2.2 AA</StatusLabel>;
  return (
    <div className="v-a11y v-a11y--fail" role="status">
      <StatusLabel status="danger" dot>axe-core {state.version}: {state.violations!.length} problema(s)</StatusLabel>
      <ul>{state.violations!.map((v) => <li key={v.id}><code>{v.id}</code> · {v.help} ({v.count})</li>)}</ul>
    </div>
  );
}

function Example({ ex, page }: { ex: ExampleDoc; page: PageDoc }) {
  const [tema, setTema] = useState("página");
  const [idioma, setIdioma] = useState("página");
  const { locale: daPagina } = useYds();
  const locale = (idioma === "página" ? daPagina : idioma) as YdsLocale;
  const temIdioma = page.messages.length > 0 || page.intl;
  const stage = useRef<HTMLDivElement>(null);
  const Comp = examples[ex.module]?.[ex.id] as (() => React.ReactElement) | undefined;
  const id = `ex-${ex.id.toLowerCase()}`;
  return (
    <section className="v-example" aria-labelledby={id}>
      <div className="v-example__head">
        <Heading level={3} size="sm" id={id}>{ex.title}</Heading>
        {ex.description ? <p className="v-muted"><Rich text={ex.description} /></p> : null}
      </div>
      <YdsProvider locale={locale}>
        <ThemeProvider tema={tema === "página" ? undefined : tema} className="v-example__stage">
          {/* Link de exemplo é de mentira: o clique não sai da página (e não cai num "#recados" que não existe) */}
          <div ref={stage} lang={locale} className="v-example__inner" onClickCapture={(e) => { if ((e.target as Element).closest?.("a[href]")) e.preventDefault(); }}>{Comp ? createElement(Comp) : null}</div>
        </ThemeProvider>
      </YdsProvider>
      <div className="v-example__tools">
        <div className="v-example__pickers">
          <SegmentedControl label={`Tema do exemplo ${ex.title}`} value={tema} onValueChange={setTema} options={TEMAS.map((s) => ({ value: s, label: s === "página" ? "Da página" : s[0].toUpperCase() + s.slice(1) }))} />
          {temIdioma ? <SegmentedControl label={`Idioma do exemplo ${ex.title}`} value={idioma} onValueChange={setIdioma} options={IDIOMAS} /> : null}
        </div>
        <A11yCheck target={stage} deps={[ex.id, tema, locale]} />
      </div>
      {temIdioma ? <OQueMuda page={page} locale={locale} /> : null}
      <Code code={ex.code} label="Código do exemplo" />
    </section>
  );
}

function forAI(p: PageDoc) {
  const lines = [`# ${p.name} (@yorgute/ds)`, "", p.description.replace(/\s*\n\s*/g, " "), "", "```tsx", `import { ${p.components.map((c) => c.name).join(", ")} } from "@yorgute/ds";`, "```", ""];
  for (const c of p.components) {
    lines.push(`## ${c.name} props`, "", "| prop | tipo | padrão | descrição |", "|---|---|---|---|");
    for (const pr of c.props) lines.push(`| ${pr.name}${pr.optional ? "" : " (obrigatória)"} | \`${pr.type.replace(/\|/g, "\\|")}\` | ${pr.default ?? ""} | ${pr.description.replace(/\s*\n\s*/g, " ")} |`);
    const inh = Object.entries(c.inherited).map(([k, v]) => `${v} de ${k}`).join(", ");
    if (inh) lines.push("", `Também aceita: ${inh}.`);
    lines.push("");
  }
  for (const e of p.examples) lines.push(`## Exemplo: ${e.title}`, "", "```tsx", e.code, "```", "");
  lines.push("Regras: só tokens --yds-*; tema via data-tema ou ThemeProvider; ícones Phosphor dentro de <Icon>; textos de interface vêm do YdsProvider.");
  return lines.join("\n");
}

/** De onde vêm os ícones e as fotos da página: Phosphor e Unsplash, com link. */
function Creditos({ name }: { name: string }) {
  if (name === "Icon") {
    return (
      <aside className="v-credit" aria-label="Sobre os ícones">
        <span className="v-credit__mark" aria-hidden="true"><PhosphorLogoIcon weight="duotone" /></span>
        <p>
          Os ícones do Yorgute DS são do <a href={PHOSPHOR.site}><strong>Phosphor Icons</strong></a>: mais de 1.500 desenhos em 6 pesos, licença MIT.
          Instale <code>@phosphor-icons/react</code>, procure o nome em <a href={PHOSPHOR.site}>phosphoricons.com</a> e coloque dentro do <code>Icon</code>. Código em <a href={PHOSPHOR.repo}>github.com/phosphor-icons/react</a>.
        </p>
      </aside>
    );
  }
  const fotos = FOTOS_POR_PAGINA[name];
  if (!fotos) return null;
  return (
    <aside className="v-credit" aria-label="Fotos dos exemplos">
      <span className="v-credit__mark" aria-hidden="true"><CameraIcon weight="duotone" /></span>
      <p>
        Fotos dos exemplos do <a href={UNSPLASH}><strong>Unsplash</strong></a>, de uso livre:{" "}
        {fotos.map((id, i) => <span key={id}>{i ? (i === fotos.length - 1 ? " e " : ", ") : ""}{creditoFoto(id)}</span>)}.
      </p>
    </aside>
  );
}

export function ComponentPage({ page }: { page: PageDoc }) {
  const toast = useToast();
  const cat = categoryOf(page.name);
  const order = CATEGORIES.flatMap((c) => c.items);
  const i = order.indexOf(page.name);
  const prev = DOCS.find((d) => d.name === order[i - 1]);
  const next = DOCS.find((d) => d.name === order[i + 1]);
  const usesBase = page.baseUI;
  const swatch = (t: string) => t.startsWith("--yds-color-");
  return (
    <article className="v-page">
      <Breadcrumbs items={[{ label: "Componentes", href: "#componentes" }, { label: cat?.title ?? "", href: `#componentes` }, { label: page.name }]} />
      <header className="v-page__head">
        <Heading level={1} size="display" tabIndex={-1} id="v-h1">{page.name}</Heading>
        <Stack direction="horizontal" gap={8} wrap>
          {cat ? <Tag tone="primary">{cat.title}</Tag> : null}
          <Tag>{usesBase ? "Base UI por baixo" : "HTML nativo"}</Tag>
          {page.components.length > 1 ? <Tag>{page.components.length} peças</Tag> : null}
          {FORMERLY[page.name] ? <Tag>Antes: {FORMERLY[page.name].join(", ")}</Tag> : null}
        </Stack>
        <p className="v-lede"><Rich text={page.description.replace(/\s*\n\s*/g, " ")} /></p>
        <Creditos name={page.name} />
        <Stack direction="horizontal" gap={8} wrap>
          <Button variant="accent" startIcon={<SparkleIcon />} onClick={async () => { const ok = await copy(forAI(page)); toast.show(ok ? { title: "Copiado pra IA", description: "Cole no Claude, Cursor ou Copilot.", status: "success" } : { title: "Não deu pra copiar", status: "danger" }); }}>Copiar pra IA</Button>
          <Button variant="neutral" href={`${REPO}/tree/main/packages/react/src/components/${page.name}`} startIcon={<GithubLogoIcon />}>Código no GitHub</Button>
        </Stack>
      </header>

      <Code code={`import { ${page.components.map((c) => c.name).join(", ")} } from "@yorgute/ds";`} label="Importar" />

      <Heading level={2}>Exemplos</Heading>
      {page.examples.map((ex) => <Example key={ex.id} ex={ex} page={page} />)}

      <Heading level={2}>Props</Heading>
      {page.components.map((c) => (
        <section key={c.name} className="v-props">
          {page.components.length > 1 ? <p className="v-props__desc"><strong>{c.name}</strong>{c.description ? <> · <Rich text={firstSentence(c.description)} /></> : null}</p> : null}
          {c.props.length ? (
            <Table caption={`Props do ${c.name}`} captionHidden>
              <thead><tr><th scope="col">Prop</th><th scope="col">Tipo</th><th scope="col">Padrão</th><th scope="col">Pra quê</th></tr></thead>
              <tbody>
                {c.props.map((p) => (
                  <tr key={p.name}>
                    <td><code className="v-code-inline">{p.name}</code>{p.optional ? null : <span className="v-required"> obrigatória</span>}</td>
                    <td><code className="v-type">{p.type}</code></td>
                    <td>{p.default ? <code className="v-code-inline">{p.default}</code> : <span className="v-muted">·</span>}</td>
                    <td><Rich text={p.description.replace(/\s*\n\s*/g, " ")} /></td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : null}
          {Object.keys(c.inherited).length ? (
            <p className="v-muted">
              Também aceita {Object.entries(c.inherited).map(([k, v], j) => (
                <span key={k}>{j ? " e " : ""}{k === "Base UI" ? <Link href="https://base-ui.com/react/overview/quick-start" external>{v} props do Base UI</Link> : `${v} atributos de HTML`}</span>
              ))}.
            </p>
          ) : null}
        </section>
      ))}

      {page.tokens.length ? (
        <>
          <Heading level={2}>Tokens que ele usa</Heading>
          <p className="v-muted">Mude o tema e esses valores mudam juntos. Nenhuma cor ou medida fica solta no componente.</p>
          <ul className="v-tokens">
            {page.tokens.map((t) => <li key={t}>{swatch(t) ? <span className="v-tokens__swatch" style={{ background: `var(${t})` }} aria-hidden="true" /> : null}<code>{t}</code></li>)}
          </ul>
        </>
      ) : null}

      <nav className="v-pager" aria-label="Outros componentes">
        {prev ? <Card title={<span className="v-pager__label"><Icon size="sm"><ArrowLeftIcon /></Icon> {prev.name}</span>} href={`#c-${prev.slug}`} tone="flat" eyebrow="Anterior" as="div" /> : <span />}
        {next ? <Card title={<span className="v-pager__label">{next.name} <Icon size="sm"><ArrowRightIcon /></Icon></span>} href={`#c-${next.slug}`} tone="flat" eyebrow="Próximo" as="div" /> : <span />}
      </nav>
    </article>
  );
}
