import type { Scene } from "../Button/Button.vitrine.js";
import { Checkbox } from "./Checkbox.js";
import { RadioGroup, Radio } from "../Radio/Radio.js";
import { Switch } from "../Switch/Switch.js";
import { Link } from "../Link/Link.js";

const col = { display: "grid", gap: 4, width: "100%", maxWidth: 320 } as const;

export const scenes: Scene[] = [
  {
    name: "Escolhas",
    render: () => (
      <div style={col}>
        <Checkbox defaultChecked description="Uma vez por semana, no máximo.">Receber novidades por e-mail</Checkbox>
        <Checkbox indeterminate>Selecionar todas as amizades</Checkbox>
        <Checkbox disabled>Indisponível</Checkbox>
        <Switch defaultChecked>Mostrar quando estou online</Switch>
        <Switch>Aceitar pedidos de amizade</Switch>
      </div>
    ),
  },
  {
    name: "Grupo e links",
    render: () => (
      <div style={col}>
        <RadioGroup label="Quem vê esta página" defaultValue="amizades">
          <Radio value="eu">Só eu</Radio>
          <Radio value="amizades">Amizades</Radio>
          <Radio value="todos">Todo mundo</Radio>
        </RadioGroup>
        <p style={{ margin: "8px 0 0", fontSize: 15 }}>
          Leia as <Link href="#regras">regras da comunidade</Link> e o <Link href="https://yorgute.com" external>site do Yorgute</Link>.
        </p>
      </div>
    ),
  },
];
export default { title: "Checkbox", scenes };
