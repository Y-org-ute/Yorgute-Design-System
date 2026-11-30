import type { Scene } from "../Button/Button.vitrine.js";
import { Field } from "./Field.js";
import { TextInput } from "../TextInput/TextInput.js";
import { Textarea } from "../Textarea/Textarea.js";
import { Select } from "../Select/Select.js";

const Search = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></svg>);

const col = { display: "grid", gap: 16, width: "100%", maxWidth: 320 } as const;

export const scenes: Scene[] = [
  {
    name: "Campos",
    render: () => (
      <div style={col}>
        <Field label="Nome do espaço" description="Aparece no topo e na busca." required>
          <TextInput defaultValue="Clube do Vinil" />
        </Field>
        <Field label="Link do espaço" error="Esse link já tem dono. Tenta outro.">
          <TextInput defaultValue="clubedovinil" />
        </Field>
        <Field label="Buscar">
          <TextInput placeholder="Pessoas, espaços, assuntos" startIcon={<Search />} />
        </Field>
      </div>
    ),
  },
  {
    name: "Texto longo e seleção",
    render: () => (
      <div style={col}>
        <Field label="Recado" success="Recado salvo.">
          <Textarea maxLength={280} defaultValue="Bem-vindo! Aqui a gente troca disco e conversa sobre música." />
        </Field>
        <Field label="Categoria principal">
          <Select placeholder="Escolha uma" options={[{ value: "musica", label: "Música" }, { value: "jogos", label: "Jogos" }, { value: "papo", label: "Papo aleatório" }]} />
        </Field>
        <Field label="Indisponível" disabled>
          <TextInput defaultValue="Não dá pra editar" />
        </Field>
      </div>
    ),
  },
];
export default { title: "Field", scenes };
