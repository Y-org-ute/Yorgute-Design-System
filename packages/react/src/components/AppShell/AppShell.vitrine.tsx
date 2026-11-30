import { useState } from "react";
import { HeartIcon, ChatCircleIcon, UsersThreeIcon } from "@phosphor-icons/react";
import type { Scene } from "../Button/Button.vitrine.js";
import { AppShell } from "./AppShell.js";
import { Header } from "../Header/Header.js";
import { SplitLayout } from "../SplitLayout/SplitLayout.js";
import { Table } from "../Table/Table.js";
import { List, ListItem } from "../List/List.js";
import { Heading } from "../Heading/Heading.js";
import { Prose } from "../Prose/Prose.js";
import { Icon } from "../Icon/Icon.js";
import { Cover } from "../Cover/Cover.js";
import { OTPInput } from "../OTPInput/OTPInput.js";
import { FileUpload } from "../FileUpload/FileUpload.js";
import { DatePicker } from "../DatePicker/DatePicker.js";
import { Combobox } from "../Combobox/Combobox.js";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.js";
import { ScrollArea } from "../ScrollArea/ScrollArea.js";
import { NavList } from "../NavList/NavList.js";
import { BottomNav } from "../BottomNav/BottomNav.js";
import { ErrorSummary } from "../ErrorSummary/ErrorSummary.js";
import { Field } from "../Field/Field.js";
import { TextInput } from "../TextInput/TextInput.js";
import { Button } from "../Button/Button.js";
import { Link } from "../Link/Link.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Tag } from "../Tag/Tag.js";
import { Switch } from "../Switch/Switch.js";
import { StatusLabel } from "../StatusLabel/StatusLabel.js";

const svg = (d: string) => () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>);
const Home = svg("M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z");
const Chat = svg("M4 5h16v11H8l-4 4z");
const Users = svg("M16 19v-1a4 4 0 0 0-8 0v1M12 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z");
const Bell = svg("M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20h4");
const Grid = svg("M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z");
const Rows = svg("M4 6h16M4 12h16M4 18h16");

const cover = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7b2ff7"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><rect width="400" height="240" fill="url(#g)"/><circle cx="300" cy="80" r="50" fill="#fff" opacity=".35"/><path d="M0 200 Q100 140 200 190 T400 170 V240 H0Z" fill="#000" opacity=".2"/></svg>')}`;

const nav = [
  { href: "#inicio", label: "Início", icon: <Home />, current: true },
  { href: "#recados", label: "Recados", icon: <Chat />, count: 3, badge: 3 },
  { href: "#espacos", label: "Espaços", icon: <Users /> },
  { href: "#avisos", label: "Avisos", icon: <Bell />, badge: true },
];

const cidades = ["Belo Horizonte", "Betim", "Contagem", "Juiz de Fora", "Montes Claros", "Ouro Preto", "Sabará", "São João del-Rei", "Tiradentes", "Uberlândia", "Diamantina", "Ipatinga"].map((c) => ({ value: c.toLowerCase(), label: c }));

function FormDemo() {
  const [sent, setSent] = useState(false);
  const errors = sent ? [{ fieldId: "demo-email", message: "Falta o email" }, { fieldId: "demo-codigo", message: "O código tem 6 números" }] : [];
  return (
    <form style={{ display: "grid", gap: 16, maxWidth: 420 }} onSubmit={(e) => { e.preventDefault(); setSent(true); }} noValidate>
      <ErrorSummary errors={errors} />
      <Field label="Email" id="demo-email" error={sent ? "Falta o email" : undefined}><TextInput type="email" /></Field>
      <Field label="Código que chegou no email" id="demo-codigo" description="Pode colar o código inteiro." error={sent ? "O código tem 6 números" : undefined}><OTPInput /></Field>
      <div style={{ display: "flex", gap: 8 }}>
        <Button type="submit">Entrar</Button>
        {sent ? <Button variant="ghost" onClick={() => setSent(false)}>Limpar erros</Button> : null}
      </div>
    </form>
  );
}

function FieldsDemo() {
  const [view, setView] = useState("grade");
  const [files, setFiles] = useState<File[]>([]);
  const [rejected, setRejected] = useState<string[]>([]);
  return (
    <div style={{ display: "grid", gap: 20, maxWidth: 480, width: "100%" }}>
      <SegmentedControl label="Ver espaços como" showLabel value={view} onValueChange={setView} options={[{ value: "grade", label: "Grade", icon: <Grid /> }, { value: "lista", label: "Lista", icon: <Rows /> }]} />
      <Field label="Cidade" description="Digite pra filtrar."><Combobox options={cidades} placeholder="Escolha a cidade" /></Field>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <Field label="Data do encontro"><DatePicker min="2026-01-01" defaultValue="2026-12-12" /></Field>
        <Field label="Horário"><DatePicker kind="time" defaultValue="19:30" /></Field>
      </div>
      <Field label="Capa do espaço" error={rejected[0]}>
        <FileUpload accept="image/*" maxSize={5 * 1024 * 1024} hint="JPG ou PNG, até 5 MB" files={files} onFilesChange={(f) => { setFiles(f); setRejected([]); }} onReject={setRejected} />
      </Field>
    </div>
  );
}

export const scenes: Scene[] = [
  {
    name: "Casca da página",
    render: () => (
      <div style={{ width: "100%", border: "var(--yds-stroke-thin) dashed var(--yds-color-border-strong)", borderRadius: "var(--yds-radius-lg)", overflow: "hidden", containerType: "inline-size" }}>
        <AppShell
          style={{ minHeight: 480 }}
          mainId="demo-conteudo"
          header={<Header logo={<strong>Yorgute</strong>} nav={<Link href="#buscar">Buscar</Link>} actions={<Avatar name="Natasha Kaweski" size="sm" />} sticky={false} />}
          nav={<NavList items={nav} title="Seu canto" />}
          aside={<List><ListItem title="Surf BH" description="12 membros novos" leading={<Avatar name="Surf BH" size="sm" />} /><ListItem title="Clube do livro" description="Recado fixado" leading={<Avatar name="Clube do livro" size="sm" />} /></List>}
          bottomNav={<BottomNav items={nav.map(({ count: _c, ...n }) => n)} />}
        >
          <Heading level={2}>Início</Heading>
          <p style={{ margin: 0, color: "var(--yds-color-text-secondary)" }}>Tab no começo da página mostra o link pra pular direto pro conteúdo. Abaixo de 900px a navegação vira a barra de baixo.</p>
        </AppShell>
      </div>
    ),
  },
  {
    name: "Capa, título e texto",
    render: () => (
      <div style={{ display: "grid", gap: 24, width: "100%" }}>
        <Cover
          src={cover}
          alt=""
          title="Surf BH"
          subtitle="@surfbh · 128 membros · Esportes"
          media={<Avatar name="Surf BH" size="lg" />}
          actions={<><Button variant="neutral">Convidar</Button><Button>Participar</Button></>}
          credit={<>Foto: <a href="#unsplash">Unsplash</a></>}
        />
        <SplitLayout aside={<div style={{ display: "grid", gap: 8 }}><Heading level={3} size="sm">Sobre</Heading><p style={{ margin: 0 }}>Lateral que empilha quando o container fica estreito.</p></div>}>
          <Heading level={3} size="display">Bem-vinda de volta</Heading>
          <Prose>
            <p>O <strong>Prose</strong> cuida de texto longo: parágrafo, <a href="#link">link</a>, lista e citação, tudo nos tokens do sotaque.</p>
            <ul><li>Sem algoritmo</li><li>Sem anúncio</li><li>Com recado</li></ul>
            <blockquote>Saudade de quando a internet era da gente.</blockquote>
            <p>Código inline fica assim: <code>npm i @yorgute/ds</code>.</p>
          </Prose>
        </SplitLayout>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <Icon size="sm"><HeartIcon /></Icon><Icon><HeartIcon /></Icon><Icon size="lg" label="Curtido"><HeartIcon weight="fill" /></Icon>
          <Icon size="lg"><ChatCircleIcon weight="duotone" /></Icon><Icon size="lg"><UsersThreeIcon weight="bold" /></Icon>
        </div>
      </div>
    ),
  },
  {
    name: "Lista e tabela",
    render: () => (
      <div style={{ display: "grid", gap: 24, width: "100%" }}>
        <List style={{ maxWidth: 480 }}>
          <ListItem title="Ana Souza" description="Amizade desde 2026" leading={<Avatar name="Ana Souza" />} trailing={<Tag tone="accent">Amizade</Tag>} highlight />
          <ListItem title="Bia Lima" description="Mandou um recado" leading={<Avatar name="Bia Lima" />} href="#bia" />
          <ListItem title="Mostrar meu aniversário" description="Só amizades veem" trailing={<Switch aria-label="Mostrar meu aniversário" defaultChecked />} />
        </List>
        <Table caption="Membros do espaço" striped>
          <thead><tr><th scope="col">Pessoa</th><th scope="col">Papel</th><th scope="col" className="yds-num">Posts</th><th scope="col">Desde</th></tr></thead>
          <tbody>
            <tr><td>Ana Souza</td><td><StatusLabel status="highlight">Síndica</StatusLabel></td><td className="yds-num">1.204</td><td>mar. 2026</td></tr>
            <tr><td>Bia Lima</td><td><StatusLabel>Membro</StatusLabel></td><td className="yds-num">87</td><td>jun. 2026</td></tr>
            <tr><td>Caio Reis</td><td><StatusLabel status="info">Moderação</StatusLabel></td><td className="yds-num">312</td><td>abr. 2026</td></tr>
          </tbody>
        </Table>
        <ScrollArea maxHeight={160} label="Recados antigos">
          <div style={{ display: "grid", gap: 8, padding: 12 }}>
            {Array.from({ length: 14 }, (_, i) => <p key={i} style={{ margin: 0 }}>Recado {i + 1}: passa lá no espaço depois!</p>)}
          </div>
        </ScrollArea>
      </div>
    ),
  },
  { name: "Campos especiais", render: () => <FieldsDemo /> },
  { name: "Resumo de erros", render: () => <FormDemo /> },
];
export default { title: "Estrutura e campos", scenes };
