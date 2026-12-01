import {
  AppShell, Header, SplitLayout, Stack, Separator, Footer, ThemeProvider, VisuallyHidden, MadeWithYorgute, NavList, Heading, Button, Link, Avatar, Menu, MenuItem, Card,
} from "../../../../packages/react/src/index.js";
import { HouseIcon, ChatCircleIcon, GoogleLogoIcon, EnvelopeSimpleIcon } from "@phosphor-icons/react";

/** Casca da página
Grid 280 · 1fr a partir de 900px, com o link de pular pro conteúdo. */
export function AppShell_basico() {
  return (
    <div style={{ width: "100%", border: "1px dashed var(--yds-color-border-strong)", borderRadius: 16, overflow: "hidden" }}>
      <AppShell
        style={{ minHeight: 320 }}
        mainId="exemplo-conteudo"
        header={<Header logo={<strong>Yorgute</strong>} actions={<Avatar name="Natasha" size="sm" />} sticky={false} />}
        nav={<NavList items={[{ href: "#inicio", label: "Início", icon: <HouseIcon />, current: true }, { href: "#recados", label: "Recados", icon: <ChatCircleIcon /> }]} />}
      >
        <Heading level={3}>Início</Heading>
      </AppShell>
    </div>
  );
}

/** Topo do site */
export function Header_basico() {
  return <Header logo={<strong>Logo</strong>} nav={<Link href="#buscar">Buscar</Link>} actions={<Button>Entrar</Button>} sticky={false} />;
}

/** Conteúdo com lateral
O `children` vai na coluna larga e o `aside` na lateral. Quando o próprio container fica estreito, a lateral desce pra baixo do conteúdo. */
export function SplitLayout_basico() {
  return (
    <SplitLayout aside={<Card eyebrow="aside · a lateral" title="Sobre o espaço">Regras, membros e links do Surf BH.</Card>}>
      <Card eyebrow="children · o conteúdo" title="Recados">Os recados do Surf BH aparecem aqui, na coluna larga.</Card>
    </SplitLayout>
  );
}

/** Espaço só dos tokens */
export function Stack_basico() {
  return (
    <Stack gap={12}>
      <Stack direction="horizontal" gap={8} justify="between"><strong>Surf BH</strong><Button variant="neutral">Convidar</Button></Stack>
      <Stack direction="horizontal" gap={8} wrap><Button variant="ghost">Recados</Button><Button variant="ghost">Membros</Button><Button variant="ghost">Fotos</Button></Stack>
    </Stack>
  );
}

/** Separador com texto */
export function Separator_basico() {
  return (
    <Stack gap={16} style={{ maxWidth: 320 }}>
      <Button variant="neutral" fullWidth startIcon={<GoogleLogoIcon />}>Entrar com Google</Button>
      <Separator label="ou" />
      <Button fullWidth startIcon={<EnvelopeSimpleIcon />}>Entrar com email</Button>
    </Stack>
  );
}

/** Rodapé */
export function Footer_basico() {
  return (
    <Footer
      brand={<><strong>Yorgute</strong><span>A rede social sem algoritmo.</span></>}
      columns={[{ title: "Produto", links: [{ label: "Novidades", href: "#novidades" }] }, { title: "Legal", links: [{ label: "Termos", href: "#termos" }, { label: "Privacidade", href: "#privacidade" }] }]}
      bottom="© 2026 Yorgute"
      madeWith
    />
  );
}

/** Tema só numa área
Os overlays abertos ali dentro herdam o tema. */
export function ThemeProvider_area() {
  return (
    <Stack direction="horizontal" gap={12} wrap>
      {(["madrugada", "saudade"] as const).map((s) => (
        <ThemeProvider key={s} tema={s} style={{ padding: 16, borderRadius: 16 }}>
          <Menu trigger={<Button variant="neutral">Menu {s}</Button>}><MenuItem>Abre no tema {s}</MenuItem></Menu>
        </ThemeProvider>
      ))}
    </Stack>
  );
}

/** Texto só pro leitor de tela */
export function VisuallyHidden_basico() {
  return <Button variant="ghost">3 <VisuallyHidden>recados novos</VisuallyHidden></Button>;
}

/** Selo de crédito (opcional) */
export function MadeWithYorgute_basico() {
  return <Stack direction="horizontal" gap={16}><MadeWithYorgute /><MadeWithYorgute variant="filled" /></Stack>;
}
