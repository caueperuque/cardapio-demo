import type { Metadata } from "next";
import { Painel } from "@/components/painel/painel";
import { restaurant } from "@/data/restaurant";

export const metadata: Metadata = {
  title: `Painel · ${restaurant.name}`,
  description: "Área do restaurante para cadastrar pratos, mudar preços e marcar o que está em falta.",
  robots: { index: false, follow: false },
};

export default function PainelPage() {
  return <Painel />;
}
