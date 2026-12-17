import Image from "next/image";
import type { MenuItem } from "@/data/restaurant";
import { DishArt } from "./dish-art";

type DishPhotoProps = {
  item: Pick<MenuItem, "image" | "art">;
  /** Largura em que a foto aparece, para o navegador baixar o tamanho certo. */
  sizes: string;
};

/** Foto do prato; sem foto, a ilustração de exemplo; sem nenhuma das duas, nada. */
export const DishPhoto = ({ item, sizes }: DishPhotoProps) => {
  if (item.image?.startsWith("data:")) {
    // Foto enviada pelo painel da demonstração: já vem reduzida e fica no próprio navegador.
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={item.image} alt="" className="size-full object-cover" />;
  }
  if (item.image) return <Image src={item.image} alt="" fill sizes={sizes} className="object-cover" />;
  if (item.art) return <DishArt kind={item.art} />;
  return null;
};
