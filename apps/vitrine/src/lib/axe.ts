// Prova de acessibilidade ao vivo: carrega o axe-core (Deque, MPL-2.0) do cdnjs só quando precisa
// e roda nas regras WCAG 2.2 A e AA dentro de um elemento.
type AxeResult = { violations: { id: string; impact: string; help: string; nodes: unknown[] }[]; passes: unknown[] };
declare global { interface Window { axe?: { run: (el: Element, opts: unknown) => Promise<AxeResult>; version: string } } }

const SRC = "https://cdnjs.cloudflare.com/ajax/libs/axe-core/4.10.2/axe.min.js";
let loading: Promise<void> | null = null;

function load() {
  if (window.axe) return Promise.resolve();
  loading ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => { loading = null; reject(new Error("axe indisponível")); };
    document.head.appendChild(s);
  });
  return loading;
}

let queue: Promise<unknown> = Promise.resolve();

export async function checkA11y(el: Element) {
  await load();
  // O axe não roda duas análises ao mesmo tempo: enfileira.
  const run = queue.then(() => window.axe!.run(el, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }, resultTypes: ["violations"] }));
  queue = run.catch(() => undefined);
  const r = await run;
  return { version: window.axe!.version, violations: r.violations.map((v) => ({ id: v.id, impact: v.impact, help: v.help, count: v.nodes.length })) };
}
