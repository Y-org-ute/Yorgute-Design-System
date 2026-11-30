import type { Scene } from "../Button/Button.vitrine.js";
import { EmptyState } from "./EmptyState.js";
import { Skeleton } from "../Skeleton/Skeleton.js";
import { Truncate } from "../Truncate/Truncate.js";
import { Button } from "../Button/Button.js";

const Spaces = () => (<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="6" y="10" width="36" height="28" rx="6" /><path d="M6 18h36M14 26h10M14 31h16" /></svg>);

export const scenes: Scene[] = [
  {
    name: "Vazio e carregando",
    render: () => (
      <div style={{ display: "grid", gap: 16, width: "100%", maxWidth: 320 }}>
        <EmptyState size="sm" media={<Spaces />} title="Comece seu primeiro espaço" description="Junte gente que gosta das mesmas coisas que você." actions={<Button variant="accent">Criar espaço</Button>} />
        <div aria-busy="true" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 12, alignItems: "center" }}>
          <Skeleton shape="circle" />
          <Skeleton lines={2} />
        </div>
        <Skeleton shape="rect" height={96} />
      </div>
    ),
  },
  {
    name: "Texto longo",
    render: () => (
      <div style={{ maxWidth: 320, fontSize: 15, lineHeight: 1.5 }}>
        <Truncate lines={2}>Aqui a gente troca disco, conversa sobre música e marca encontro no centro de BH todo primeiro sábado do mês. Chega mais, traz os seus e conta uma história de cada um.</Truncate>
      </div>
    ),
  },
];
export default { title: "EmptyState", scenes };
