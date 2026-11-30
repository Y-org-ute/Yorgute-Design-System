/**
 * Cenas do Button pra Vitrine (o "Storybook" do Yorgute DS).
 * Cada cena é um estado real que a doc, a prévia e o teste visual mostram.
 */
import type { ReactNode } from "react";
import { Button, type ButtonVariant } from "./Button.js";

const Heart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6Z" />
  </svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
const Close = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export type Scene = { name: string; render: () => ReactNode };

const variants: { v: ButtonVariant; label: string }[] = [
  { v: "primary", label: "Postar" },
  { v: "accent", label: "Ocupar espaço" },
  { v: "neutral", label: "Mandar mensagem" },
  { v: "danger", label: "Sair do espaço" },
  { v: "success", label: "Aceitar amizade" },
  { v: "ghost", label: "Agora não" },
];

export const scenes: Scene[] = [
  { name: "Variantes", render: () => <>{variants.map(({ v, label }) => <Button key={v} variant={v}>{label}</Button>)}</> },
  {
    name: "Com ícone",
    render: () => (
      <>
        <Button startIcon={<Heart />}>Curtir</Button>
        <Button variant="accent" endIcon={<Arrow />}>Continuar</Button>
        <Button variant="ghost" aria-label="Fechar" startIcon={<Close />} />
      </>
    ),
  },
  {
    name: "Tamanhos",
    render: () => (
      <>
        <Button size="md">Médio · 32</Button>
        <Button size="lg">Grande · 44</Button>
      </>
    ),
  },
  {
    name: "Estados",
    render: () => (
      <>
        <Button loading>Enviando</Button>
        <Button disabled>Indisponível</Button>
        <Button href="/espacos" variant="neutral" endIcon={<Arrow />}>Ver espaços</Button>
      </>
    ),
  },
];

export default { title: "Button", scenes };
