import { useSyncExternalStore } from "react";
import { restaurant, type MenuCategory, type MenuItem } from "@/data/restaurant";

/**
 * Cardápio em uso: começa com o de restaurant.ts e guarda o que o painel alterar.
 * Na demonstração fica no navegador (localStorage). No site de um cliente, só este arquivo
 * muda: as mesmas funções passam a ler e gravar em um banco de dados.
 */

const STORAGE_KEY = "cardapio:itens";
const SEED: readonly MenuCategory[] = restaurant.categories;

let menu: readonly MenuCategory[] = SEED;
let loaded = false;
const listeners = new Set<() => void>();

const isItem = (value: unknown): value is MenuItem => {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.name === "string" &&
    typeof item.description === "string" &&
    Number.isInteger(item.price)
  );
};

/** Lê o cardápio salvo; as categorias são sempre as do restaurante, só os itens mudam. */
const load = (): readonly MenuCategory[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED;

    const saved: unknown = JSON.parse(raw);
    if (typeof saved !== "object" || saved === null) return SEED;

    const byCategory = saved as Record<string, unknown>;
    return SEED.map((category) => {
      const items = byCategory[category.id];
      return { ...category, items: Array.isArray(items) ? items.filter(isItem) : [] };
    });
  } catch {
    return SEED;
  }
};

const getSnapshot = () => {
  if (!loaded) {
    loaded = true;
    menu = load();
  }
  return menu;
};

const getServerSnapshot = () => SEED;

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Grava e avisa a tela. Devolve false quando o navegador recusa (armazenamento cheio). */
const commit = (next: readonly MenuCategory[]) => {
  try {
    const byCategory = Object.fromEntries(next.map(({ id, items }) => [id, items]));
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(byCategory));
  } catch {
    return false;
  }
  menu = next;
  listeners.forEach((listener) => listener());
  return true;
};

const withoutItem = (categories: readonly MenuCategory[], id: string) =>
  categories.map((category) => ({ ...category, items: category.items.filter((item) => item.id !== id) }));

/** Cria ou atualiza um item. Ao editar, ele mantém a posição se continuar na mesma categoria. */
export const saveItem = (item: MenuItem, categoryId: string) => {
  const current = getSnapshot();
  const previous = current.find((category) => category.items.some(({ id }) => id === item.id));

  if (previous?.id === categoryId) {
    return commit(
      current.map((category) =>
        category.id === categoryId
          ? { ...category, items: category.items.map((existing) => (existing.id === item.id ? item : existing)) }
          : category,
      ),
    );
  }

  return commit(
    withoutItem(current, item.id).map((category) =>
      category.id === categoryId ? { ...category, items: [...category.items, item] } : category,
    ),
  );
};

export const setItemUnavailable = (id: string, unavailable: boolean) =>
  commit(
    getSnapshot().map((category) => ({
      ...category,
      items: category.items.map((item) => (item.id === id ? { ...item, unavailable } : item)),
    })),
  );

export const deleteItem = (id: string) => commit(withoutItem(getSnapshot(), id));

/** Volta ao cardápio de exemplo. */
export const resetMenu = () => {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Sem armazenamento não havia nada salvo.
  }
  menu = SEED;
  listeners.forEach((listener) => listener());
};

export const createItemId = () => `item-${Date.now().toString(36)}`;

export const flattenItems = (categories: readonly MenuCategory[]) => categories.flatMap((category) => category.items);

export const useMenu = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
