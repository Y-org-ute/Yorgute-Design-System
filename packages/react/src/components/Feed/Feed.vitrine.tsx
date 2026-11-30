import { useState } from "react";
import type { Scene } from "../Button/Button.vitrine.js";
import { Feed, FeedItem } from "./Feed.js";
import { Composer, SocialText, type MentionOption } from "../Composer/index.js";
import { ReactionBar } from "../ReactionBar/ReactionBar.js";
import { UserIdentity } from "../UserIdentity/UserIdentity.js";
import { RelativeTime } from "../RelativeTime/RelativeTime.js";
import { Notebook } from "../Notebook/Notebook.js";
import { Masonry } from "../Masonry/Masonry.js";
import { Marquee } from "../Marquee/Marquee.js";
import { LiveIndicator } from "../LiveIndicator/LiveIndicator.js";
import { InlineEdit } from "../InlineEdit/InlineEdit.js";
import { ImageCropper, type CropArea } from "../ImageCropper/ImageCropper.js";
import { ColorPicker } from "../ColorPicker/ColorPicker.js";
import { Avatar } from "../Avatar/Avatar.js";
import { Button } from "../Button/Button.js";
import { Stack } from "../Stack/Stack.js";
import { Heading } from "../Heading/Heading.js";
import { HouseIcon, MusicNotesIcon, WavesIcon, BookOpenIcon, CakeIcon } from "@phosphor-icons/react";

const people: MentionOption[] = [
  { handle: "ana", name: "Ana Souza" },
  { handle: "bia", name: "Bia Lima" },
  { handle: "caio", name: "Caio Reis" },
  { handle: "duda", name: "Duda Alves" },
];
const tags = ["surf", "surfbh", "sabado", "praia", "clubedolivro"];
const minutesAgo = (m: number) => new Date(Date.now() - m * 60000);

type Post = { id: string; who: MentionOption; text: string; at: Date; likes: number; replies: number; liked: boolean };
const seed: Post[] = [
  { id: "p1", who: people[0], text: "Sábado tem aula aberta na Lagoa! Quem topa? @bia @caio #surfbh", at: minutesAgo(12), likes: 24, replies: 5, liked: true },
  { id: "p2", who: people[1], text: "Levei a prancha nova pra regular hoje. Ficou ótima, obrigada @ana pela dica 💜", at: minutesAgo(190), likes: 1203, replies: 48, liked: false },
  { id: "p3", who: people[2], text: "O clube do livro de dezembro vai ler Torto Arado. Detalhes em https://yorgute.com/espacos/clube #clubedolivro", at: minutesAgo(60 * 26), likes: 9, replies: 0, liked: false },
];

function SocialFeed() {
  const [posts, setPosts] = useState(seed);
  const [loading, setLoading] = useState(false);
  const [more, setMore] = useState(true);
  const post = async (text: string) => {
    await new Promise((r) => setTimeout(r, 500));
    setPosts((p) => [{ id: `n${Date.now()}`, who: { handle: "natasha", name: "Natasha" }, text, at: new Date(), likes: 0, replies: 0, liked: false }, ...p]);
  };
  const toggle = (id: string) => setPosts((p) => p.map((x) => (x.id === id ? { ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) } : x)));
  const loadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setPosts((p) => [...p, { id: "p4", who: people[3], text: "Alguém tem roupa de borracha tamanho M pra emprestar? #praia", at: minutesAgo(60 * 24 * 9), likes: 3, replies: 2, liked: false }]);
      setLoading(false);
      setMore(false);
    }, 700);
  };
  return (
    <Stack gap={16} style={{ width: "100%", maxWidth: 620 }}>
      <Composer label="Escrever um recado no Surf BH" labelHidden placeholder="Escreva algo… use @ pra chamar alguém e # pra marcar" maxLength={280} mentions={people} hashtags={tags} onSubmit={post} avatar={<Avatar name="Natasha" />} />
      <Feed label="Recados do Surf BH" hasMore={more} loading={loading} onLoadMore={loadMore}>
        {posts.map((p, i) => (
          <FeedItem key={p.id} index={i + 1} labelledBy={`${p.id}-who`} describedBy={`${p.id}-text`}>
            <span id={`${p.id}-who`}><UserIdentity handle={p.who.handle} name={p.who.name} href={`#${p.who.handle}`} meta={<RelativeTime date={p.at} />} /></span>
            <div id={`${p.id}-text`}><SocialText text={p.text} mentionHref={(u) => `#${u}`} hashtagHref={(t) => `#tag-${t}`} /></div>
            <ReactionBar likes={p.likes} replies={p.replies} liked={p.liked} onToggleLike={() => toggle(p.id)} onReply={() => {}} />
          </FeedItem>
        ))}
      </Feed>
    </Stack>
  );
}

const photo = (c1: string, c2: string, h: number) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="${h}" viewBox="0 0 600 ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="600" height="${h}" fill="url(#g)"/><circle cx="420" cy="${h * 0.3}" r="70" fill="#fff" opacity=".35"/><path d="M0 ${h * 0.8} Q150 ${h * 0.65} 300 ${h * 0.78} T600 ${h * 0.72} V${h} H0Z" fill="#000" opacity=".18"/></svg>`)}`;
const fotos = [
  ["#7b2ff7", "#ffd23f", 420], ["#2f6ea0", "#9db2d3", 300], ["#cb037b", "#ffd5ee", 520], ["#2fa074", "#d8f0e6", 360], ["#ffd23f", "#ff8a3d", 460], ["#151515", "#7b2ff7", 320],
] as const;

function Profile() {
  const [name, setName] = useState("Surf BH");
  const [color, setColor] = useState("#dbc1f6");
  const [crop, setCrop] = useState<CropArea | null>(null);
  return (
    <div style={{ display: "grid", gap: 32, gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", alignItems: "start", width: "100%" }}>
      <Stack gap={20}>
        <Stack gap={8}>
          <small style={{ color: "var(--yds-color-text-secondary)" }}>Nome do espaço (clique no lápis)</small>
          <InlineEdit value={name} label="Nome do espaço" onSave={async (v) => { await new Promise((r) => setTimeout(r, 400)); if (!v.trim()) return "O nome não pode ficar vazio"; setName(v); }} renderValue={(v) => <Heading level={3} size="md">{v}</Heading>} />
        </Stack>
        <ColorPicker label="Cor do espaço" description="Vai aparecer como texto sobre o fundo branco." value={color} onValueChange={setColor} contrastWith="#ffffff" />
        <Stack direction="horizontal" gap={16} wrap>
          <LiveIndicator status="live" />
          <LiveIndicator status="online" />
          <LiveIndicator status="away" />
          <LiveIndicator status="busy" />
          <LiveIndicator status="offline" />
          <LiveIndicator status="online"><Avatar name="Ana Souza" /></LiveIndicator>
        </Stack>
      </Stack>
      <Stack gap={8}>
        <ImageCropper src={photo("#7b2ff7", "#ffd23f", 600)} alt="Sua foto de perfil" onCropChange={setCrop} />
        <small style={{ color: "var(--yds-color-text-secondary)" }}>Recorte: {crop ? `${crop.width}×${crop.height} a partir de (${crop.x}, ${crop.y})` : "…"}</small>
      </Stack>
    </div>
  );
}

export const scenes: Scene[] = [
  { name: "Feed com compositor", render: () => <SocialFeed /> },
  {
    name: "Caderninho e letreiro",
    render: () => (
      <Stack gap={24} style={{ width: "100%", maxWidth: 620 }}>
        <Marquee label="Avisos do Surf BH">Aula aberta sábado às 8h na Lagoa · Traga protetor · Prancha de sobra pra quem não tem</Marquee>
        <Notebook
          title="Caderninho da Ana"
          subtitle="no Yorgute desde março de 2026"
          action={<Button variant="ghost">Editar</Button>}
          items={[
            { id: "a", icon: <HouseIcon />, label: "Mora em Belo Horizonte" },
            { id: "b", icon: <WavesIcon />, label: "Surfa desde 2019", highlight: true },
            { id: "c", icon: <BookOpenIcon />, label: "Lendo Torto Arado" },
            { id: "d", icon: <MusicNotesIcon />, label: "Clube da Esquina no repeat" },
            { id: "e", icon: <CakeIcon />, label: "Faz aniversário em maio" },
          ]}
          photo={{ src: photo("#2f6ea0", "#ffd23f", 600), alt: "Ana segurando a prancha na praia" }}
          photoCaption="Itacaré, 2025"
        />
      </Stack>
    ),
  },
  {
    name: "Mural de fotos",
    render: () => (
      <div style={{ width: "100%" }}>
        <Masonry label="Fotos do encontro" minColumnWidth={180} gap={12}>
          {fotos.map(([a, b, hgt], i) => <img key={i} src={photo(a, b, hgt)} alt={`Foto ${i + 1} do encontro`} style={{ display: "block", width: "100%", height: "auto", borderRadius: 12 }} />)}
        </Masonry>
      </div>
    ),
  },
  { name: "Perfil: editar, cor, presença e recorte", render: () => <Profile /> },
];
export default { title: "Kit social", scenes };
