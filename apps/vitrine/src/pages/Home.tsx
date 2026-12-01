import { useState } from "react";
import {
  Heading, Button, Stack, Card, Tag, UserIdentity, SocialText, ReactionBar, RelativeTime, Switch, SegmentedControl, ProgressBar, Badge, Icon, Avatar, LiveIndicator, Alert, MadeWithYorgute, Link,
} from "../../../../packages/react/src/index.js";
import { ArrowRightIcon, PaletteIcon, BellSimpleIcon, RobotIcon, GlobeIcon, CheckCircleIcon, PackageIcon, GitBranchIcon } from "@phosphor-icons/react";
import { CATEGORIES } from "../lib/categories.js";
import { DOCS, REPO, Code, firstSentence, startViewTransition } from "../lib/site.js";

/** O selo em HTML puro, pra quem não usa o DS: cores fixas de propósito, porque ali não tem token. */
const SELO_HTML = `<a href="https://ds.yorgute.com" target="_blank" rel="noopener"
  style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border:1px solid #151515;border-radius:999px;background:#fff;color:#151515;font:500 13px/1.4 system-ui,sans-serif;text-decoration:none">
  <span aria-hidden="true" style="width:8px;height:8px;border-radius:50%;background:#fbbf0e"></span>
  Feito com <strong>Yorgute DS</strong>
</a>`;

const TEMAS = [
  { id: "yorgute", label: "Yorgute", desc: "lilás, amarelo e contorno preto" },
  { id: "limpo", label: "Limpo", desc: "neutro, ponto de partida" },
  { id: "saudade", label: "Saudade", desc: "azul e rosa" },
  { id: "madrugada", label: "Madrugada", desc: "escuro, alto contraste" },
  { id: "nebulosa", label: "Nebulosa", desc: "escuro, roxo e dourado" },
];

function Showcase() {
  const [liked, setLiked] = useState(true);
  return (
    <div className="v-showcase" aria-label="Exemplo com componentes de verdade" role="group">
      <Card as="div" className="v-showcase__post">
        <Stack gap={12}>
          <Stack direction="horizontal" justify="between" align="center">
            <UserIdentity handle="ana" name="Ana Souza" meta={<RelativeTime date={new Date(Date.now() - 12 * 60000)} />} />
            <Tag tone="accent" shape="flag">Surf BH</Tag>
          </Stack>
          <SocialText text="Aula aberta sábado na Lagoa! Quem topa? @bia @caio #surfbh" mentionHref={(u) => `#c-user-identity`} hashtagHref={() => "#c-composer"} />
          <ReactionBar likes={liked ? 24 : 23} replies={5} liked={liked} onToggleLike={() => setLiked((v) => !v)} onReply={() => {}} />
        </Stack>
      </Card>
      <Card as="div" className="v-showcase__side">
        <Stack gap={16}>
          <Stack direction="horizontal" gap={12} align="center">
            <LiveIndicator status="online"><Avatar name="Bia Lima" /></LiveIndicator>
            <Stack gap={0}><strong>Bia Lima</strong><span className="v-muted">online agora</span></Stack>
            <Badge count={3} label="3 avisos"><Icon size="lg"><BellSimpleIcon /></Icon></Badge>
          </Stack>
          <Switch defaultChecked>Amizades veem meus recados</Switch>
          <SegmentedControl label="Ver espaços como" options={[{ value: "grade", label: "Grade" }, { value: "lista", label: "Lista" }]} fullWidth />
          <ProgressBar value={70} label="Enviando foto" showValue />
        </Stack>
      </Card>
    </div>
  );
}

export function Home({ tema, setTema }: { tema: string; setTema: (s: string) => void }) {
  return (
    <div className="v-home">
      <section className="v-hero">
        <div className="v-hero__text">
          <Heading level={1} size="display" tabIndex={-1} id="v-h1">O design system do Yorgute, aberto pra qualquer produto.</Heading>
          <p className="v-lede">{DOCS.length} componentes acessíveis, pt-BR primeiro e prontos pra IA. Troque o tema e a marca inteira muda junto, sem perder contraste. Licença MIT.</p>
          <Stack direction="horizontal" gap={8} wrap>
            <Button href="#componentes" endIcon={<ArrowRightIcon />}>Ver os componentes</Button>
            <Button href="#tema" variant="accent" startIcon={<PaletteIcon />}>Crie seu tema</Button>
          </Stack>
          <div className="v-temas" role="group" aria-label="Experimente um tema">
            <span className="v-muted">Experimente um tema:</span>
            <div className="v-temas__list">
              {TEMAS.map((s) => (
                <button key={s.id} type="button" className="v-tema-chip" aria-pressed={tema === s.id} onClick={() => startViewTransition(() => setTema(s.id))} data-tema={s.id}>
                  <span className="v-dots" aria-hidden="true"><i /><i /><i /></span>
                  <span>{s.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <Showcase />
      </section>

      <section className="v-stats" aria-label="Em números">
        {[[String(DOCS.length), "componentes"], ["5", "temas"], ["150", "pares de contraste, todos passam"], ["3", "idiomas: pt-BR, en, es"], ["MIT", "pra usar em qualquer produto"]].map(([n, l]) => (
          <div key={l} className="v-stat"><strong>{n}</strong><span>{l}</span></div>
        ))}
      </section>

      <section className="v-band">
        <Heading level={2}>Começar</Heading>
        <div className="v-start">
          <Code label="Instalar" code={`npm i @yorgute/ds @yorgute/tokens @phosphor-icons/react`} />
          <Code label="Usar" code={`import "@yorgute/tokens/tokens.css";\nimport "@yorgute/ds/styles.css";\nimport { ThemeProvider, Button } from "@yorgute/ds";\n\n<ThemeProvider tema="yorgute" locale="pt-BR" global>\n  <Button>Publicar</Button>\n</ThemeProvider>`} />
        </div>
        <div className="v-pkgs">
          <Card as="div" className="v-pkg" eyebrow={<span className="v-pkg__eyebrow"><Icon size="sm"><PackageIcon /></Icon>npm</span>} title="@yorgute/ds" footer={<Link href="https://www.npmjs.com/package/@yorgute/ds">Ver no npm</Link>}>
            <p className="v-pkg__text">Os 88 componentes em React, com o comportamento do Base UI por baixo e os textos em 3 idiomas.</p>
            <code className="v-pkg__cmd">npm i @yorgute/ds</code>
          </Card>
          <Card as="div" className="v-pkg" eyebrow={<span className="v-pkg__eyebrow"><Icon size="sm"><PackageIcon /></Icon>npm</span>} title="@yorgute/tokens" footer={<Link href="https://www.npmjs.com/package/@yorgute/tokens">Ver no npm</Link>}>
            <p className="v-pkg__text">Cores, espaços, tipografia e os 5 temas, em CSS e no formato DTCG. Dá pra usar sem React.</p>
            <code className="v-pkg__cmd">npm i @yorgute/tokens</code>
          </Card>
          <Card as="div" className="v-pkg v-pkg--contribua" eyebrow={<span className="v-pkg__eyebrow"><Icon size="sm"><GitBranchIcon /></Icon>Contribua</span>} title="Rode na sua máquina" footer={<Link href={`${REPO}/blob/main/CONTRIBUTING.md`}>Como contribuir</Link>}>
            <p className="v-pkg__text">Clone o repositório e abra a Vitrine com recarregamento automático. Toda mudança entra por PR.</p>
            <code className="v-pkg__cmd">git clone {REPO}.git{"\n"}npm ci && npm run play</code>
          </Card>
        </div>
      </section>

      <section className="v-band" aria-labelledby="v-selo">
        <Heading level={2} id="v-selo">Mostre que usa</Heading>
        <p className="v-muted v-band__lede">Usou o Yorgute DS? Coloque o selo no rodapé. A licença MIT não obriga, mas é o jeito mais simples de dar crédito e de mais gente chegar no projeto.</p>
        <div className="v-selo">
          <Stack direction="horizontal" gap={16} align="center" wrap>
            <MadeWithYorgute />
            <MadeWithYorgute variant="filled" />
          </Stack>
          <div className="v-start">
            <Code label="Com o DS (React)" code={`import { MadeWithYorgute } from "@yorgute/ds";

<MadeWithYorgute />
<MadeWithYorgute variant="filled" />`} />
            <Code label="Sem o DS (HTML)" code={SELO_HTML} />
          </div>
        </div>
      </section>

      <section className="v-band">
        <Heading level={2}>Por função</Heading>
        <div className="v-grid">
          {CATEGORIES.map((c) => (
            <Card key={c.id} as="div" title={c.title} href={`#componentes`} eyebrow={`${c.items.length} componentes`}>
              <p className="v-muted" style={{ margin: 0 }}>{c.description}</p>
              <p className="v-chips">{c.items.slice(0, 5).join(" · ")}{c.items.length > 5 ? " …" : ""}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="v-band v-why">
        <Heading level={2}>Por que mais um design system</Heading>
        <div className="v-grid">
          <Card as="div" title={<Stack direction="horizontal" gap={8} align="center"><Icon><CheckCircleIcon /></Icon>Contraste garantido no build</Stack>}>Cada tema passa por 30 pares que existem na tela, do texto no hover à borda do campo. Se um falhar, o build falha.</Card>
          <Card as="div" title={<Stack direction="horizontal" gap={8} align="center"><Icon><GlobeIcon /></Icon>pt-BR primeiro</Stack>}>Microcopy, documentação e exemplos nascem em português do Brasil. Inglês e espanhol vêm junto, nenhum texto fixo no componente.</Card>
          <Card as="div" title={<Stack direction="horizontal" gap={8} align="center"><Icon><PaletteIcon /></Icon>Temas com o jeito da sua marca</Stack>}>A mesma interface fala com o jeito da sua marca. Troca com um atributo, até numa área só da página.</Card>
          <Card as="div" title={<Stack direction="horizontal" gap={8} align="center"><Icon><RobotIcon /></Icon>Feito pra IA ler</Stack>}>Cada página tem "Copiar pra IA". O repositório traz <code className="v-code-inline">llms.txt</code> e <code className="v-code-inline">AGENTS.md</code>: a IA usa o componente certo em vez de inventar.</Card>
        </div>
        <Alert status="info" title="Feito com Yorgute DS">Esta Vitrine é montada com os próprios componentes: cabeçalho, menu, busca ⌘K, tabelas e cartões.</Alert>
      </section>

      <section className="v-band">
        <Heading level={2}>Comece por estes</Heading>
        <div className="v-grid">
          {["Button", "Field", "Dialog", "Feed", "CommandPalette", "ThemeProvider"].map((n) => DOCS.find((d) => d.name === n)!).map((d) => (
            <Card key={d.name} as="div" title={d.name} href={`#c-${d.slug}`}><span className="v-muted">{firstSentence(d.description)}</span></Card>
          ))}
        </div>
      </section>
    </div>
  );
}
