import { useState } from "react";
import type { Scene } from "../Button/Button.vitrine.js";
import { CommandPalette, type Command } from "./CommandPalette.js";
import { Kbd } from "../Kbd/Kbd.js";
import { ButtonGroup } from "../ButtonGroup/ButtonGroup.js";
import { ToggleGroup, Toggle } from "../ToggleGroup/ToggleGroup.js";
import { PasswordInput } from "../PasswordInput/PasswordInput.js";
import { NumberInput } from "../NumberInput/NumberInput.js";
import { CharacterCount } from "../CharacterCount/CharacterCount.js";
import { DateInput } from "../DateInput/DateInput.js";
import { Slider } from "../Slider/Slider.js";
import { Rating } from "../Rating/Rating.js";
import { Stepper } from "../Stepper/Stepper.js";
import { Carousel } from "../Carousel/Carousel.js";
import { Footer } from "../Footer/Footer.js";
import { HoverCard } from "../HoverCard/HoverCard.js";
import { ContextMenu } from "../ContextMenu/ContextMenu.js";
import { MenuItem, MenuSeparator } from "../Menu/Menu.js";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { TextInput } from "../TextInput/TextInput.js";
import { Stack } from "../Stack/Stack.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Card } from "../Card/Card.js";
import { Icon } from "../Icon/Icon.js";
import { Link } from "../Link/Link.js";
import { useToast } from "../Toast/Toast.js";
import { TextBIcon, TextItalicIcon, TextUnderlineIcon, HouseIcon, ChatCircleIcon, UsersThreeIcon, GearSixIcon, PlusIcon, SignOutIcon } from "@phosphor-icons/react";

function Palette() {
  const toast = useToast();
  const say = (t: string) => () => toast.show({ title: t, status: "success" });
  const commands: Command[] = [
    { id: "inicio", label: "Início", group: "Páginas", icon: <HouseIcon />, onSelect: say("Abrindo o início") },
    { id: "recados", label: "Recados", group: "Páginas", icon: <ChatCircleIcon />, keywords: ["mensagens", "dm"], onSelect: say("Abrindo os recados") },
    { id: "espacos", label: "Espaços", group: "Páginas", icon: <UsersThreeIcon />, keywords: ["comunidades"], onSelect: say("Abrindo os espaços") },
    { id: "ajustes", label: "Ajustes", group: "Páginas", icon: <GearSixIcon />, keywords: ["configurações", "config"], shortcut: ["⌘", ","], onSelect: say("Abrindo os ajustes") },
    { id: "criar", label: "Criar espaço", group: "Ações", icon: <PlusIcon />, shortcut: ["⌘", "N"], onSelect: say("Criando espaço") },
    { id: "sair", label: "Sair da conta", group: "Ações", icon: <SignOutIcon />, onSelect: say("Saindo") },
  ];
  const [open, setOpen] = useState(false);
  return (
    <Stack direction="horizontal" gap={12} align="center" wrap>
      <Button variant="neutral" onClick={() => setOpen(true)}>Abrir a paleta</Button>
      <span>ou aperte <Kbd keys={["⌘", "K"]} /> (no Windows, <Kbd keys={["Ctrl", "K"]} />)</span>
      <CommandPalette commands={commands} open={open} onOpenChange={setOpen} />
    </Stack>
  );
}

function Bio() {
  const [bio, setBio] = useState("Surfista de fim de semana e leitora de tudo.");
  return (
    <Stack gap={4}>
      <Field label="Bio" id="v-bio">
        <TextInput value={bio} onChange={(e) => setBio(e.target.value)} aria-describedby="v-bio-count" />
      </Field>
      <CharacterCount id="v-bio-count" value={bio} max={60} />
    </Stack>
  );
}

function Birthday() {
  const [iso, setIso] = useState("");
  return (
    <Stack gap={8}>
      <DateInput legend="Data de nascimento" description="Por exemplo: 31 5 2000" name="v-nasc" autoComplete="bday" onValueChange={setIso} />
      <small style={{ color: "var(--yds-color-text-secondary)" }}>Valor salvo: <code>{iso || "nada ainda"}</code></small>
    </Stack>
  );
}

const photos = ["#7b2ff7", "#ffd23f", "#2f6ea0", "#cb037b", "#2fa074"];

export const scenes: Scene[] = [
  {
    name: "Paleta de comandos",
    render: () => <Palette />,
  },
  {
    name: "Campos especiais",
    render: () => (
      <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", alignItems: "start", width: "100%" }}>
        <Stack gap={20}>
          <Field label="Senha" description="Pode colar do gerenciador de senha."><PasswordInput /></Field>
          <Field label="Vagas no encontro" description="Shift + setas pula de 10."><NumberInput defaultValue={12} min={1} max={200} /></Field>
          <Bio />
        </Stack>
        <Stack gap={24}>
          <Birthday />
          <Slider label="Raio da busca" defaultValue={10} max={50} format={{ style: "unit", unit: "kilometer" }} />
          <Slider label="Faixa de idade" defaultValue={[18, 35]} min={18} max={80} thumbLabels={["Idade mínima", "Idade máxima"]} />
        </Stack>
      </div>
    ),
  },
  {
    name: "Botões juntos e liga/desliga",
    render: () => (
      <Stack gap={20}>
        <ButtonGroup label="Navegar entre posts" variant="attached"><Button variant="neutral">Anterior</Button><Button variant="neutral">Próximo</Button></ButtonGroup>
        <ButtonGroup label="Salvar rascunho"><Button variant="ghost">Cancelar</Button><Button>Salvar</Button></ButtonGroup>
        <ToggleGroup aria-label="Formatação" multiple defaultValue={["b"]}>
          <Toggle value="b" aria-label="Negrito" icon={<TextBIcon weight="bold" />} />
          <Toggle value="i" aria-label="Itálico" icon={<TextItalicIcon />} />
          <Toggle value="u" aria-label="Sublinhado" icon={<TextUnderlineIcon />} />
        </ToggleGroup>
        <Toggle defaultPressed icon={<Icon><UsersThreeIcon /></Icon>}>Só amizades</Toggle>
      </Stack>
    ),
  },
  {
    name: "Nota, passos e carrossel",
    render: () => (
      <Stack gap={24} style={{ width: "100%" }}>
        <Stack direction="horizontal" gap={24} wrap align="start">
          <Rating label="Como foi o encontro?" defaultValue={4} />
          <Stack gap={4}><Rating value={4.5} readOnly /><small>4,5 · 128 avaliações</small></Stack>
        </Stack>
        <Stepper label="Criar espaço" current={1} steps={[{ label: "Nome", description: "Como vão chamar" }, { label: "Regras", description: "O combinado" }, { label: "Convites" }, { label: "Pronto" }]} />
        <Stepper orientation="vertical" current={2} steps={[{ label: "Conta criada" }, { label: "Email confirmado" }, { label: "Foto de perfil", description: "Opcional, mas ajuda" }, { label: "Primeira amizade" }]} />
        <Carousel label="Fotos do encontro" perView={2}>
          {photos.map((c, i) => (
            <div key={c} style={{ aspectRatio: "4 / 3", borderRadius: 16, background: c, display: "grid", placeItems: "center", color: "#fff", fontWeight: 800, fontSize: 32 }} role="img" aria-label={`Foto ${i + 1}`}>{i + 1}</div>
          ))}
        </Carousel>
      </Stack>
    ),
  },
  {
    name: "Prévia, clique direito e rodapé",
    render: () => (
      <Stack gap={24} style={{ width: "100%" }}>
        <p style={{ margin: 0 }}>
          Combinado com{" "}
          <HoverCard trigger={<Link href="#ana">@ana</Link>}>
            <Stack direction="horizontal" gap={12} align="center"><Avatar name="Ana Souza" size="lg" /><Stack gap={4}><strong>Ana Souza</strong><small>Síndica do Surf BH · 128 amizades</small></Stack></Stack>
          </HoverCard>{" "}
          pro sábado.
        </p>
        <ContextMenu menu={<><MenuItem>Copiar link do post</MenuItem><MenuItem>Salvar</MenuItem><MenuSeparator /><MenuItem tone="danger">Denunciar</MenuItem></>}>
          <Card title="Clique com o botão direito aqui" tone="flat">Ou segure o dedo no celular. As mesmas ações ficam no menu do post.</Card>
        </ContextMenu>
        <Footer
          brand={<><strong style={{ color: "var(--yds-color-text-primary)" }}>Yorgute</strong><span>A rede social sem algoritmo.</span></>}
          columns={[
            { title: "Produto", links: [{ label: "Novidades", href: "#novidades" }, { label: "Espaços", href: "#espacos" }] },
            { title: "Ajuda", links: [{ label: "Regras da comunidade", href: "#regras" }, { label: "Fale com a gente", href: "#contato" }] },
            { title: "Legal", links: [{ label: "Termos", href: "#termos" }, { label: "Privacidade", href: "#privacidade" }] },
          ]}
          bottom="© 2026 Yorgute"
          madeWith
        />
      </Stack>
    ),
  },
];
export default { title: "Completo", scenes };
