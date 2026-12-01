import type { ReactNode } from "react";

// Realce simples de TSX: tag, atributo, texto entre aspas, comentário. Sem dependência.
const RULES: [RegExp, string][] = [
  [/^\/\/[^\n]*|^\/\*[\s\S]*?\*\//, "c"],
  [/^"(?:[^"\\]|\\.)*"|^'(?:[^'\\]|\\.)*'|^`(?:[^`\\]|\\.)*`/, "s"],
  [/^<\/?[A-Za-z][\w.]*/, "t"],
  [/^[A-Za-z_][\w-]*(?==)/, "a"],
  [/^\b(?:import|from|export|function|return|const|let|await|async|new|true|false|null|undefined)\b/, "k"],
  [/^\d+(?:\.\d+)?/, "n"],
];

export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let rest = code;
  let plain = "";
  let i = 0;
  const flush = () => { if (plain) { out.push(plain); plain = ""; } };
  while (rest.length) {
    let hit = false;
    for (const [re, cls] of RULES) {
      const m = rest.match(re);
      if (m && m[0]) {
        // Atributo só conta dentro de uma tag JSX (antes de um "=").
        flush();
        out.push(<span key={i++} className={`v-tk-${cls}`}>{m[0]}</span>);
        rest = rest.slice(m[0].length);
        hit = true;
        break;
      }
    }
    if (!hit) {
      const m = rest.match(/^[\s\S][\w]*/)!;
      plain += m[0];
      rest = rest.slice(m[0].length);
    }
  }
  flush();
  return out;
}
