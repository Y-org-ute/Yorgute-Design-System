import { createRoot } from "react-dom/client";
import { useEffect, useMemo, useState } from "react";
import {
  YdsProvider, ToastProvider, TooltipProvider, AppShell, Header, NavList, Select, Button, Kbd, Drawer, Footer, CommandPalette, Icon, Link, EmptyState,
  type YdsLocale, type Command,
} from "../../../packages/react/src/index.js";
import { MagnifyingGlassIcon, ListIcon, HouseIcon, SquaresFourIcon, SwatchesIcon, PaletteIcon, FlaskIcon, GithubLogoIcon } from "@phosphor-icons/react";
import { DOCS, REPO, useRoute, read, save, firstSentence, startViewTransition } from "./lib/site.js";
import { CATEGORIES, FORMERLY } from "./lib/categories.js";
import { Home } from "./pages/Home.js";
import { Index } from "./pages/Index.js";
import { ComponentPage } from "./pages/ComponentPage.js";
import { Fundamentos } from "./pages/Fundamentos.js";
import { Sotaque } from "./pages/Sotaque.js";
import { Playground } from "./pages/Playground.js";

const BUILTIN = [
  { value: "yorgute", label: "Yorgute" },
  { value: "limpo", label: "Limpo" },
  { value: "saudade", label: "Saudade" },
  { value: "madrugada", label: "Madrugada" },
  { value: "nebulosa", label: "Nebulosa" },
];
const IDIOMAS = [
  { value: "pt-BR", label: "Português" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
];
const PAGES = [
  { href: "#inicio", label: "Início", icon: <HouseIcon /> },
  { href: "#componentes", label: "Componentes", icon: <SquaresFourIcon /> },
  { href: "#fundamentos", label: "Fundamentos", icon: <SwatchesIcon /> },
  { href: "#sotaque", label: "Crie seu sotaque", icon: <PaletteIcon /> },
  { href: "#playground", label: "Playground", icon: <FlaskIcon /> },
];

function applyCustom(name: string, css: string) {
  let tag = document.getElementById("yds-custom-sotaque");
  if (!tag) { tag = document.createElement("style"); tag.id = "yds-custom-sotaque"; document.head.appendChild(tag); }
  tag.textContent = css;
  save("yds-custom", JSON.stringify({ name, css }));
}

function App() {
  const route = useRoute();
  const [sotaque, setSotaque] = useState(() => read("yds-sotaque", "yorgute"));
  const [locale, setLocale] = useState(() => read("yds-locale", "pt-BR") as YdsLocale);
  const [custom, setCustom] = useState<{ name: string; css: string } | null>(() => { try { return JSON.parse(read("yds-custom", "null")); } catch { return null; } });
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => { if (custom) applyCustom(custom.name, custom.css); }, [custom]);
  useEffect(() => { document.documentElement.dataset.sotaque = sotaque; save("yds-sotaque", sotaque); }, [sotaque]);
  useEffect(() => { document.documentElement.lang = locale; save("yds-locale", locale); }, [locale]);

  const page = route.startsWith("c-") ? DOCS.find((d) => `c-${d.slug}` === route) : undefined;
  useEffect(() => {
    setMenu(false);
    const title = page ? page.name : PAGES.find((p) => p.href === `#${route}`)?.label;
    document.title = `${title ? `${title} · ` : ""}Yorgute DS`;
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => document.getElementById("v-h1")?.focus({ preventScroll: true }));
  }, [route, page]);

  const commands: Command[] = useMemo(() => [
    ...PAGES.map((p) => ({ id: p.href, label: p.label, group: "Páginas", icon: p.icon, onSelect: () => { location.hash = p.href; } })),
    ...CATEGORIES.flatMap((c) => c.items.map((n) => {
      const d = DOCS.find((x) => x.name === n)!;
      return { id: n, label: n, group: c.title, keywords: [...(FORMERLY[n] ?? []), firstSentence(d.description)], onSelect: () => { location.hash = `#c-${d.slug}`; } };
    })),
  ], []);

  const sotaques = custom ? [...BUILTIN, { value: custom.name, label: `${custom.name} (seu)` }] : BUILTIN;
  const nav = (
    <div className="v-side">
      <NavList label="Páginas" items={PAGES.map((p) => ({ ...p, current: `#${route || "inicio"}` === p.href }))} />
      {CATEGORIES.map((c) => (
        <NavList key={c.id} label={c.title} title={c.title} items={c.items.map((n) => { const d = DOCS.find((x) => x.name === n)!; return { href: `#c-${d.slug}`, label: n, current: page?.name === n }; })} />
      ))}
    </div>
  );

  let content;
  if (!route || route === "inicio") content = <Home sotaque={sotaque} setSotaque={setSotaque} />;
  else if (route === "componentes") content = <Index />;
  else if (route === "fundamentos") content = <Fundamentos />;
  else if (route === "sotaque") content = <Sotaque onApply={(name, css) => { setCustom({ name, css }); applyCustom(name, css); setSotaque(name); }} />;
  else if (route === "playground") content = <Playground />;
  else if (page) content = <ComponentPage key={page.name} page={page} />;
  else content = <EmptyState title="Essa página não existe" description="Pode ter mudado de nome." actions={<Button href="#componentes">Ver os componentes</Button>} />;

  return (
    <YdsProvider locale={locale}>
      <TooltipProvider>
        <ToastProvider>
          <AppShell
            mainId="conteudo"
            className="v-shell"
            header={
              <Header
                logo={<a href="#inicio" className="v-logo"><strong>Yorgute DS</strong><span>Vitrine</span></a>}
                actions={
                  <div className="v-actions">
                    <Button variant="neutral" className="v-search" onClick={() => setPalette(true)} startIcon={<MagnifyingGlassIcon />} aria-keyshortcuts="Meta+K Control+K">
                      <span className="v-search__label">Buscar</span> <Kbd keys={["⌘", "K"]} />
                    </Button>
                    <Select aria-label="Sotaque" value={sotaque} onChange={(e) => startViewTransition(() => setSotaque(e.target.value))} options={sotaques} />
                    <Select aria-label="Idioma dos componentes" value={locale} onChange={(e) => setLocale(e.target.value as YdsLocale)} options={IDIOMAS} />
                    <Button variant="ghost" href={REPO} aria-label="Repositório no GitHub" startIcon={<GithubLogoIcon />} className="v-gh" />
                    <Button variant="ghost" className="v-menu-btn" aria-label="Abrir o menu" startIcon={<ListIcon />} onClick={() => setMenu(true)} />
                  </div>
                }
              />
            }
            nav={nav}
          >
            {content}
            <Footer
              className="v-footer"
              brand={<><strong>Yorgute DS</strong><span>O design system do Yorgute, aberto pra qualquer produto. MIT.</span></>}
              columns={[
                { title: "Vitrine", links: PAGES.map((p) => ({ label: p.label, href: p.href })) },
                { title: "Projeto", links: [{ label: "GitHub", href: REPO }, { label: "Yorgute", href: "https://yorgute.com" }] },
              ]}
              bottom={<>Ícones: <Link href="https://phosphoricons.com" external>Phosphor</Link> · Comportamento: <Link href="https://base-ui.com" external>Base UI</Link></>}
              madeWith
            />
          </AppShell>
          <Drawer open={menu} onOpenChange={setMenu} side="left" title="Menu">{nav}</Drawer>
          <CommandPalette commands={commands} open={palette} onOpenChange={setPalette} placeholder="Buscar componente ou página" />
        </ToastProvider>
      </TooltipProvider>
    </YdsProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
