import {
  Dialog, DialogClose, AlertDialog, Drawer, Popover, Tooltip, Menu, MenuItem, MenuLinkItem, MenuSeparator, ContextMenu, HoverCard,
  Button, Field, TextInput, Checkbox, Stack, Card, Link, UserIdentity, useToast,
} from "../../../../packages/react/src/index.js";
import { PencilSimpleIcon } from "@phosphor-icons/react";

/** Janela pra uma tarefa curta */
export function Dialog_basico() {
  return (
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
  );
}

/** Confirmar algo sem volta
O foco começa no Cancelar. */
export function AlertDialog_basico() {
  const toast = useToast();
  return (
    <AlertDialog
      trigger={<Button variant="danger">Sair do espaço</Button>}
      title="Sair do Surf BH?"
      description="Você para de ver os recados e precisa pedir pra entrar de novo."
      confirmLabel="Sair do espaço"
      onConfirm={async () => { await new Promise((r) => setTimeout(r, 800)); toast.show({ title: "Você saiu do Surf BH", status: "success" }); }}
    />
  );
}

/** Gaveta e sheet */
export function Drawer_basico() {
  return (
    <Stack direction="horizontal" gap={8} wrap>
      <Drawer trigger={<Button variant="neutral">Filtros</Button>} title="Filtrar espaços" footer={<Button>Aplicar</Button>}>
        <Field label="Cidade"><TextInput defaultValue="Belo Horizonte" /></Field>
      </Drawer>
      <Drawer trigger={<Button variant="neutral">Compartilhar</Button>} side="bottom" title="Compartilhar">Mande pra uma amizade.</Drawer>
    </Stack>
  );
}

/** Explicação ao clicar */
export function Popover_basico() {
  return <Popover trigger={<Button variant="ghost">O que é um espaço?</Button>} title="Espaços" description="Comunidades sobre um assunto. Qualquer pessoa pode criar." />;
}

/** Dica de botão só com ícone */
export function Tooltip_basico() {
  return <Tooltip content="Editar espaço"><Button variant="ghost" aria-label="Editar espaço" startIcon={<PencilSimpleIcon />} /></Tooltip>;
}

/** Menu de ações */
export function Menu_basico() {
  return (
    <Menu trigger={<Button variant="neutral">Opções do espaço</Button>}>
      <MenuItem>Editar espaço</MenuItem>
      <MenuLinkItem href="#membros">Ver membros</MenuLinkItem>
      <MenuSeparator />
      <MenuItem tone="danger">Sair do espaço</MenuItem>
    </Menu>
  );
}

/** Clique direito
As mesmas ações precisam existir num botão visível. */
export function ContextMenu_basico() {
  return (
    <ContextMenu menu={<><MenuItem>Copiar link do post</MenuItem><MenuItem>Salvar</MenuItem><MenuSeparator /><MenuItem tone="danger">Denunciar</MenuItem></>}>
      <Card title="Clique com o botão direito aqui" tone="flat">Ou segure o dedo no celular.</Card>
    </ContextMenu>
  );
}

/** Prévia de @menção */
export function HoverCard_basico() {
  return (
    <p>
      Combinado com{" "}
      <HoverCard trigger={<Link href="#ana">@ana</Link>}>
        <UserIdentity handle="ana" name="Ana Souza" meta="Síndica do Surf BH · 128 amizades" size="lg" />
      </HoverCard>{" "}
      pro sábado.
    </p>
  );
}
