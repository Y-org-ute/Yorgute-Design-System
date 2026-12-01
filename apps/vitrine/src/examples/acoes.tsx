import { useState } from "react";
import { Button, ButtonGroup, Link, ToggleGroup, Toggle, Kbd, Chip, Stack } from "../../../../packages/react/src/index.js";
import { ArrowRightIcon, TextBIcon, TextItalicIcon } from "@phosphor-icons/react";

/** Variantes
Uma ação principal por área; o resto em `neutral` ou `ghost`. */
export function Button_variantes() {
  return (
    <Stack direction="horizontal" gap={8} wrap>
      <Button>Publicar</Button>
      <Button variant="accent">Participar</Button>
      <Button variant="neutral">Convidar</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="danger">Sair do espaço</Button>
    </Stack>
  );
}

/** Com ícone, carregando e como link */
export function Button_estados() {
  return (
    <Stack direction="horizontal" gap={8} wrap>
      <Button endIcon={<ArrowRightIcon />}>Continuar</Button>
      <Button loading>Salvando</Button>
      <Button href="#espacos" variant="neutral">Ver espaços</Button>
    </Stack>
  );
}

/** Botões relacionados */
export function ButtonGroup_basico() {
  return (
    <ButtonGroup label="Navegar entre posts" variant="attached">
      <Button variant="neutral">Anterior</Button>
      <Button variant="neutral">Próximo</Button>
    </ButtonGroup>
  );
}

/** Link no meio do texto
`external` avisa que abre em outra aba. */
export function Link_basico() {
  return (
    <p>
      Leia as <Link href="#regras">regras da comunidade</Link> e o <Link href="https://yorgute.com" external>site do Yorgute</Link>.
    </p>
  );
}

/** Liga/desliga em grupo */
export function ToggleGroup_formatacao() {
  return (
    <ToggleGroup aria-label="Formatação" multiple defaultValue={["b"]}>
      <Toggle value="b" aria-label="Negrito" icon={<TextBIcon weight="bold" />} />
      <Toggle value="i" aria-label="Itálico" icon={<TextItalicIcon />} />
    </ToggleGroup>
  );
}

/** Tecla e atalho */
export function Kbd_atalho() {
  return <p>Aperte <Kbd keys={["⌘", "K"]} /> pra buscar ou <Kbd>Esc</Kbd> pra fechar.</p>;
}

/** Filtros que ligam e desligam */
export function Chip_filtros() {
  const [on, setOn] = useState(["surf"]);
  const toggle = (t: string) => setOn((v) => (v.includes(t) ? v.filter((x) => x !== t) : [...v, t]));
  return (
    <Stack direction="horizontal" gap={8} wrap>
      {["surf", "livros", "música"].map((t) => (
        <Chip key={t} selected={on.includes(t)} onSelectedChange={() => toggle(t)}>{t}</Chip>
      ))}
    </Stack>
  );
}
