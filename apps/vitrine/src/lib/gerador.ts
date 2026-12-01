// Crie seu sotaque: 2 cores viram os 30 papéis, e cada par de contraste da tela é ajustado até passar.
import { contrastRatio, fixContrast, hexToRgb, rgbToHex } from "../../../../packages/react/src/utils/color.js";
import pairs from "../../../../packages/tokens/src/pairs.json";

export type Scheme = "light" | "dark";
export type Roles = Record<string, string>;
type Bg = string | { mix: [string, number, string] };
type Pair = { label: string; fg: string; bg: Bg };

const mixHex = (a: string, pct: number, b: string) => {
  const x = hexToRgb(a)!, y = hexToRgb(b)!;
  return rgbToHex(x.map((c, i) => c * (pct / 100) + y[i] * (1 - pct / 100)) as [number, number, number]);
};
const shift = (hex: string, amount: number) => mixHex(amount > 0 ? "#ffffff" : "#000000", Math.abs(amount), hex);
const best = (bg: string, options: string[]) => options.reduce((a, b) => ((contrastRatio(b, bg) ?? 0) > (contrastRatio(a, bg) ?? 0) ? b : a));

export function baseRoles(primary: string, accent: string, scheme: Scheme): Roles {
  const light = scheme === "light";
  const ink = light ? mixHex(primary, 6, "#121214") : "#f3f2f7";
  const surface = light ? "#ffffff" : mixHex(primary, 6, "#18181b");
  const r: Roles = {
    "color.bg.base": light ? mixHex(primary, 4, "#ffffff") : mixHex(primary, 4, "#0d0d10"),
    "color.bg.surface": surface,
    "color.bg.hover": mixHex(primary, light ? 8 : 14, surface),
    "color.text.primary": ink,
    "color.text.secondary": light ? "#5e5b66" : "#b3b0bd",
    "color.text.tertiary": light ? "#5e5b66" : "#b3b0bd",
    "color.text.inverse": light ? "#ffffff" : "#151515",
    "color.border.default": mixHex(ink, light ? 14 : 18, surface),
    "color.border.strong": mixHex(ink, 45, surface),
    "color.border.field": light ? "#7a7782" : "#8d8a96",
    "color.primary.default": primary,
    "color.primary.strong": shift(primary, light ? -12 : 14),
    "color.primary.soft": mixHex(primary, light ? 10 : 20, surface),
    "color.primary.mark": primary,
    "color.accent.default": accent,
    "color.accent.strong": shift(accent, light ? -12 : 14),
    "color.accent.soft": mixHex(accent, light ? 14 : 20, surface),
    "color.feedback.success.bg": light ? "#e3f4ec" : "#12261e",
    "color.feedback.success.fg": light ? "#0b6d47" : "#63c49e",
    "color.feedback.success.accent": light ? "#3fae84" : "#2fa074",
    "color.feedback.danger.bg": light ? "#fdebee" : "#2b1519",
    "color.feedback.danger.fg": light ? "#a02e4a" : "#f1999c",
    "color.feedback.danger.accent": "#e2607e",
    "color.feedback.info.bg": light ? "#e6edf7" : "#152033",
    "color.feedback.info.fg": light ? "#2e6b9c" : "#9db2d3",
    "color.feedback.info.accent": "#6f93c4",
    "color.feedback.disabled.bg": light ? "#ececef" : "#2a2930",
    "color.feedback.disabled.fg": light ? "#6b6873" : "#8d8a96",
  };
  r["color.primary.on"] = best(primary, ["#ffffff", ink, "#151515"]);
  r["color.accent.on"] = best(accent, ["#ffffff", ink, "#151515"]);
  return r;
}

const resolve = (r: Roles, bg: Bg) => (typeof bg === "string" ? r[bg] : mixHex(r[bg.mix[0]], bg.mix[1], r[bg.mix[2]]));
export type PairResult = { label: string; fg: string; bg: string; ratio: number; min: number; pass: boolean };
export function measure(r: Roles): PairResult[] {
  const all: [Pair, number][] = [...(pairs.text as Pair[]).map((p): [Pair, number] => [p, 4.5]), ...(pairs.graphic as Pair[]).map((p): [Pair, number] => [p, 3])];
  return all.map(([p, min]) => {
    const bg = resolve(r, p.bg);
    const ratio = contrastRatio(r[p.fg], bg) ?? 0;
    return { label: p.label, fg: p.fg, bg: typeof p.bg === "string" ? p.bg : `${p.bg.mix[0]} (mistura)`, ratio, min, pass: ratio >= min };
  });
}

const lum = (hex: string) => { const c = hexToRgb(hex)!; return c.reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0); };

/** Ajusta os papéis até todos os pares passarem. Devolve os papéis finais e quais mudaram. */
export function generate(primary: string, accent: string, scheme: Scheme) {
  const r = baseRoles(primary, accent, scheme);
  const original = { ...r };
  const all: [Pair, number][] = [...(pairs.text as Pair[]).map((p): [Pair, number] => [p, 4.5]), ...(pairs.graphic as Pair[]).map((p): [Pair, number] => [p, 3])];
  const ratio = (fg: string, bg: Bg) => contrastRatio(r[fg], resolve(r, bg)) ?? 0;

  // 1. Texto "on" (em cima da cor da marca): escolhe olhando todos os fundos dele de uma vez (normal e hover),
  //    pra não oscilar. Se nenhum candidato passar, o fundo cede um pouco.
  for (const on of ["color.primary.on", "color.accent.on"]) {
    const mine = all.filter(([p]) => p.fg === on);
    const candidates = ["#ffffff", r["color.text.primary"], "#151515", "#000000"];
    r[on] = candidates.reduce((best, c) => {
      const score = (x: string) => Math.min(...mine.map(([p]) => contrastRatio(x, resolve(r, p.bg)) ?? 0));
      return score(c) > score(best) ? c : best;
    });
    for (const [p, min] of mine) if (typeof p.bg === "string" && ratio(on, p.bg) < min) r[p.bg] = fixContrast(r[p.bg], r[on], min) ?? r[p.bg];
  }

  // 2. Os outros pares: ajusta a cor da frente; se o fundo é mistura, ajusta a cor que entra na mistura.
  for (let round = 0; round < 10; round++) {
    let changed = false;
    for (const [p, min] of all) {
      if (ratio(p.fg, p.bg) >= min) continue;
      if (p.fg.endsWith(".on") && typeof p.bg === "string") { r[p.bg] = fixContrast(r[p.bg], r[p.fg], min) ?? r[p.bg]; changed = true; continue; }
      if (typeof p.bg !== "string") {
        const src = p.bg.mix[0];
        // Afasta a cor de origem da cor do texto (clareia se o texto é escuro, escurece se é claro) até passar.
        const towards = lum(r[p.fg]) < 0.4 ? "#ffffff" : "#000000";
        for (let k = 2; k <= 100 && ratio(p.fg, p.bg) < min; k += 2) r[src] = mixHex(towards, k, original[src]);
        changed = true;
        continue;
      }
      const fixed = fixContrast(r[p.fg], resolve(r, p.bg), min);
      if (fixed && fixed !== r[p.fg]) { r[p.fg] = fixed; changed = true; }
    }
    if (!changed) break;
  }
  const adjusted = Object.keys(r).filter((k) => r[k] !== original[k]);
  return { roles: r, adjusted, results: measure(r) };
}

export const toCss = (name: string, r: Roles, scheme: Scheme) =>
  `[data-sotaque="${name}"] {\n  color-scheme: ${scheme};\n${Object.keys(r).sort().map((k) => `  --yds-${k.replace(/\./g, "-")}: ${r[k]};`).join("\n")}\n}\n`;

export function toDtcg(name: string, r: Roles, scheme: Scheme, description: string) {
  const color: Record<string, unknown> = { $type: "color" };
  for (const [k, hex] of Object.entries(r)) {
    const path = k.split(".").slice(1);
    let node = color as Record<string, unknown>;
    for (const p of path.slice(0, -1)) node = (node[p] ??= {}) as Record<string, unknown>;
    node[path[path.length - 1]] = { $value: { colorSpace: "srgb", components: hexToRgb(hex)!.map((c) => Math.round(c * 10000) / 10000), hex } };
  }
  return JSON.stringify({ $description: description, $extensions: { "yds.sotaque": { name, colorScheme: scheme, origem: "Crie seu sotaque, na Vitrine do Yorgute DS" } }, color }, null, 2) + "\n";
}
