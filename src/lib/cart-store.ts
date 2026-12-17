import { useSyncExternalStore } from "react";
import { allItems } from "@/data/restaurant";

/** id do item → quantidade. */
export type Cart = Readonly<Record<string, number>>;

const STORAGE_KEY = "cardapio:pedido";
const MAX_PER_ITEM = 20;
const EMPTY: Cart = Object.freeze({});
const knownIds = new Set(allItems.filter((item) => !item.unavailable).map((item) => item.id));

let cart: Cart = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/** Lê o pedido salvo, descartando itens que saíram do cardápio ou quantidades inválidas. */
const load = (): Cart => {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
    if (typeof saved !== "object" || saved === null) return EMPTY;

    const entries = Object.entries(saved).filter(
      ([id, quantity]) =>
        knownIds.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= MAX_PER_ITEM,
    );
    return entries.length > 0 ? Object.fromEntries(entries) : EMPTY;
  } catch {
    // Navegação privada ou armazenamento bloqueado: o pedido vale só para esta visita.
    return EMPTY;
  }
};

const getSnapshot = () => {
  if (!loaded) {
    loaded = true;
    cart = load();
  }
  return cart;
};

const getServerSnapshot = () => EMPTY;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const commit = (next: Cart) => {
  cart = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Sem armazenamento, o pedido segue em memória.
  }
  listeners.forEach((listener) => listener());
};

export const setQuantity = (id: string, quantity: number) => {
  const current = getSnapshot();
  const clamped = Math.max(0, Math.min(MAX_PER_ITEM, quantity));
  const rest = Object.fromEntries(Object.entries(current).filter(([key]) => key !== id));
  commit(clamped === 0 ? rest : { ...rest, [id]: clamped });
};

export const clearCart = () => commit(EMPTY);

/** Devolve o pedido guardado antes de limpar (botão "Desfazer"). */
export const restoreCart = (previous: Cart) => commit(previous);

export const useCart = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
