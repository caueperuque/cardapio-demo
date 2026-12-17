import { restaurant, type MenuItem, type ServiceMode } from "@/data/restaurant";
import type { Cart } from "./cart-store";
import { formatPrice } from "./format";

export type OrderLine = { item: MenuItem; quantity: number; total: number };

export type OrderDetails = {
  mode: ServiceMode;
  name: string;
  /** Número da mesa ou endereço de entrega, conforme o modo. */
  place: string;
  notes: string;
};

export const serviceLabels: Record<ServiceMode, string> = {
  mesa: "Na mesa",
  retirada: "Retirada",
  entrega: "Entrega",
};

/**
 * Linhas do pedido na ordem do cardápio, para o cliente reconhecer o que escolheu.
 * Item que saiu do cardápio ou ficou em falta depois de adicionado não entra.
 */
export const getOrderLines = (cart: Cart, items: readonly MenuItem[]): OrderLine[] =>
  items
    .filter((item) => cart[item.id] > 0 && !item.unavailable)
    .map((item) => ({ item, quantity: cart[item.id], total: item.price * cart[item.id] }));

export const getOrderTotal = (lines: OrderLine[]) => lines.reduce((sum, line) => sum + line.total, 0);

export const getOrderCount = (lines: OrderLine[]) => lines.reduce((sum, line) => sum + line.quantity, 0);

const describePlace = ({ mode, place }: OrderDetails) => {
  if (mode === "mesa") return place ? `Mesa ${place}` : "Na mesa";
  if (mode === "entrega") return place ? `Entrega: ${place}` : "Entrega";
  return "Retirada no balcão";
};

/** Texto do pedido como chega no WhatsApp do restaurante (asteriscos viram negrito lá). */
export const buildOrderMessage = (lines: OrderLine[], details: OrderDetails) => {
  const parts = [
    `*Pedido · ${restaurant.name}*`,
    "",
    ...lines.map(({ item, quantity, total }) => `${quantity}x ${item.name} · ${formatPrice(total)}`),
    "",
    `*Total: ${formatPrice(getOrderTotal(lines))}*`,
    describePlace(details),
  ];

  if (details.name.trim()) parts.push(`Nome: ${details.name.trim()}`);
  if (details.notes.trim()) parts.push(`Observações: ${details.notes.trim()}`);

  return parts.join("\n");
};

export const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(message)}`;
