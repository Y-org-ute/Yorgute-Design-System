import { useEffect, useState, type ReactNode } from "react";
import { Button, useToast } from "../../../../packages/react/src/index.js";
import { highlight } from "./highlight.js";
import docsData from "../../.cache/docs.json";

export type PropDoc = { name: string; type: string; optional: boolean; default: string | null; description: string };
export type CompDoc = { name: string; description: string; props: PropDoc[]; inherited: Record<string, number> };
export type ExampleDoc = { id: string; title: string; description: string; code: string; module: string };
export type PageDoc = { baseUI: boolean; messages: string[]; intl: boolean; name: string; slug: string; description: string; components: CompDoc[]; tokens: string[]; examples: ExampleDoc[] };
export const DOCS = docsData as PageDoc[];
export const REPO = "https://github.com/Y-org-ute/Yorgute-Design-System";

export function useRoute() {
  // #sotaque é o endereço antigo do gerador (até a 0.1): leva pro #tema.
  const read = () => { const r = decodeURIComponent(location.hash.slice(1)); return r === "sotaque" ? "tema" : r; };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const on = () => setRoute(read());
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);
  return route;
}

export const read = (k: string, fallback: string) => { try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; } };
export const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

/** Texto com `código` entre crases. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return <>{parts.map((p, i) => (p.startsWith("`") && p.endsWith("`") ? <code key={i} className="v-code-inline">{p.slice(1, -1)}</code> : p))}</>;
}

/**
 * Copia pro clipboard. A API moderna só existe em contexto seguro (https ou localhost);
 * em http://[::]:4600, no navegador do VS Code ou num iframe ela falha. Aí cai no jeito antigo,
 * com um textarea escondido e o comando de copiar, que funciona nesses lugares.
 */
export async function copy(text: string) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch { /* tenta o jeito antigo */ }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;inset-block-start:0;inset-inline-start:0;opacity:0;pointer-events:none";
  const active = document.activeElement as HTMLElement | null;
  document.body.append(area);
  area.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  area.remove();
  active?.focus?.({ preventScroll: true });
  return ok;
}

export function CopyButton({ text, label = "Copiar", variant = "ghost" }: { text: string; label?: string; variant?: "ghost" | "neutral" }) {
  const toast = useToast();
  return (
    <Button
      variant={variant}
      onClick={async () => {
        const ok = await copy(text);
        toast.show(ok ? { title: "Copiado", status: "success" } : { title: "Não deu pra copiar", description: "Selecione o texto e copie com ⌘C.", status: "danger" });
      }}
    >
      {label}
    </Button>
  );
}

export function Code({ code, label, children }: { code: string; label?: string; children?: ReactNode }) {
  return (
    <div className="v-codeblock">
      <div className="v-codeblock__bar">
        <span className="v-codeblock__label">{label ?? "Código"}</span>
        {children}
        <CopyButton text={code} />
      </div>
      <pre className="v-codeblock__pre"><code>{highlight(code)}</code></pre>
    </div>
  );
}

export const firstSentence = (s: string) => {
  const flat = s.replace(/\s*\n\s*/g, " ");
  const m = flat.match(/^(.+?[.!?])(\s|$)/);
  return (m ? m[1] : flat).replace(/`/g, "");
};

export const startViewTransition = (fn: () => void) => {
  const d = document as Document & { startViewTransition?: (cb: () => void) => void };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (d.startViewTransition && !reduce) d.startViewTransition(fn);
  else fn();
};
