// Contraste WCAG 2.x e ajuste mínimo de cor. Exportado pra quem quiser checar cor de marca no próprio produto.

export function hexToRgb(hex: string): [number, number, number] | null {
  const h = hex.trim().replace(/^#/, "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255) as [number, number, number];
}

export const rgbToHex = (rgb: [number, number, number]) => `#${rgb.map((c) => Math.round(Math.min(1, Math.max(0, c)) * 255).toString(16).padStart(2, "0")).join("")}`;

const lum = (rgb: [number, number, number]) => rgb.map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);

/** Contraste WCAG entre duas cores hex (1 a 21). `null` se alguma for inválida. */
export function contrastRatio(a: string, b: string): number | null {
  const x = hexToRgb(a), y = hexToRgb(b);
  if (!x || !y) return null;
  const la = lum(x), lb = lum(y);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

function rgbToHsl([r, g, b]: [number, number, number]): [number, number, number] {
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [h / 6, s, l];
}
function hslToRgb([h, s, l]: [number, number, number]): [number, number, number] {
  if (s === 0) return [l, l, l];
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t: number) => { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return [f(h + 1 / 3), f(h), f(h - 1 / 3)];
}

/**
 * A cor mais parecida com `color` (mesmo matiz e saturação) que passa `min` contra `against`.
 * Escurece ou clareia, o que estiver mais perto. `null` se nenhuma passar.
 */
export function fixContrast(color: string, against: string, min = 4.5): string | null {
  const rgb = hexToRgb(color);
  if (!rgb || !hexToRgb(against)) return null;
  if ((contrastRatio(color, against) ?? 0) >= min) return rgbToHex(rgb);
  const [h, s, l] = rgbToHsl(rgb);
  for (let step = 1; step <= 100; step++) {
    for (const dir of [-1, 1]) {
      const nl = l + (dir * step) / 100;
      if (nl < 0 || nl > 1) continue;
      const hex = rgbToHex(hslToRgb([h, s, nl]));
      if ((contrastRatio(hex, against) ?? 0) >= min + 0.01) return hex;
    }
  }
  return null;
}
