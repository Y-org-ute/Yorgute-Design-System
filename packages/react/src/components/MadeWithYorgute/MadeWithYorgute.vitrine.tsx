import type { Scene } from "../Button/Button.vitrine.js";
import { MadeWithYorgute } from "./MadeWithYorgute.js";

export const scenes: Scene[] = [
  { name: "Discreto (rodapé)", render: () => <MadeWithYorgute /> },
  { name: "Com fundo", render: () => <MadeWithYorgute variant="filled" /> },
];

export default { title: "MadeWithYorgute", scenes };
