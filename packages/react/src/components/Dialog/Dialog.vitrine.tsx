import { useEffect, useState } from "react";
import type { Scene } from "../Button/Button.vitrine.js";
import { Dialog, DialogClose } from "./Dialog.js";
import { AlertDialog } from "../AlertDialog/AlertDialog.js";
import { Badge } from "../Badge/Badge.js";
import { Card } from "../Card/Card.js";
import { Fieldset } from "../Fieldset/Fieldset.js";
import { ProgressBar } from "../ProgressBar/ProgressBar.js";
import { SearchInput } from "../SearchInput/SearchInput.js";
import { Separator } from "../Separator/Separator.js";
import { Spinner } from "../Spinner/Spinner.js";
import { Stack } from "../Stack/Stack.js";
import { ThemeProvider } from "../ThemeProvider/ThemeProvider.js";
import { Button } from "../Button/Button.js";
import { Field } from "../Field/Field.js";
import { TextInput } from "../TextInput/TextInput.js";
import { Checkbox } from "../Checkbox/Checkbox.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Tag } from "../Tag/Tag.js";
import { Menu, MenuItem } from "../Menu/Menu.js";
import { Popover } from "../Popover/Popover.js";
import { useToast } from "../Toast/Toast.js";
import { Icon } from "../Icon/Icon.js";
import { BellSimpleIcon } from "@phosphor-icons/react";

const Bell = () => <Icon size="lg"><BellSimpleIcon /></Icon>;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function Upload() {
  const [v, setV] = useState(10);
  useEffect(() => { const t = setInterval(() => setV((x) => (x >= 100 ? 10 : x + 15)), 700); return () => clearInterval(t); }, []);
  return <ProgressBar value={Math.min(v, 100)} label="Enviando foto" showValue tone={v >= 100 ? "success" : "primary"} />;
}

function LeaveSpace() {
  const toast = useToast();
  return (
    <AlertDialog
      trigger={<Button variant="danger">Sair do espaço</Button>}
      title="Sair do Surf BH?"
      description="Você para de ver os recados e precisa pedir pra entrar de novo."
      confirmLabel="Sair do espaço"
      onConfirm={async () => { await wait(900); toast.show({ title: "Você saiu do Surf BH", status: "success" }); }}
    />
  );
}

export const scenes: Scene[] = [
  {
    name: "Janelas",
    render: () => (
      <Stack direction="horizontal" gap={12} wrap>
        <Dialog
          trigger={<Button>Editar espaço</Button>}
          title="Editar espaço"
          description="O nome aparece pra todo mundo."
          footer={<><DialogClose render={<Button variant="neutral" />}>Cancelar</DialogClose><DialogClose render={<Button />}>Salvar</DialogClose></>}
        >
          <Stack gap={16}>
            <Field label="Nome"><TextInput defaultValue="Surf BH" /></Field>
            <Checkbox defaultChecked>Pedir aprovação pra entrar</Checkbox>
          </Stack>
        </Dialog>
        <LeaveSpace />
      </Stack>
    ),
  },
  {
    name: "Cartões e contadores",
    render: () => (
      <Stack gap={24} style={{ width: "100%" }}>
        <Stack direction="horizontal" gap={24} align="center">
          <Badge count={3} label="3 avisos novos"><Bell /></Badge>
          <Badge count={128} tone="accent" label="128 recados"><Avatar name="Ana Souza" /></Badge>
          <Badge dot label="Tem novidade"><Bell /></Badge>
          <span>Recados <Badge count={12} tone="neutral" /></span>
        </Stack>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
          <Card eyebrow="Esportes · 128 membros" title="Surf BH" href="#surf" footer={<><Tag>BH</Tag><Button variant="accent">Participar</Button></>}>Quem surfa (ou sonha em surfar) em Minas.</Card>
          <Card eyebrow="Livros" title="Clube do livro" tone="highlight">Um livro por mês, conversa no fim.</Card>
          <Card title="Aviso" tone="flat" headingLevel={3}>Card sem borda, pra agrupar sem pesar.</Card>
        </div>
      </Stack>
    ),
  },
  {
    name: "Busca, grupo e espera",
    render: () => (
      <Stack gap={24} style={{ maxWidth: 480, width: "100%" }}>
        <SearchInput placeholder="Buscar espaços e pessoas" />
        <Fieldset legend="Privacidade" description="Quem pode ver o que você posta.">
          <Checkbox defaultChecked>Amizades veem meus recados</Checkbox>
          <Checkbox>Aparecer na busca</Checkbox>
        </Fieldset>
        <Separator label="ou" />
        <Upload />
        <ProgressBar value={null} label="Preparando o espaço" />
        <Stack direction="horizontal" gap={16}><Spinner size="sm" /><Spinner /><Spinner size="lg" label="Carregando recados" /></Stack>
      </Stack>
    ),
  },
  {
    name: "Sotaque por área",
    render: () => (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, width: "100%" }}>
        {(["madrugada", "saudade", "nebulosa"] as const).map((s) => (
          <ThemeProvider key={s} sotaque={s} className="v-theme-box">
            <Stack gap={12}>
              <strong style={{ textTransform: "capitalize" }}>{s}</strong>
              <Menu trigger={<Button variant="neutral">Menu aqui dentro</Button>}><MenuItem>Abre no sotaque {s}</MenuItem></Menu>
              <Popover trigger={<Button variant="ghost">Popover</Button>} title={`Sotaque ${s}`} description="O overlay herda o sotaque da caixa." />
            </Stack>
          </ThemeProvider>
        ))}
      </div>
    ),
  },
];
export default { title: "Essencial", scenes };
