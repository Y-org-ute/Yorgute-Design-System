import { useMemo, useState, type CSSProperties } from "react";
import {
  Heading, Field, TextInput, ColorPicker, SegmentedControl, Button, Stack, Alert, Card, Tag, Switch, ProgressBar, Badge, Icon, Tabs, TabList, Tab, TabPanel,
  Table, StatusLabel, UserIdentity, ReactionBar, Checkbox, useToast,
} from "../../../../packages/react/src/index.js";
import { BellSimpleIcon, CheckCircleIcon } from "@phosphor-icons/react";
import { generate, toCss, toDtcg, type Scheme } from "../lib/gerador.js";
import { Code, startViewTransition } from "../lib/site.js";

const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "minha-marca";

export function Sotaque({ onApply }: { onApply: (name: string, css: string) => void }) {
  const toast = useToast();
  const [name, setName] = useState("minha-marca");
  const [primary, setPrimary] = useState("#0f766e");
  const [accent, setAccent] = useState("#f59e0b");
  const [scheme, setScheme] = useState<Scheme>("light");
  const slug = slugify(name);
  const out = useMemo(() => generate(primary, accent, scheme), [primary, accent, scheme]);
  const css = toCss(slug, out.roles, scheme);
  const dtcg = toDtcg(slug, out.roles, scheme, `Sotaque ${name}, gerado a partir de ${primary} e ${accent}.`);
  const passed = out.results.filter((r) => r.pass).length;
  const style = { colorScheme: scheme, ...Object.fromEntries(Object.entries(out.roles).map(([k, v]) => [`--yds-${k.replace(/\./g, "-")}`, v])) } as CSSProperties;

  return (
    <div className="v-page">
      <Heading level={1} size="display" tabIndex={-1} id="v-h1">Crie seu sotaque</Heading>
      <p className="v-lede">Escolha duas cores da sua marca. O Yorgute DS monta os 30 papéis de cor e ajusta cada um até passar nos mesmos 30 pares de contraste que o build exige. Nada sai daqui sem acessibilidade.</p>

      <div className="v-maker">
        <div className="v-maker__form">
          <Field label="Nome do sotaque" description={`Vai virar data-sotaque="${slug}".`}><TextInput value={name} onChange={(e) => setName(e.target.value)} /></Field>
          <ColorPicker label="Cor principal" value={primary} onValueChange={setPrimary} description="Botão principal, seleção, marca." />
          <ColorPicker label="Cor de destaque" value={accent} onValueChange={setAccent} description="Chamadas, selos, o amarelinho do Yorgute." />
          <SegmentedControl label="Fundo" showLabel value={scheme} onValueChange={(v) => setScheme(v as Scheme)} options={[{ value: "light", label: "Claro" }, { value: "dark", label: "Escuro" }]} />
          <div className="v-maker__score" role="status">
            <StatusLabel status={passed === out.results.length ? "success" : "danger"} dot>{passed} de {out.results.length} pares de contraste passam</StatusLabel>
            {out.adjusted.length ? <p className="v-muted">Ajustei {out.adjusted.length} papel(éis) pra passar: {out.adjusted.map((k) => k.replace("color.", "")).join(", ")}.</p> : <p className="v-muted">Suas cores passaram de primeira.</p>}
          </div>
          <Button variant="accent" onClick={() => { startViewTransition(() => onApply(slug, css)); toast.show({ title: `A Vitrine agora fala ${slug}`, description: "Volte pro Yorgute no seletor de sotaque, lá em cima.", status: "success" }); }}>Usar na Vitrine inteira</Button>
        </div>

        <div className="v-maker__preview yds-theme" style={style} aria-label="Prévia do sotaque" role="group">
          <Stack gap={16}>
            <Stack direction="horizontal" justify="between" align="center">
              <UserIdentity handle="ana" name="Ana Souza" meta="há 12 min" />
              <Badge count={3} label="3 avisos"><Icon size="lg"><BellSimpleIcon /></Icon></Badge>
            </Stack>
            <Alert status="info" title="Seu espaço fica público amanhã">Quem não tem conta vai poder ver o nome.</Alert>
            <Field label="Nome do espaço"><TextInput defaultValue="Surf BH" /></Field>
            <Stack direction="horizontal" gap={8} wrap>
              <Button>Publicar</Button><Button variant="accent">Participar</Button><Button variant="neutral">Convidar</Button><Button variant="danger">Sair</Button>
            </Stack>
            <Card title="Clube do livro" eyebrow="Livros · 42 membros" tone="highlight" as="div">Um livro por mês, conversa no fim.</Card>
            <Stack direction="horizontal" gap={8} wrap><Tag tone="primary">Novo</Tag><Tag tone="accent" shape="flag">Destaque</Tag><Tag tone="success">Aberto</Tag></Stack>
            <Switch defaultChecked>Amizades veem meus recados</Switch>
            <Checkbox defaultChecked>Aparecer na busca</Checkbox>
            <ProgressBar value={60} label="Enviando foto" showValue />
            <ReactionBar likes={24} replies={5} liked onToggleLike={() => {}} onReply={() => {}} />
          </Stack>
        </div>
      </div>

      <Heading level={2}>Os 30 papéis</Heading>
      <ul className="v-roles">
        {Object.entries(out.roles).sort().map(([k, v]) => (
          <li key={k} className={out.adjusted.includes(k) ? "v-roles--adjusted" : undefined}>
            <span className="v-swatch v-swatch--lg" style={{ background: v }} aria-hidden="true" />
            <span><code className="v-code-inline">{k.replace("color.", "")}</code><br /><code className="v-type">{v}</code>{out.adjusted.includes(k) ? <> · <span className="v-muted">ajustado</span></> : null}</span>
          </li>
        ))}
      </ul>

      <Heading level={2}>Levar pro seu projeto</Heading>
      <Tabs defaultValue="css">
        <TabList aria-label="Formato"><Tab value="css">CSS</Tab><Tab value="dtcg">DTCG (JSON)</Tab><Tab value="contraste">Contraste</Tab></TabList>
        <TabPanel value="css"><Code code={css} label={`${slug}.css`} /></TabPanel>
        <TabPanel value="dtcg">
          <p className="v-muted">Salve como <code className="v-code-inline">sotaques/{slug}.tokens.json</code> e rode <code className="v-code-inline">npm run tokens</code>: o build confere o contraste de novo.</p>
          <Code code={dtcg} label={`${slug}.tokens.json`} />
        </TabPanel>
        <TabPanel value="contraste">
          <Table caption={`Contraste do sotaque ${slug}`} captionHidden>
            <thead><tr><th scope="col">Par</th><th scope="col" className="yds-num">Contraste</th><th scope="col">Resultado</th></tr></thead>
            <tbody>{out.results.map((r) => <tr key={r.label}><td>{r.label}</td><td className="yds-num">{r.ratio.toFixed(2).replace(".", ",")}:1</td><td><StatusLabel status={r.pass ? "success" : "danger"} dot>{r.pass ? `passa (mín. ${String(r.min).replace(".", ",")})` : "não passa"}</StatusLabel></td></tr>)}</tbody>
          </Table>
        </TabPanel>
      </Tabs>
      <p className="v-muted"><Icon size="sm"><CheckCircleIcon /></Icon> Mesmo critério do build: <code className="v-code-inline">packages/tokens/src/pairs.json</code>.</p>
    </div>
  );
}
