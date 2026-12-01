import { useMemo, useState } from "react";
import { Heading, SearchInput, Card, EmptyState, Stack } from "../../../../packages/react/src/index.js";
import { CATEGORIES, FORMERLY } from "../lib/categories.js";
import { DOCS, firstSentence } from "../lib/site.js";

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function Index() {
  const [q, setQ] = useState("");
  const match = useMemo(() => {
    const f = fold(q.trim());
    return (name: string) => {
      if (!f) return true;
      const d = DOCS.find((x) => x.name === name);
      return fold(name).includes(f) || fold(d?.description ?? "").includes(f) || (FORMERLY[name] ?? []).some((o) => fold(o).includes(f));
    };
  }, [q]);
  const total = CATEGORIES.reduce((s, c) => s + c.items.filter(match).length, 0);
  return (
    <div className="v-page">
      <Heading level={1} size="display" tabIndex={-1} id="v-h1">Componentes</Heading>
      <p className="v-lede">{DOCS.length} componentes, por função de uso. Cada um com exemplos vivos, props geradas do código e checagem de acessibilidade.</p>
      <div style={{ maxWidth: 480 }}>
        <SearchInput placeholder="Buscar: botão, data, menção, antigo nome…" value={q} onChange={(e) => setQ(e.target.value)} onClear={() => setQ("")} aria-label="Buscar componentes" />
      </div>
      <p className="v-muted" role="status">{q ? `${total} encontrado(s)` : ""}</p>
      {total === 0 ? <EmptyState title="Nada com esse nome" description="Tente pelo que ele faz: data, menção, carregando." /> : null}
      {CATEGORIES.map((c) => {
        const items = c.items.filter(match);
        if (!items.length) return null;
        return (
          <section key={c.id} id={`cat-${c.id}`} className="v-index-cat" aria-labelledby={`h-${c.id}`}>
            <Stack gap={4}>
              <Heading level={2} id={`h-${c.id}`}>{c.title}</Heading>
              <p className="v-muted" style={{ margin: 0 }}>{c.description}</p>
            </Stack>
            <ul className="v-grid v-grid--list">
              {items.map((n) => {
                const d = DOCS.find((x) => x.name === n)!;
                return <Card key={n} as="li" title={n} href={`#c-${d.slug}`}><span className="v-muted">{firstSentence(d.description)}</span></Card>;
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
