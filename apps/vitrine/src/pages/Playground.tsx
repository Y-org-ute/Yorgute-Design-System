import type { ReactNode } from "react";
import { Heading } from "../../../../packages/react/src/index.js";
import groups from "../../.cache/scenes.js";

type Scene = { name: string; render: () => ReactNode };
type Group = { title: string; scenes: Scene[] };
const slug = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function Playground() {
  return (
    <div className="v-page">
      <Heading level={1} size="display" tabIndex={-1} id="v-h1">Playground</Heading>
      <p className="v-lede">Cenas que juntam vários componentes, como numa tela de verdade.</p>
      {(groups as Group[]).flatMap((g) => g.scenes.map((s) => ({ group: g.title, ...s }))).map((s) => (
        <section key={`${s.group}-${s.name}`} id={slug(`${s.group}-${s.name}`)} className="v-scene">
          <h2><span>{s.group}</span> {s.name}</h2>
          <div className="v-stage">{s.render()}</div>
        </section>
      ))}
    </div>
  );
}
