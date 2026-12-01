import { createRoot } from "react-dom/client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  YdsProvider, ToastProvider, TooltipProvider, AppShell, Header, NavList, Button, Drawer, Footer, CommandPalette, Link, EmptyState,
  SearchInput, ScrollArea, Accordion, AccordionItem, Menu, MenuItem, MenuGroup, Breadcrumbs, Icon, Kbd, ToggleGroup, Toggle, SegmentedControl,
  type YdsLocale, type Command,
} from "../../../packages/react/src/index.js";
import {
  ListIcon, HouseIcon, SquaresFourIcon, SwatchesIcon, PaletteIcon, FlaskIcon, GithubLogoIcon, TranslateIcon, CheckIcon, ArrowUpIcon,
  CursorClickIcon, TextboxIcon, BellIcon, ImageIcon, CompassIcon, StackIcon, LayoutIcon, UsersThreeIcon,
} from "@phosphor-icons/react";
import { DOCS, REPO, useRoute, read, save, firstSentence, startViewTransition } from "./lib/site.js";
import { CATEGORIES, FORMERLY, categoryOf } from "./lib/categories.js";
import { Home } from "./pages/Home.js";
import { Index } from "./pages/Index.js";
import { ComponentPage } from "./pages/ComponentPage.js";
import { Fundamentos } from "./pages/Fundamentos.js";
import { Tema } from "./pages/Tema.js";

const BUILTIN = [
  { value: "yorgute", label: "Yorgute" },
  { value: "limpo", label: "Limpo" },
  { value: "saudade", label: "Saudade" },
  { value: "madrugada", label: "Madrugada" },
  { value: "nebulosa", label: "Nebulosa" },
];
const IDIOMAS: { value: YdsLocale; label: string }[] = [
  { value: "pt-BR", label: "Português" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
];
const PAGES = [
  { href: "#inicio", label: "Início", icon: <HouseIcon /> },
  { href: "#componentes", label: "Componentes", icon: <SquaresFourIcon /> },
  { href: "#fundamentos", label: "Fundamentos", icon: <SwatchesIcon /> },
  { href: "#tema", label: "Crie seu tema", icon: <PaletteIcon /> },
  { href: "#playground", label: "Playground", icon: <FlaskIcon /> },
];
/* um ícone por categoria, no mesmo estilo dos de cima */
const CAT_ICON: Record<string, ReactNode> = {
  acoes: <CursorClickIcon />, formularios: <TextboxIcon />, feedback: <BellIcon />, conteudo: <ImageIcon />,
  navegacao: <CompassIcon />, sobreposicao: <StackIcon />, estrutura: <LayoutIcon />, social: <UsersThreeIcon />,
};
const NPM = "https://www.npmjs.com/package/@yorgute/ds";

function applyCustom(name: string, css: string) {
  let tag = document.getElementById("yds-custom-tema");
  if (!tag) { tag = document.createElement("style"); tag.id = "yds-custom-tema"; document.head.appendChild(tag); }
  tag.textContent = css;
  save("yds-custom", JSON.stringify({ name, css }));
}

/* busca sem acento e sem caixa, pelo nome e pelos nomes antigos */
const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const matches = (name: string, q: string) => {
  const n = norm(q.trim());
  return !n || norm(name).includes(n) || (FORMERLY[name] ?? []).some((f) => norm(f).includes(n));
};

/* A sidebar do hub antigo: caixa fixa, busca no topo e as categorias que abrem e fecham. */
function Sidebar({ route, onNavigate, onOpenPalette, inDrawer = false, extra }: { route: string; onNavigate?: () => void; onOpenPalette: () => void; inDrawer?: boolean; extra?: ReactNode }) {
  const current = route.startsWith("c-") ? DOCS.find((d) => `c-${d.slug}` === route) : undefined;
  const currentCat = current ? categoryOf(current.name)?.id : undefined;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string[]>(() => (currentCat ? [currentCat] : []));
  const side = useRef<HTMLDivElement>(null);
  // Ao entrar num componente de outro grupo: fecha os outros, abre só o dele e rola o menu até o topo do grupo.
  useEffect(() => {
    if (!currentCat) return;
    setOpen([currentCat]);
    const t = window.setTimeout(() => {
      const root = side.current;
      const vp = root?.querySelector<HTMLElement>(".yds-scroll__viewport");
      const item = root?.querySelector<HTMLElement>(`[data-cat="${currentCat}"]`);
      if (!vp || !item) return;
      const top = item.getBoundingClientRect().top - vp.getBoundingClientRect().top + vp.scrollTop;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      vp.scrollTo({ top: Math.max(0, top - 8), behavior: reduce ? "auto" : "smooth" });
    }, 260); // depois da sanfona terminar de fechar e abrir
    return () => window.clearTimeout(t);
  }, [currentCat]);

  const link = (name: string) => {
    const d = DOCS.find((x) => x.name === name)!;
    return { href: `#c-${d.slug}`, label: name, current: current?.name === name };
  };
  const results = query.trim() ? CATEGORIES.flatMap((c) => c.items.filter((n) => matches(n, query))) : [];

  return (
    <div ref={side} className={inDrawer ? "v-side v-side--drawer" : "v-side"} onClick={(e) => { if ((e.target as HTMLElement).closest("a")) onNavigate?.(); }}>
      <div className="v-side__search" role="search">
        <SearchInput
          aria-label="Buscar componente"
          placeholder="Buscar"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onSearch={() => { if (results[0]) { location.hash = link(results[0]).href; setQuery(""); onNavigate?.(); } }}
        />
        {inDrawer ? null : (
          <button type="button" className="v-side__palette" onClick={onOpenPalette} aria-keyshortcuts="Meta+K Control+K">
            <span className="yds-visually-hidden">Abrir a busca completa</span>
            <Kbd keys={["⌘", "K"]} />
          </button>
        )}
      </div>
      {extra}
      <ScrollArea className="v-side__scroll" label="Navegação da Vitrine">
        <div className="v-side__inner">
          {query.trim() ? (
            results.length ? (
              <NavList label="Resultados da busca" title={`${results.length} ${results.length === 1 ? "resultado" : "resultados"}`} items={results.map(link)} />
            ) : (
              <p className="v-side__empty">Nada com “{query}”. Tente o nome antigo do componente ou abra a busca completa.</p>
            )
          ) : (
            <>
              <NavList label="Páginas da Vitrine" title="Comece" items={PAGES.map((p) => ({ ...p, current: `#${route || "inicio"}` === p.href }))} />
              <div className="v-side__group">
                <p className="v-side__title" id="v-side-comp">Componentes</p>
                <Accordion className="v-side__cats" multiple value={open} onValueChange={(v) => setOpen(v as string[])} aria-labelledby="v-side-comp">
                  {CATEGORIES.map((c) => (
                    <AccordionItem
                      key={c.id}
                      value={c.id}
                      data-cat={c.id}
                      headingLevel={2}
                      title={<span className="v-side__cat"><Icon size="sm">{CAT_ICON[c.id]}</Icon>{c.title}<span className="v-side__count">{c.items.length}</span></span>}
                    >
                      <NavList label={c.title} items={c.items.map(link)} />
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

/* A barra que gruda no topo do miolo quando o título da página sobe: trilha e voltar ao topo. */
function SubBar({ trail }: { trail: { label: string; href?: string }[] }) {
  // Aparece só depois que o título da página passa por baixo do header (ou depois de 240px, se não tiver título).
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const h1 = document.getElementById("v-h1");
      const headerH = document.querySelector(".v-header")?.getBoundingClientRect().height ?? 64;
      setStuck(h1 ? h1.getBoundingClientRect().bottom < headerH : window.scrollY > 240);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("hashchange", onScroll); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className="v-subbar" data-stuck={stuck || undefined} aria-hidden={!stuck} inert={!stuck}>
      <div className="v-subbar__bar">
        <Breadcrumbs items={trail} aria-label="Trilha da página, na barra fixa" />
        <Button variant="ghost" startIcon={<ArrowUpIcon />} onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); document.getElementById("v-h1")?.focus({ preventScroll: true }); }}>
          Topo
        </Button>
      </div>
    </div>
  );
}

function App() {
  const route = useRoute();
  const [tema, setTema] = useState(() => read("yds-tema", "yorgute"));
  const [locale, setLocale] = useState(() => read("yds-locale", "pt-BR") as YdsLocale);
  const [custom, setCustom] = useState<{ name: string; css: string } | null>(() => { try { return JSON.parse(read("yds-custom", "null")); } catch { return null; } });
  const [palette, setPalette] = useState(false);
  const [menu, setMenu] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => { if (custom) applyCustom(custom.name, custom.css); }, [custom]);
  useEffect(() => { document.documentElement.dataset.tema = tema; save("yds-tema", tema); }, [tema]);
  useEffect(() => { document.documentElement.lang = locale; save("yds-locale", locale); }, [locale]);
  /* a altura do header vira variável: a sidebar e a barra do miolo grudam logo abaixo dele */
  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => document.documentElement.style.setProperty("--v-header-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const page = route.startsWith("c-") ? DOCS.find((d) => `c-${d.slug}` === route) : undefined;
  const pageLabel = page ? page.name : PAGES.find((p) => p.href === `#${route || "inicio"}`)?.label;
  useEffect(() => {
    setMenu(false);
    document.title = `${pageLabel ? `${pageLabel} · ` : ""}Yorgute DS`;
    window.scrollTo({ top: 0 });
    requestAnimationFrame(() => document.getElementById("v-h1")?.focus({ preventScroll: true }));
  }, [route, pageLabel]);

  const commands: Command[] = useMemo(() => [
    ...PAGES.map((p) => ({ id: p.href, label: p.label, group: "Páginas", icon: p.icon, onSelect: () => { location.hash = p.href; } })),
    ...CATEGORIES.flatMap((c) => c.items.map((n) => {
      const d = DOCS.find((x) => x.name === n)!;
      return { id: n, label: n, group: c.title, keywords: [...(FORMERLY[n] ?? []), firstSentence(d.description)], onSelect: () => { location.hash = `#c-${d.slug}`; } };
    })),
  ], []);

  const temas = custom ? [...BUILTIN, { value: custom.name, label: `${custom.name} (seu)` }] : BUILTIN;
  const temaLabel = temas.find((t) => t.value === tema)?.label ?? tema;
  const idiomaLabel = IDIOMAS.find((i) => i.value === locale)?.label ?? locale;
  const cat = page ? categoryOf(page.name) : undefined;
  const trail = page
    ? [{ label: "Componentes", href: "#componentes" }, { label: cat?.title ?? "" , href: "#componentes" }, { label: page.name }]
    : [{ label: "Vitrine", href: "#inicio" }, { label: pageLabel ?? "Página" }];

  let content;
  if (!route || route === "inicio") content = <Home tema={tema} setTema={setTema} />;
  else if (route === "componentes") content = <Index />;
  else if (route === "fundamentos") content = <Fundamentos />;
  else if (route === "tema") content = <Tema onApply={(name, css) => { setCustom({ name, css }); applyCustom(name, css); setTema(name); }} />;
  else if (route === "playground") content = (
    <EmptyState
      size="md"
      media={<Icon size="lg"><FlaskIcon weight="duotone" /></Icon>}
      title="Playground em breve"
      description="Aqui vai dar pra montar uma tela com os componentes e mexer nas props ao vivo. Enquanto isso, cada página de componente tem exemplos pra testar nos 5 temas e copiar."
      actions={<Button href="#componentes">Ver os componentes</Button>}
    />
  );
  else if (page) content = <ComponentPage key={page.name} page={page} />;
  else content = <EmptyState title="Essa página não existe" description="Pode ter mudado de nome." actions={<Button href="#componentes">Ver os componentes</Button>} />;

  const sidebar = <Sidebar route={route} onOpenPalette={() => setPalette(true)} />;

  return (
    <YdsProvider locale={locale}>
      <TooltipProvider>
        <ToastProvider>
          <AppShell
            mainId="conteudo"
            className="v-shell"
            header={
              <div ref={headerRef} className="v-header">
                <Header
                  logo={
                    <a href="#inicio" className="v-logo"><span className="v-wordmark" role="img" aria-label="Yorgute" /><span className="v-logo__sub">design system</span></a>
                  }
                  actions={
                    <div className="v-actions">
                      <Menu
                        align="end"
                        trigger={<Button variant="neutral" className="v-pick v-desk" startIcon={<PaletteIcon />} aria-label={`Tema: ${temaLabel}`}><span className="v-pick__label">{temaLabel}</span></Button>}
                      >
                        <MenuGroup label="Tema">
                          {temas.map((t) => (
                            <MenuItem key={t.value} icon={<span className="v-dots" data-tema={t.value} aria-hidden="true"><i /><i /><i /></span>} onClick={() => startViewTransition(() => setTema(t.value))}>
                              {t.label}{t.value === tema ? <span className="v-check"><Icon size="sm" label="atual"><CheckIcon /></Icon></span> : null}
                            </MenuItem>
                          ))}
                        </MenuGroup>
                      </Menu>
                      <Menu
                        align="end"
                        trigger={<Button variant="neutral" className="v-pick v-desk" startIcon={<TranslateIcon />} aria-label={`Idioma dos componentes: ${idiomaLabel}`}><span className="v-pick__label">{idiomaLabel}</span></Button>}
                      >
                        <MenuGroup label="Idioma dos componentes">
                          {IDIOMAS.map((i) => (
                            <MenuItem key={i.value} onClick={() => setLocale(i.value)}>
                              {i.label}{i.value === locale ? <span className="v-check"><Icon size="sm" label="atual"><CheckIcon /></Icon></span> : null}
                            </MenuItem>
                          ))}
                        </MenuGroup>
                      </Menu>
                      <Button variant="ghost" href={REPO} aria-label="Código no GitHub" startIcon={<GithubLogoIcon />} className="v-gh" />
                      <Button variant="ghost" className="v-menu-btn" aria-label="Abrir o menu" startIcon={<ListIcon />} onClick={() => setMenu(true)} />
                    </div>
                  }
                />
              </div>
            }
            nav={sidebar}
            footer={
              <Footer
                className="v-footer"
                brand={<><span className="v-footer__logo"><span className="v-wordmark" role="img" aria-label="Yorgute" /><span className="v-logo__sub">design system</span></span><span>O design system do Yorgute, aberto pra qualquer produto. Brasileiro, pt-BR primeiro e pronto pra IA.</span><code className="v-footer__cmd">npm i @yorgute/ds</code></>}
                columns={[
                  { title: "Comece", links: PAGES.map((p) => ({ label: p.label, href: p.href })) },
                  { title: "O pacote", links: [
                    { label: "@yorgute/ds no npm", href: NPM },
                    { label: "@yorgute/tokens no npm", href: "https://www.npmjs.com/package/@yorgute/tokens" },
                    { label: "Código no GitHub", href: REPO },
                    { label: "Novidades", href: `${REPO}/blob/main/packages/react/CHANGELOG.md` },
                    { label: "Roadmap", href: `${REPO}/blob/main/ROADMAP.md` },
                    { label: "Como contribuir", href: `${REPO}/blob/main/CONTRIBUTING.md` },
                  ] },
                  { title: "Yorgute", links: [
                    { label: "yorgute.com", href: "https://yorgute.com" },
                    { label: "A Nat no Yorgute", href: "https://yorgute.com/@nat" },
                    { label: "O case do Yorgute", href: "https://kawe.ski/projetos/yorgute/" },
                    { label: "As versões do DS", href: "https://kawe.ski/projetos/yorgute/sistema/" },
                    { label: "kawe.ski", href: "https://kawe.ski" },
                  ] },
                ]}
                bottom={<>Licença MIT · feito por <Link href="https://kawe.ski">Natasha Kaweski</Link> em Belo Horizonte · ícones <Link href="https://phosphoricons.com">Phosphor</Link> · comportamento <Link href="https://base-ui.com">Base UI</Link></>}
                madeWith
              />
            }
          >
            <SubBar trail={trail} />
            {content}
          </AppShell>
          <Drawer open={menu} onOpenChange={setMenu} side="right" title="Menu">
            <Sidebar
              inDrawer
              route={route}
              onNavigate={() => setMenu(false)}
              onOpenPalette={() => { setMenu(false); setPalette(true); }}
              extra={
                <div className="v-prefs">
                  <div className="v-prefs__row">
                    <p className="v-side__title" id="v-prefs-tema">Tema</p>
                    <ToggleGroup aria-label="Tema" className="v-prefs__temas" value={[tema]} onValueChange={(v) => { if (v[0]) { const t = v[0]; startViewTransition(() => setTema(t)); } }}>
                      {temas.map((t) => (
                        <Toggle key={t.value} value={t.value} icon={<span className="v-dots" data-tema={t.value} aria-hidden="true"><i /><i /><i /></span>}>{t.label}</Toggle>
                      ))}
                    </ToggleGroup>
                  </div>
                  <div className="v-prefs__row">
                    <p className="v-side__title">Idioma dos componentes</p>
                    <SegmentedControl label="Idioma dos componentes" value={locale} onValueChange={(v) => setLocale(v as YdsLocale)} options={IDIOMAS.map((i) => ({ value: i.value, label: i.label }))} />
                  </div>
                  <Button variant="neutral" href={REPO} startIcon={<GithubLogoIcon />}>Código no GitHub</Button>
                </div>
              }
            />
          </Drawer>
          <CommandPalette commands={commands} open={palette} onOpenChange={setPalette} placeholder="Buscar componente ou página" />
        </ToastProvider>
      </TooltipProvider>
    </YdsProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
