import {
  Alert, Banner, useToast, Tag, Avatar, AvatarGroup, Skeleton, EmptyState, StatusLabel, Image, Truncate, Badge, Card, ProgressBar, Spinner,
  Table, List, ListItem, Heading, Prose, Icon, Cover, Button, Stack, Switch,
} from "../../../../packages/react/src/index.js";
import { BellSimpleIcon, HeartIcon, UsersThreeIcon } from "@phosphor-icons/react";

/** Avisos por tipo */
export function Alert_basico() {
  return (
    <Stack gap={8} style={{ maxWidth: 480 }}>
      <Alert status="info" title="Seu espaço fica público amanhã">Quem não tem conta vai poder ver o nome e a descrição.</Alert>
      <Alert status="success" onDismiss={() => {}}>Recado salvo.</Alert>
      <Alert status="danger" title="Não deu pra enviar">A conexão caiu no meio do caminho.</Alert>
    </Stack>
  );
}

/** Chamada no topo da página */
export function Banner_basico() {
  return <Banner title="Dando uma olhadinha?" tone="primary" actions={<><Button>Criar conta</Button><Button variant="ghost">Entrar</Button></>}>Crie sua conta pra entrar nos espaços e conversar.</Banner>;
}

/** Aviso que some sozinho
O app precisa estar dentro de um ToastProvider. */
export function Toast_basico() {
  const toast = useToast();
  return <Button onClick={() => toast.show({ title: "Pedido de amizade enviado", description: "A Bia vai ver no sino.", status: "success", action: { label: "Desfazer", onClick: () => {} } })}>Mostrar aviso</Button>;
}

/** Rótulos */
export function Tag_basico() {
  return (
    <Stack direction="horizontal" gap={8} wrap>
      <Tag>BH</Tag>
      <Tag tone="primary">Novo</Tag>
      <Tag tone="accent" shape="flag">Destaque</Tag>
      <Tag tone="success">Aberto</Tag>
    </Stack>
  );
}

/** Foto ou iniciais */
export function Avatar_basico() {
  return (
    <Stack direction="horizontal" gap={12} align="center">
      <Avatar name="Ana Souza" size="sm" />
      <Avatar name="Bia Lima" />
      <Avatar name="Caio Reis" size="lg" />
      <Avatar name="Surf BH" size="xl" shape="square" />
    </Stack>
  );
}

/** Quem curtiu */
export function AvatarGroup_basico() {
  const people = ["Ana Souza", "Bia Lima", "Caio Reis", "Duda", "Edu Costa", "Fê Alves"].map((name) => ({ name }));
  return <AvatarGroup people={people} max={4} expandable label="curtiram seu post" />;
}

/** Carregando o conteúdo */
export function Skeleton_basico() {
  return (
    <Stack direction="horizontal" gap={12} style={{ maxWidth: 360 }}>
      <Skeleton shape="circle" width={44} height={44} />
      <Stack gap={8} style={{ flex: 1 }}><Skeleton shape="text" lines={3} /></Stack>
    </Stack>
  );
}

/** Nada por aqui (ainda) */
export function EmptyState_basico() {
  return <EmptyState title="Nenhum recado ainda" description="Quando alguém escrever pra você, aparece aqui." actions={<Button>Escrever um recado</Button>} />;
}

/** Estado de algo */
export function StatusLabel_basico() {
  return (
    <Stack direction="horizontal" gap={8} wrap>
      <StatusLabel status="success" dot>Aberto</StatusLabel>
      <StatusLabel status="info">Moderação</StatusLabel>
      <StatusLabel status="highlight">Síndica</StatusLabel>
      <StatusLabel>Membro</StatusLabel>
    </Stack>
  );
}

/** Imagem que não quebra
Se a imagem falhar, mostra o reserva. */
export function Image_fallback() {
  return <Image src="/nao-existe.jpg" alt="Capa do Surf BH" fit="cover" style={{ width: 240, height: 135, borderRadius: 12 }} />;
}

/** Texto longo com "ver mais" */
export function Truncate_basico() {
  return <Truncate lines={2} expandable>Sábado tem aula aberta na Lagoa. Quem nunca surfou pode vir: tem prancha de sobra, roupa de borracha emprestada e muita paciência. A gente se encontra às 8h no quiosque azul e sai junto pra água.</Truncate>;
}

/** Contador no ícone */
export function Badge_basico() {
  return (
    <Stack direction="horizontal" gap={24} align="center">
      <Badge count={3} label="3 avisos novos"><Icon size="lg"><BellSimpleIcon /></Icon></Badge>
      <Badge dot label="Tem novidade"><Avatar name="Ana Souza" /></Badge>
      <span>Recados <Badge count={12} tone="neutral" /></span>
    </Stack>
  );
}

/** Cartão inteiro clicável
O link é o título: o leitor de tela lê só o título. */
export function Card_basico() {
  return (
    <div style={{ maxWidth: 300 }}>
      <Card eyebrow="Esportes · 128 membros" title="Surf BH" href="#surf" footer={<><Tag>BH</Tag><Button variant="accent">Participar</Button></>}>
        Quem surfa (ou sonha em surfar) em Minas.
      </Card>
    </div>
  );
}

/** Progresso de uma tarefa */
export function ProgressBar_basico() {
  return (
    <Stack gap={16} style={{ maxWidth: 360 }}>
      <ProgressBar value={40} label="Enviando foto" showValue />
      <ProgressBar value={null} label="Preparando o espaço" />
    </Stack>
  );
}

/** Espera curta */
export function Spinner_basico() {
  return <Stack direction="horizontal" gap={16} align="center"><Spinner size="sm" /><Spinner /><Spinner size="lg" label="Carregando recados" /></Stack>;
}

/** Tabela de verdade */
export function Table_basico() {
  return (
    <Table caption="Membros do espaço" striped>
      <thead><tr><th scope="col">Pessoa</th><th scope="col">Papel</th><th scope="col" className="yds-num">Posts</th></tr></thead>
      <tbody>
        <tr><td>Ana Souza</td><td><StatusLabel status="highlight">Síndica</StatusLabel></td><td className="yds-num">1.204</td></tr>
        <tr><td>Bia Lima</td><td><StatusLabel>Membro</StatusLabel></td><td className="yds-num">87</td></tr>
      </tbody>
    </Table>
  );
}

/** Lista de linhas */
export function List_basico() {
  return (
    <div style={{ maxWidth: 420 }}>
      <List>
        <ListItem title="Ana Souza" description="Amizade desde 2026" leading={<Avatar name="Ana Souza" />} trailing={<Tag tone="accent">Amizade</Tag>} highlight />
        <ListItem title="Bia Lima" description="Mandou um recado" leading={<Avatar name="Bia Lima" />} href="#bia" />
        <ListItem title="Mostrar meu aniversário" description="Só amizades veem" trailing={<Switch aria-label="Mostrar meu aniversário" defaultChecked />} />
      </List>
    </div>
  );
}

/** Nível e tamanho separados */
export function Heading_basico() {
  return (
    <Stack gap={8}>
      <Heading level={2} size="display">Bem-vinda de volta</Heading>
      <Heading level={3}>Seus espaços</Heading>
      <Heading level={4}>Recados</Heading>
    </Stack>
  );
}

/** Texto rico */
export function Prose_basico() {
  return (
    <Prose style={{ maxWidth: 480 }}>
      <p>O Yorgute é uma rede <strong>sem algoritmo</strong>: você vê o que as suas amizades postam, na ordem em que postaram.</p>
      <ul><li>Sem anúncio</li><li>Sem feed infinito</li></ul>
      <blockquote>Saudade de quando a internet era da gente.</blockquote>
    </Prose>
  );
}

/** Ícone do Phosphor no tamanho certo
Sozinho e com significado? Passe `label`. */
export function Icon_basico() {
  return (
    <Stack direction="horizontal" gap={16} align="center">
      <Icon size="sm"><HeartIcon /></Icon>
      <Icon><HeartIcon /></Icon>
      <Icon size="lg" label="Curtido"><HeartIcon weight="fill" /></Icon>
      <Icon size="lg"><UsersThreeIcon weight="duotone" /></Icon>
    </Stack>
  );
}

/** Capa de espaço */
export function Cover_basico() {
  return <Cover title="Surf BH" subtitle="@surfbh · 128 membros" media={<Avatar name="Surf BH" size="lg" />} actions={<Button>Participar</Button>} />;
}
