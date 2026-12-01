import { Heading, Tabs, TabList, Tab, TabPanel, Table, StatusLabel } from "../../../../packages/react/src/index.js";
import tokens from "../../../../packages/tokens/dist/tokens.json";
import { hexToRgb, rgbToHex } from "../../../../packages/react/src/utils/color.js";
import { measure } from "../lib/gerador.js";

type Tokens = { base: Record<string, string>; sotaques: Record<string, { colorScheme: string; description: string; tokens: Record<string, string> }> };
const T = tokens as Tokens;
const NAMES = Object.keys(T.sotaques);
const roles = Object.keys(T.sotaques[NAMES[0]].tokens);

// Cor com alfa (#rrggbbaa) vira sólida sobre a superfície do sotaque, pra medir.
const solid = (hex: string, surface: string) => {
  if (hex.length !== 9) return hex;
  const a = parseInt(hex.slice(7), 16) / 255;
  const c = hexToRgb(hex.slice(0, 7))!, s = hexToRgb(surface)!;
  return rgbToHex(c.map((x, i) => x * a + s[i] * (1 - a)) as [number, number, number]);
};
const solidRoles = (name: string) => {
  const t = T.sotaques[name].tokens;
  return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, solid(v, t["color.bg.surface"])]));
};

export function Fundamentos() {
  const sizes = Object.entries(T.base).filter(([k]) => k.startsWith("font.size."));
  const spaces = Object.entries(T.base).filter(([k]) => k.startsWith("space."));
  const radii = Object.entries(T.base).filter(([k]) => k.startsWith("radius."));
  return (
    <div className="v-page">
      <Heading level={1} size="display" tabIndex={-1} id="v-h1">Fundamentos</Heading>
      <p className="v-lede">Os tokens em DTCG 2025.10: {Object.keys(T.base).length} de base e {roles.length} papéis de cor em cada um dos {NAMES.length} sotaques. Componente nenhum usa valor solto.</p>
      <Tabs defaultValue="cores">
        <TabList aria-label="Fundamentos"><Tab value="cores">Cores</Tab><Tab value="contraste">Contraste</Tab><Tab value="tipo">Tipografia</Tab><Tab value="espaco">Espaço e raio</Tab></TabList>
        <TabPanel value="cores">
          <Table caption="Papéis de cor por sotaque">
            <thead><tr><th scope="col">Papel</th>{NAMES.map((n) => <th key={n} scope="col">{n}</th>)}</tr></thead>
            <tbody>
              {roles.map((r) => (
                <tr key={r}>
                  <th scope="row"><code className="v-code-inline">--yds-{r.replace(/\./g, "-")}</code></th>
                  {NAMES.map((n) => { const v = T.sotaques[n].tokens[r]; return <td key={n}><span className="v-swatch" style={{ background: v }} aria-hidden="true" /> <code className="v-type">{v}</code></td>; })}
                </tr>
              ))}
            </tbody>
          </Table>
        </TabPanel>
        <TabPanel value="contraste">
          <p className="v-muted">Os mesmos pares que o build mede (<code className="v-code-inline">packages/tokens/src/pairs.json</code>). Texto: 4,5:1. Gráfico: 3:1.</p>
          {NAMES.map((n) => {
            const res = measure(solidRoles(n));
            return (
              <section key={n} className="v-props">
                <Heading level={2} size="sm">{n} · {res.filter((r) => r.pass).length} de {res.length} passam</Heading>
                <Table caption={`Contraste do sotaque ${n}`} captionHidden>
                  <thead><tr><th scope="col">Par</th><th scope="col" className="yds-num">Contraste</th><th scope="col">Mínimo</th><th scope="col">Resultado</th></tr></thead>
                  <tbody>{res.map((r) => <tr key={r.label}><td>{r.label}</td><td className="yds-num">{r.ratio.toFixed(2).replace(".", ",")}:1</td><td>{String(r.min).replace(".", ",")}:1</td><td><StatusLabel status={r.pass ? "success" : "danger"} dot>{r.pass ? "passa" : "não passa"}</StatusLabel></td></tr>)}</tbody>
                </Table>
              </section>
            );
          })}
        </TabPanel>
        <TabPanel value="tipo">
          <p className="v-muted">Outfit nos títulos, Figtree no texto. Campo de formulário sempre com 16px, pra o iPhone não dar zoom sozinho.</p>
          <Table caption="Tamanhos de fonte">
            <thead><tr><th scope="col">Token</th><th scope="col" className="yds-num">Tamanho</th><th scope="col">Exemplo</th></tr></thead>
            <tbody>{sizes.map(([k, v]) => <tr key={k}><td><code className="v-code-inline">--yds-{k.replace(/\./g, "-")}</code></td><td className="yds-num">{v}</td><td style={{ fontSize: v, fontFamily: k.includes("heading") ? "var(--yds-font-family-display)" : undefined }}>Saudade de quando a internet era da gente</td></tr>)}</tbody>
          </Table>
        </TabPanel>
        <TabPanel value="espaco">
          <Table caption="Espaços">
            <thead><tr><th scope="col">Token</th><th scope="col" className="yds-num">Valor</th><th scope="col">Visual</th></tr></thead>
            <tbody>{spaces.map(([k, v]) => <tr key={k}><td><code className="v-code-inline">--yds-{k.replace(/\./g, "-")}</code></td><td className="yds-num">{v}</td><td><span className="v-bar" style={{ width: v }} aria-hidden="true" /></td></tr>)}</tbody>
          </Table>
          <Table caption="Raios">
            <thead><tr><th scope="col">Token</th><th scope="col" className="yds-num">Valor</th><th scope="col">Visual</th></tr></thead>
            <tbody>{radii.map(([k, v]) => <tr key={k}><td><code className="v-code-inline">--yds-{k.replace(/\./g, "-")}</code></td><td className="yds-num">{v}</td><td><span className="v-radius" style={{ borderRadius: v }} aria-hidden="true" /></td></tr>)}</tbody>
          </Table>
        </TabPanel>
      </Tabs>
    </div>
  );
}
