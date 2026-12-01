import { useState } from "react";
import {
  Field, TextInput, Textarea, Checkbox, RadioGroup, Radio, Switch, Select, Combobox, DatePicker, DateInput, FileUpload, OTPInput,
  NumberInput, PasswordInput, SearchInput, Slider, Rating, CharacterCount, SegmentedControl, Fieldset, ErrorSummary, ColorPicker, Stack, Button,
} from "../../../../packages/react/src/index.js";

/** Rótulo, ajuda e erro ligados sozinhos */
export function Field_basico() {
  return (
    <Stack gap={16} style={{ maxWidth: 360 }}>
      <Field label="Nome do espaço" description="Aparece pra todo mundo."><TextInput defaultValue="Surf BH" /></Field>
      <Field label="Email" error="Falta o @"><TextInput type="email" defaultValue="ana.gmail.com" /></Field>
    </Stack>
  );
}

/** Campo de texto com ícone */
export function TextInput_basico() {
  return <Field label="Cidade"><TextInput placeholder="Belo Horizonte" /></Field>;
}

/** Texto longo com contador */
export function Textarea_contador() {
  return <Field label="Sobre o espaço"><Textarea maxLength={160} showCount autoGrow defaultValue="Quem surfa (ou sonha em surfar) em Minas." /></Field>;
}

/** Caixas de seleção */
export function Checkbox_basico() {
  return (
    <Stack gap={4}>
      <Checkbox defaultChecked>Amizades veem meus recados</Checkbox>
      <Checkbox>Aparecer na busca</Checkbox>
    </Stack>
  );
}

/** Uma opção entre várias */
export function Radio_basico() {
  return (
    <RadioGroup label="Quem vê este post" defaultValue="amizades">
      <Radio value="eu">Só eu</Radio>
      <Radio value="amizades">Amizades</Radio>
      <Radio value="todos">Todo mundo</Radio>
    </RadioGroup>
  );
}

/** Liga e desliga na hora */
export function Switch_basico() {
  return <Switch defaultChecked description="Mostra a bolinha verde pras amizades.">Mostrar quando estou online</Switch>;
}

/** Lista curta: Select nativo */
export function Select_basico() {
  return <Field label="Categoria"><Select placeholder="Escolha" options={[{ value: "esportes", label: "Esportes" }, { value: "livros", label: "Livros" }, { value: "musica", label: "Música" }]} /></Field>;
}

/** Lista longa: busca enquanto digita */
export function Combobox_cidades() {
  const cidades = ["Belo Horizonte", "Betim", "Contagem", "Juiz de Fora", "Ouro Preto", "Uberlândia"].map((c) => ({ value: c, label: c }));
  return <Field label="Cidade"><Combobox options={cidades} placeholder="Digite pra buscar" /></Field>;
}

/** Data com o seletor do sistema */
export function DatePicker_basico() {
  return <Field label="Data do encontro"><DatePicker min="2026-01-01" defaultValue="2026-12-12" /></Field>;
}

/** Aniversário em três campos */
export function DateInput_aniversario() {
  return <DateInput legend="Data de nascimento" description="Por exemplo: 31 5 2000" autoComplete="bday" />;
}

/** Envio de foto */
export function FileUpload_basico() {
  return <Field label="Capa do espaço"><FileUpload accept="image/*" maxSize={5 * 1024 * 1024} hint="JPG ou PNG, até 5 MB" /></Field>;
}

/** Código de verificação */
export function OTPInput_basico() {
  return <Field label="Código que chegou no email" description="Pode colar o código inteiro."><OTPInput /></Field>;
}

/** Número com − e + */
export function NumberInput_basico() {
  return <Field label="Vagas no encontro"><NumberInput defaultValue={12} min={1} max={200} /></Field>;
}

/** Senha com mostrar e esconder */
export function PasswordInput_basico() {
  return <Field label="Senha"><PasswordInput autoComplete="new-password" /></Field>;
}

/** Busca */
export function SearchInput_basico() {
  return <SearchInput placeholder="Buscar espaços e pessoas" />;
}

/** Valor e faixa */
export function Slider_basico() {
  return (
    <Stack gap={24} style={{ maxWidth: 360 }}>
      <Slider label="Raio da busca" defaultValue={10} max={50} format={{ style: "unit", unit: "kilometer" }} />
      <Slider label="Faixa de idade" defaultValue={[18, 35]} min={18} max={80} thumbLabels={["Idade mínima", "Idade máxima"]} />
    </Stack>
  );
}

/** Avaliar e mostrar média */
export function Rating_basico() {
  return (
    <Stack gap={16}>
      <Rating label="Como foi o encontro?" defaultValue={4} />
      <Rating value={4.5} readOnly />
    </Stack>
  );
}

/** Contador pra qualquer campo */
export function CharacterCount_bio() {
  const [bio, setBio] = useState("Surfista de fim de semana.");
  return (
    <Stack gap={4} style={{ maxWidth: 360 }}>
      <Field label="Bio" id="bio"><TextInput value={bio} onChange={(e) => setBio(e.target.value)} aria-describedby="bio-count" /></Field>
      <CharacterCount id="bio-count" value={bio} max={40} />
    </Stack>
  );
}

/** Trocar a visualização */
export function SegmentedControl_basico() {
  return <SegmentedControl label="Ver espaços como" showLabel options={[{ value: "grade", label: "Grade" }, { value: "lista", label: "Lista" }]} />;
}

/** Grupo de campos */
export function Fieldset_basico() {
  return (
    <Fieldset legend="Privacidade" description="Quem pode ver o que você posta.">
      <Checkbox defaultChecked>Amizades veem meus recados</Checkbox>
      <Checkbox>Aparecer na busca</Checkbox>
    </Fieldset>
  );
}

/** Resumo de erros depois de enviar
Cada erro leva o foco pro campo. */
export function ErrorSummary_basico() {
  const [sent, setSent] = useState(false);
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} noValidate style={{ display: "grid", gap: 16, maxWidth: 360 }}>
      <ErrorSummary errors={sent ? [{ fieldId: "ex-email", message: "Falta o email" }] : []} />
      <Field label="Email" id="ex-email" error={sent ? "Falta o email" : undefined}><TextInput type="email" /></Field>
      <Button type="submit">Entrar</Button>
    </form>
  );
}

/** Cor com aviso de contraste */
export function ColorPicker_basico() {
  return <ColorPicker label="Cor do espaço" defaultValue="#dbc1f6" contrastWith="#ffffff" description="Vai aparecer como texto sobre o branco." />;
}
