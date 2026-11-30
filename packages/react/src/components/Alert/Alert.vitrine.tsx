import type { Scene } from "../Button/Button.vitrine.js";
import { Alert } from "./Alert.js";
import { Banner } from "../Banner/Banner.js";
import { Button } from "../Button/Button.js";
import { Link } from "../Link/Link.js";
import { InfoIcon, XIcon } from "../../icons/internal.js";

const col = { display: "grid", gap: 12, width: "100%", maxWidth: 320 } as const;

export const scenes: Scene[] = [
  {
    name: "Avisos",
    render: () => (
      <div style={col}>
        <Alert status="info" title="Seu espaço fica público amanhã">Quem não tem conta vai poder ver o nome e a descrição.</Alert>
        <Alert status="success" onDismiss={() => {}}>Recado salvo.</Alert>
        <Alert status="danger" title="Não deu pra enviar" action={<Link href="#">Tentar de novo</Link>}>A conexão caiu no meio do caminho.</Alert>
        <Alert status="neutral">Você está vendo como visitante.</Alert>
        {/* Toast é interativo (aparece com useToast); aqui, o visual parado: */}
        <div className="yds-toast yds-toast--success" style={{ position: "static" }}>
          <div className="yds-toast__content">
            <span className="yds-alert__icon" aria-hidden="true"><InfoIcon /></span>
            <div className="yds-toast__body"><p className="yds-toast__title">Pedido de amizade enviado</p><p className="yds-toast__text">A Bia vai ver no sino.</p><button type="button" className="yds-toast__action">Desfazer</button></div>
            <button type="button" className="yds-alert__close" aria-label="Fechar"><XIcon /></button>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Banner",
    render: () => (
      <div style={col}>
        <Banner title="Dando uma olhadinha?" actions={<><Button>Criar conta</Button><Button variant="ghost">Entrar</Button></>}>
          Crie sua conta pra entrar nos espaços e conversar.
        </Banner>
      </div>
    ),
  },
];
export default { title: "Alert", scenes };
