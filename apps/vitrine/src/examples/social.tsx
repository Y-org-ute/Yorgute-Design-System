import { useState } from "react";
import {
  Feed, FeedItem, Composer, SocialText, ReactionBar, UserIdentity, RelativeTime, Notebook, Masonry, Marquee, LiveIndicator, InlineEdit, ImageCropper,
  Avatar, Heading, Stack,
} from "../../../../packages/react/src/index.js";
import { HouseIcon, WavesIcon, BookOpenIcon } from "@phosphor-icons/react";

const pessoas = [{ handle: "ana", name: "Ana Souza" }, { handle: "bia", name: "Bia Lima" }, { handle: "caio", name: "Caio Reis" }];

/** Feed com posts
Page Down e Page Up pulam de post em post. */
export function Feed_basico() {
  const posts = [
    { id: "a", who: pessoas[0], text: "Aula aberta sábado na Lagoa! @bia #surfbh", min: 12 },
    { id: "b", who: pessoas[1], text: "Prancha nova regulada. Valeu @ana!", min: 190 },
  ];
  return (
    <div style={{ maxWidth: 560, width: "100%" }}>
      <Feed label="Recados do Surf BH">
        {posts.map((p, i) => (
          <FeedItem key={p.id} index={i + 1} labelledBy={`f-${p.id}`}>
            <span id={`f-${p.id}`}><UserIdentity handle={p.who.handle} name={p.who.name} meta={<RelativeTime date={new Date(Date.now() - p.min * 60000)} />} /></span>
            <SocialText text={p.text} mentionHref={(u) => `#${u}`} hashtagHref={(t) => `#tag-${t}`} />
            <ReactionBar likes={24} replies={5} onToggleLike={() => {}} onReply={() => {}} />
          </FeedItem>
        ))}
      </Feed>
    </div>
  );
}

/** Escrever com @ e #
Digite @ ou # pra ver as sugestões. */
export function Composer_basico() {
  return (
    <div style={{ maxWidth: 560, width: "100%" }}>
      <Composer label="Escrever um recado" labelHidden placeholder="Escreva algo… use @ e #" maxLength={280} mentions={pessoas} hashtags={["surf", "surfbh", "sabado"]} onSubmit={async () => {}} avatar={<Avatar name="Natasha" />} />
    </div>
  );
}

/** Curtir e responder */
export function ReactionBar_basico() {
  const [liked, setLiked] = useState(false);
  return <ReactionBar likes={1202 + (liked ? 1 : 0)} replies={48} liked={liked} onToggleLike={() => setLiked((v) => !v)} onReply={() => {}} />;
}

/** Quem é a pessoa */
export function UserIdentity_basico() {
  return (
    <Stack gap={12}>
      <UserIdentity handle="ana" name="Ana Souza" href="#ana" meta="há 2 h" />
      <UserIdentity handle="bia" name="bia" size="sm" />
      <UserIdentity handle="caio" name="Caio Reis" size="lg" meta="Síndico do Clube do livro" />
    </Stack>
  );
}

/** Tempo relativo no idioma */
export function RelativeTime_basico() {
  const ago = (m: number) => new Date(Date.now() - m * 60000);
  return (
    <Stack gap={4}>
      <RelativeTime date={ago(0)} />
      <RelativeTime date={ago(12)} />
      <RelativeTime date={ago(60 * 26)} style="long" />
      <RelativeTime date={ago(60 * 24 * 12)} />
    </Stack>
  );
}

/** O caderninho do perfil */
export function Notebook_basico() {
  return (
    <div style={{ maxWidth: 560 }}>
      <Notebook title="Caderninho da Ana" subtitle="no Yorgute desde 2026" items={[
        { id: "a", icon: <HouseIcon />, label: "Mora em Belo Horizonte" },
        { id: "b", icon: <WavesIcon />, label: "Surfa desde 2019", highlight: true },
        { id: "c", icon: <BookOpenIcon />, label: "Lendo Torto Arado" },
      ]} photo={{ src: "https://images.unsplash.com/photo-1737794262048-6fbae5b71e79?w=800&q=80&auto=format&fit=crop", alt: "Surfista pegando uma onda" }} photoCaption="Itacaré, 2025" />
    </div>
  );
}

/** Mural na ordem certa */
export function Masonry_basico() {
  const fotos = [
    ["https://images.unsplash.com/photo-1718978618987-e51a1e21e262?w=480&q=80&auto=format&fit=crop", "Belo Horizonte com a serra ao fundo"],
    ["https://images.unsplash.com/photo-1564369499298-342280a99c44?w=480&q=80&auto=format&fit=crop", "Ipê rosa na frente do Edifício Niemeyer"],
    ["https://images.unsplash.com/photo-1737794262048-6fbae5b71e79?w=480&q=80&auto=format&fit=crop", "Surfista pegando uma onda"],
    ["https://images.unsplash.com/photo-1542596594-b47fea509622?w=480&q=80&auto=format&fit=crop", "Duda sorrindo de braços abertos"],
  ] as const;
  return (
    <div style={{ width: "100%" }}>
      <Masonry label="Fotos" minColumnWidth={160} gap={12}>
        {fotos.map(([src, alt]) => <img key={src} src={src} alt={alt} loading="lazy" style={{ display: "block", width: "100%", borderRadius: 12 }} />)}
      </Masonry>
    </div>
  );
}

/** Letreiro com pausa */
export function Marquee_basico() {
  return <div style={{ width: "100%", maxWidth: 560 }}><Marquee label="Avisos">Aula aberta sábado às 8h · Traga protetor · Prancha de sobra pra quem não tem</Marquee></div>;
}

/** Presença */
export function LiveIndicator_basico() {
  return (
    <Stack direction="horizontal" gap={16} wrap align="center">
      <LiveIndicator status="live" />
      <LiveIndicator status="online" />
      <LiveIndicator status="away" />
      <LiveIndicator status="offline" />
      <LiveIndicator status="online"><Avatar name="Ana Souza" /></LiveIndicator>
    </Stack>
  );
}

/** Editar ali mesmo */
export function InlineEdit_basico() {
  const [nome, setNome] = useState("Surf BH");
  return <InlineEdit value={nome} label="Nome do espaço" onSave={(v) => (v.trim() ? void setNome(v) : "O nome não pode ficar vazio")} renderValue={(v) => <Heading level={3} size="md">{v}</Heading>} />;
}

/** Enquadrar a foto de perfil */
export function ImageCropper_basico() {
  return <ImageCropper src="https://images.unsplash.com/photo-1621130668430-e7794ba3d9dd?w=800&q=80&auto=format&fit=crop" alt="Sua foto de perfil" size={240} />;
}
