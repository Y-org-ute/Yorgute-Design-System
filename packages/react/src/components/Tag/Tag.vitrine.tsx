import type { Scene } from "../Button/Button.vitrine.js";
import { Tag } from "./Tag.js";
import { Chip } from "../Chip/Chip.js";
import { StatusLabel } from "../StatusLabel/StatusLabel.js";
import { Avatar } from "../Avatar/Avatar.js";
import { AvatarGroup } from "../AvatarGroup/AvatarGroup.js";

const wrap = { display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" } as const;
const people = ["Ana Souza", "Bia Lima", "Caio Reis", "Duda", "Edu Costa", "Fê"].map((name) => ({ name }));

export const scenes: Scene[] = [
  {
    name: "Rótulos e estados",
    render: () => (
      <div style={{ display: "grid", gap: 12 }}>
        <div style={wrap}>
          <Tag>Papo aleatório</Tag><Tag tone="primary">Música</Tag><Tag tone="accent" shape="flag">Novo</Tag><Tag tone="success" shape="square">Ativo</Tag><Tag tone="info">Jogos</Tag><Tag tone="danger">Denunciado</Tag>
        </div>
        <div style={wrap}>
          <StatusLabel>Rascunho</StatusLabel><StatusLabel status="success" dot>Online</StatusLabel><StatusLabel status="highlight">Recomendado</StatusLabel><StatusLabel status="danger">Banido</StatusLabel>
        </div>
      </div>
    ),
  },
  {
    name: "Chips",
    render: () => (
      <div style={wrap}>
        <Chip selected>Música</Chip><Chip>Jogos</Chip><Chip>Livros</Chip><Chip onRemove={() => {}}>Belo Horizonte</Chip>
      </div>
    ),
  },
  {
    name: "Pessoas",
    render: () => (
      <div style={{ display: "grid", gap: 12 }}>
        <div style={wrap}>
          <Avatar name="Natasha Kaweski" size="xl" /><Avatar name="Ana Souza" size="lg" /><Avatar name="Clube do Vinil" shape="square" size="lg" /><Avatar name="Bia" /><Avatar name="Caio" size="sm" />
        </div>
        <AvatarGroup people={people} label="curtiram seu post" />
      </div>
    ),
  },
];
export default { title: "Tag", scenes };
