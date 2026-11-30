import type { Scene } from "../Button/Button.vitrine.js";
import { Tabs, TabList, Tab, TabPanel } from "./Tabs.js";
import { Accordion, AccordionItem } from "../Accordion/Accordion.js";
import { Menu, MenuItem, MenuLinkItem, MenuSeparator } from "../Menu/Menu.js";
import { Popover } from "../Popover/Popover.js";
import { Drawer } from "../Drawer/Drawer.js";
import { Tooltip } from "../Tooltip/Tooltip.js";
import { Breadcrumbs } from "../Breadcrumbs/Breadcrumbs.js";
import { Pagination } from "../Pagination/Pagination.js";
import { AvatarGroup } from "../AvatarGroup/AvatarGroup.js";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { TextInput } from "../TextInput/TextInput.js";
import { useToast } from "../Toast/Toast.js";
import { useState } from "react";

const Pencil = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 20h4L19 9l-4-4L4 16v4Z" /></svg>);
const people = ["Ana Souza", "Bia Lima", "Caio Reis", "Duda", "Edu Costa", "Fê Alves"].map((name) => ({ name }));

function ToastDemo() {
  const toast = useToast();
  return (
    <>
      <Button variant="accent" onClick={() => toast.show({ title: "Pedido de amizade enviado", description: "A Bia vai ver no sino.", status: "success", action: { label: "Desfazer", onClick: () => {} } })}>Mostrar toast</Button>
      <Button variant="danger" onClick={() => toast.show({ title: "Não deu pra salvar", description: "A conexão caiu. Tenta de novo.", status: "danger" })}>Toast de erro</Button>
    </>
  );
}

function PaginationDemo() {
  const [page, setPage] = useState(5);
  return <Pagination page={page} total={20} onPageChange={setPage} />;
}

export const scenes: Scene[] = [
  {
    name: "Abrir por cima",
    render: () => (
      <>
        <Menu trigger={<Button variant="neutral">Opções do espaço</Button>}>
          <MenuItem icon={<Pencil />}>Editar espaço</MenuItem>
          <MenuLinkItem href="#membros">Ver membros</MenuLinkItem>
          <MenuSeparator />
          <MenuItem tone="danger">Sair do espaço</MenuItem>
        </Menu>
        <Popover trigger={<Button variant="ghost">O que é isso?</Button>} title="Espaços" description="Comunidades sobre um assunto. Qualquer pessoa pode criar." />
        <Tooltip content="Editar espaço"><Button variant="ghost" aria-label="Editar" startIcon={<Pencil />} /></Tooltip>
        <Drawer trigger={<Button>Filtros (gaveta)</Button>} title="Filtrar espaços" description="Escolha o que quer ver." footer={<Button>Aplicar</Button>}>
          <Field label="Cidade"><TextInput defaultValue="Belo Horizonte" /></Field>
        </Drawer>
        <Drawer trigger={<Button variant="neutral">Compartilhar (sheet)</Button>} side="bottom" title="Compartilhar">Mande pra uma amizade.</Drawer>
        <ToastDemo />
        <AvatarGroup people={people} expandable label="curtiram seu post" />
      </>
    ),
  },
  {
    name: "Navegar",
    render: () => (
      <div style={{ display: "grid", gap: 24, width: "100%" }}>
        <Breadcrumbs items={[{ label: "Espaços", href: "#" }, { label: "Música", href: "#" }, { label: "Clube do Vinil" }]} />
        <Tabs defaultValue="posts">
          <TabList aria-label="Perfil"><Tab value="posts">Posts</Tab><Tab value="espacos">Espaços</Tab><Tab value="amizades">Amizades</Tab></TabList>
          <TabPanel value="posts">Os posts aparecem aqui.</TabPanel>
          <TabPanel value="espacos">Os espaços aparecem aqui.</TabPanel>
          <TabPanel value="amizades">As amizades aparecem aqui.</TabPanel>
        </Tabs>
        <Accordion>
          <AccordionItem value="a" title="Como criar um espaço?">Toque em Criar espaço, dê um nome e escolha a categoria.</AccordionItem>
          <AccordionItem value="b" title="Quem vê o que eu posto?">Você escolhe em cada post: só você, amizades ou todo mundo.</AccordionItem>
        </Accordion>
        <PaginationDemo />
      </div>
    ),
  },
];
export default { title: "Navegar e sobrepor", scenes };
