import { createRoot } from "react-dom/client";
import { useEffect, useState, type ReactNode } from "react";
import { YdsProvider, ToastProvider, TooltipProvider, Select, Field, MadeWithYorgute, type YdsLocale } from "../../../packages/react/src/index.js";
import groups from "../.cache/scenes.js";

type Scene = { name: string; render: () => ReactNode };
type Group = { title: string; scenes: Scene[] };

const SOTAQUES = [
  { value: "yorgute", label: "Yorgute" },
  { value: "nebulosa", label: "Nebulosa" },
  { value: "saudade", label: "Saudade" },
  { value: "limpo", label: "Limpo" },
  { value: "madrugada", label: "Madrugada" },
];
const IDIOMAS = [
  { value: "pt-BR", label: "Português" },
  { value: "en", label: "English" },
  { value: "es", label: "Español" },
];

const read = (k: string, fallback: string) => { try { return localStorage.getItem(k) ?? fallback; } catch { return fallback; } };
const save = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };
const slug = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function App() {
  const [sotaque, setSotaque] = useState(() => read("yds-sotaque", "yorgute"));
  const [locale, setLocale] = useState(() => read("yds-locale", "pt-BR") as YdsLocale);

  useEffect(() => { document.documentElement.dataset.sotaque = sotaque; save("yds-sotaque", sotaque); }, [sotaque]);
  useEffect(() => { document.documentElement.lang = locale; save("yds-locale", locale); }, [locale]);

  const all = (groups as Group[]).flatMap((g) => g.scenes.map((s) => ({ group: g.title, ...s })));

  return (
    <YdsProvider locale={locale}>
      <TooltipProvider>
        <ToastProvider>
          <header className="v-header">
            <div className="v-brand">
              <strong>Yorgute DS</strong>
              <span>Vitrine · 88 componentes · 5 sotaques · 3 idiomas · ⌘K abre a paleta</span>
            </div>
            <div className="v-controls">
              <Field label="Sotaque"><Select value={sotaque} onChange={(e) => setSotaque(e.target.value)} options={SOTAQUES} /></Field>
              <Field label="Idioma"><Select value={locale} onChange={(e) => setLocale(e.target.value as YdsLocale)} options={IDIOMAS} /></Field>
            </div>
          </header>
          <div className="v-layout">
            <nav className="v-nav" aria-label="Cenas">
              {(groups as Group[]).map((g) => (
                <div key={g.title} className="v-nav__group">
                  <p className="v-nav__title">{g.title}</p>
                  {g.scenes.map((s) => <a key={s.name} href={`#${slug(`${g.title}-${s.name}`)}`}>{s.name}</a>)}
                </div>
              ))}
            </nav>
            <main className="v-main">
              {all.map((s) => (
                <section key={`${s.group}-${s.name}`} id={slug(`${s.group}-${s.name}`)} className="v-scene">
                  <h2><span>{s.group}</span> {s.name}</h2>
                  <div className="v-stage">{s.render()}</div>
                </section>
              ))}
              <footer className="v-footer"><MadeWithYorgute /></footer>
            </main>
          </div>
        </ToastProvider>
      </TooltipProvider>
    </YdsProvider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
