import type { ReactNode } from "react";

/** Fotos do Unsplash usadas nos exemplos. Licença Unsplash: uso livre, crédito é cortesia que a gente faz questão. */
const utm = "?utm_source=yorgute_ds&utm_medium=referral";
export const UNSPLASH = "https://unsplash.com/" + utm;

type Foto = { autor: string; perfil: string; pagina: string };
export const FOTOS: Record<string, Foto> = {
  surf: { autor: "Miguel A Amutio", perfil: "amutiomi", pagina: "a-man-riding-a-wave-on-top-of-a-surfboard-SsDiCTP9U5s" },
  bh: { autor: "Alvaro Guerrero", perfil: "alvarosgm", pagina: "a-view-of-a-city-with-mountains-in-the-background-mGUHn-CBB6c" },
  niemeyer: { autor: "Luiz Felipe S. C.", perfil: "luizfelipebh", pagina: "pink-tree-near-building-lduNayjNYck" },
  ana: { autor: "Alwin Thomas", perfil: "alwyeeee", pagina: "woman-in-orange-shirt-smiling-PmLxiS1uhbA" },
  bia: { autor: "Mathilda Khoo", perfil: "mcthilda", pagina: "smiling-woman-sdRi6boBozA" },
  duda: { autor: "Brooke Cagle", perfil: "brookecagle", pagina: "smiling-woman-raising-hands-6mlAfBZFKmM" },
};

/** Quais fotos aparecem em cada página de componente. */
export const FOTOS_POR_PAGINA: Record<string, string[]> = {
  Avatar: ["ana", "bia", "duda"],
  AvatarGroup: ["ana", "bia", "duda"],
  Image: ["niemeyer"],
  Cover: ["surf"],
  Card: ["bh"],
  Masonry: ["bh", "niemeyer", "surf", "duda"],
  Carousel: ["surf", "bh", "niemeyer", "duda"],
  ImageCropper: ["ana"],
  Notebook: ["surf"],
};

export const PHOSPHOR = {
  site: "https://phosphoricons.com/",
  repo: "https://github.com/phosphor-icons/react",
};

export function creditoFoto(id: string): ReactNode {
  const f = FOTOS[id];
  return <a href={`https://unsplash.com/photos/${f.pagina}${utm}`}>{f.autor}</a>;
}
