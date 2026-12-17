import type { Metadata } from "next";
import { MenuPage } from "@/components/menu-page";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: `${restaurant.name} · Cardápio para consulta`,
  description: `${restaurant.kind} em ${restaurant.city}. Veja o cardápio com fotos e preços e peça ao garçom.`,
};

/** O mesmo cardápio, sem pedido: para casas que já trabalham com comanda ou garçom. */
export default function Consulta() {
  return <MenuPage ordering={false} />;
}
