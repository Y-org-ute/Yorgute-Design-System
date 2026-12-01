import { useState } from "react";
import {
  Tabs, TabList, Tab, TabPanel, Accordion, AccordionItem, Breadcrumbs, Pagination, NavList, BottomNav, Stepper, Carousel, ScrollArea, SkipLink,
  CommandPalette, Button, Kbd, Stack, Image, useToast,
} from "../../../../packages/react/src/index.js";
import { HouseIcon, ChatCircleIcon, UsersThreeIcon, BellSimpleIcon, GearSixIcon, PlusIcon } from "@phosphor-icons/react";

/** Abas */
export function Tabs_basico() {
  return (
    <Tabs defaultValue="posts">
      <TabList aria-label="Perfil"><Tab value="posts">Posts</Tab><Tab value="espacos">Espaços</Tab><Tab value="amizades">Amizades</Tab></TabList>
      <TabPanel value="posts">Os posts aparecem aqui.</TabPanel>
      <TabPanel value="espacos">Os espaços aparecem aqui.</TabPanel>
      <TabPanel value="amizades">As amizades aparecem aqui.</TabPanel>
    </Tabs>
  );
}

/** Perguntas frequentes */
export function Accordion_basico() {
  return (
    <Accordion>
      <AccordionItem value="a" title="Como criar um espaço?">Toque em Criar espaço, dê um nome e escolha a categoria.</AccordionItem>
      <AccordionItem value="b" title="Quem vê o que eu posto?">Você escolhe em cada post: só você, amizades ou todo mundo.</AccordionItem>
    </Accordion>
  );
}

/** Onde estou */
export function Breadcrumbs_basico() {
  return <Breadcrumbs items={[{ label: "Início", href: "#" }, { label: "Espaços", href: "#espacos" }, { label: "Surf BH" }]} />;
}

/** Páginas */
export function Pagination_basico() {
  const [page, setPage] = useState(5);
  return <Pagination page={page} total={20} onPageChange={setPage} />;
}

/** Menu lateral */
export function NavList_basico() {
  return (
    <div style={{ maxWidth: 280 }}>
      <NavList title="Seu canto" items={[
        { href: "#inicio", label: "Início", icon: <HouseIcon />, current: true },
        { href: "#recados", label: "Recados", icon: <ChatCircleIcon />, count: 3 },
        { href: "#espacos", label: "Espaços", icon: <UsersThreeIcon /> },
      ]} />
    </div>
  );
}

/** Barra de baixo do celular
Some a partir de 900px de largura. */
export function BottomNav_basico() {
  return (
    <div style={{ maxWidth: 390, width: "100%" }}>
      <BottomNav items={[
        { href: "#inicio", label: "Início", icon: <HouseIcon />, current: true },
        { href: "#recados", label: "Recados", icon: <ChatCircleIcon />, badge: 3 },
        { href: "#espacos", label: "Espaços", icon: <UsersThreeIcon /> },
        { href: "#avisos", label: "Avisos", icon: <BellSimpleIcon />, badge: true },
      ]} />
    </div>
  );
}

/** Passos de um fluxo */
export function Stepper_basico() {
  return <Stepper label="Criar espaço" current={1} steps={[{ label: "Nome" }, { label: "Regras", description: "O combinado" }, { label: "Convites" }, { label: "Pronto" }]} />;
}

/** Fila de slides
Sem rodar sozinho: arraste, use as setas ou toque nas bolinhas. */
export function Carousel_basico() {
  const fotos = [
    ["https://images.unsplash.com/photo-1737794262048-6fbae5b71e79?w=800&q=80&auto=format&fit=crop", "Surfista pegando uma onda"],
    ["https://images.unsplash.com/photo-1718978618987-e51a1e21e262?w=800&q=80&auto=format&fit=crop", "Belo Horizonte com a serra ao fundo"],
    ["https://images.unsplash.com/photo-1564369499298-342280a99c44?w=800&q=80&auto=format&fit=crop", "Ipê rosa na frente do Edifício Niemeyer"],
    ["https://images.unsplash.com/photo-1542596594-b47fea509622?w=800&q=80&auto=format&fit=crop", "Duda sorrindo de braços abertos"],
  ];
  return (
    <Carousel label="Fotos do encontro" perView={2}>
      {fotos.map(([src, alt]) => <Image key={src} src={src} alt={alt} fit="cover" style={{ width: "100%", aspectRatio: "4 / 3", borderRadius: 16 }} />)}
    </Carousel>
  );
}

/** Rolagem própria */
export function ScrollArea_basico() {
  return (
    <ScrollArea maxHeight={140} label="Recados antigos">
      <div style={{ display: "grid", gap: 8, padding: 12 }}>
        {Array.from({ length: 12 }, (_, i) => <p key={i} style={{ margin: 0 }}>Recado {i + 1}: passa lá no espaço depois!</p>)}
      </div>
    </ScrollArea>
  );
}

/** Pular pro conteúdo
Aparece só com o Tab. Clique aqui e aperte Tab pra ver. */
export function SkipLink_basico() {
  return <div style={{ position: "relative", minHeight: 48 }}><SkipLink href="#conteudo" /></div>;
}

/** Paleta ⌘K */
export function CommandPalette_basico() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  const go = (t: string) => () => toast.show({ title: t, status: "success" });
  return (
    <Stack direction="horizontal" gap={12} align="center" wrap>
      <Button variant="neutral" onClick={() => setOpen(true)}>Abrir a paleta</Button>
      <span>ou <Kbd keys={["⌘", "K"]} /></span>
      <CommandPalette open={open} onOpenChange={setOpen} hotkey={false} commands={[
        { id: "inicio", label: "Início", group: "Páginas", icon: <HouseIcon />, onSelect: go("Abrindo o início") },
        { id: "ajustes", label: "Ajustes", group: "Páginas", icon: <GearSixIcon />, keywords: ["configurações"], onSelect: go("Abrindo os ajustes") },
        { id: "criar", label: "Criar espaço", group: "Ações", icon: <PlusIcon />, onSelect: go("Criando espaço") },
      ]} />
    </Stack>
  );
}
