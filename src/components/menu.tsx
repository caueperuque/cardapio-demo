"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { restaurant } from "@/data/restaurant";
import { categoryText, itemText } from "@/data/translations";
import { useCart } from "@/lib/cart-store";
import { flattenItems, useMenu } from "@/lib/menu-store";
import { openWithHistory, releaseHistory } from "@/lib/dialog-history";
import { normalize } from "@/lib/format";
import { getOrderCount, getOrderLines, getOrderTotal, type OrderDetails } from "@/lib/order";
import { CartBar } from "./cart-bar";
import { CartSheet } from "./cart-sheet";
import { CategoryNav } from "./category-nav";
import { ItemSheet } from "./item-sheet";
import { MenuItemRow } from "./menu-item-row";
import { OrderPanel } from "./order-panel";
import { useText } from "@/lib/use-text";

/** Distância do topo, em px, a partir da qual uma seção conta como a atual (barras fixas + folga). */
const ACTIVE_LINE = 140;
/** Altura do cabeçalho fixo mais um respiro: onde a busca para ao ganhar foco no celular. */
const SEARCH_TOP_GAP = 64;
const ORDER_DIALOG = "pedido";
const ITEM_DIALOG = "prato";

type MenuProps = {
  /** false = cardápio só para consulta, sem montar pedido. */
  ordering: boolean;
};

export const Menu = ({ ordering }: MenuProps) => {
  const cart = useCart();
  const menu = useMenu();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(restaurant.categories[0]?.id ?? null);
  const [details, setDetails] = useState<OrderDetails>({
    mode: restaurant.serviceModes[0],
    name: "",
    place: "",
    notes: "",
  });
  const dialogRef = useRef<HTMLDialogElement>(null);
  const itemDialogRef = useRef<HTMLDialogElement>(null);
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const searchTimer = useRef(0);
  const { lang, t } = useText();

  const categories = useMemo(() => {
    const term = normalize(query.trim());
    // Categoria sem itens (o dono excluiu todos) não aparece no cardápio.
    const filled = menu.filter((category) => category.items.length > 0);
    if (!term) return filled;

    return filled
      .map((category) => ({
        ...category,
        // Procura no idioma em uso e no original: o turista busca "pollo", o garçom diz "frango".
        items: category.items.filter((item) => {
          const text = itemText(item, lang);
          return normalize(`${text.name} ${text.description} ${item.name} ${item.description}`).includes(term);
        }),
      }))
      .filter((category) => category.items.length > 0);
  }, [query, lang, menu]);

  const items = flattenItems(menu);
  const lines = getOrderLines(cart, items);
  const openItem = items.find((item) => item.id === openItemId) ?? null;
  const count = getOrderCount(lines);
  const resultCount = categories.reduce((sum, category) => sum + category.items.length, 0);

  // Marca na barra a categoria cujo título já passou da linha logo abaixo das barras fixas.
  // A conta é feita pela posição de rolagem (uma vez por quadro), então o resultado é sempre
  // o mesmo para a mesma posição e a marcação não oscila entre duas seções.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = categories[0]?.id ?? null;

      for (const { id } of categories) {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? Infinity;
        if (top <= ACTIVE_LINE || atBottom) current = id;
      }
      setActiveId(current);
    };

    const schedule = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [categories]);

  // Voltar do celular com o pedido ou um prato aberto fecha o que está aberto, em vez de sair do site.
  useEffect(() => {
    const closeDialogs = () => {
      dialogRef.current?.close();
      itemDialogRef.current?.close();
    };
    window.addEventListener("popstate", closeDialogs);
    return () => window.removeEventListener("popstate", closeDialogs);
  }, []);

  const panel = <OrderPanel cart={cart} lines={lines} details={details} onDetailsChange={setDetails} />;

  return (
    <>
      <div className="mx-auto max-w-6xl px-5 pt-3 pb-3">
        <label className="relative block md:max-w-sm">
          <span className="sr-only">{t.search}</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            enterKeyHint="search"
            // No celular: sobe a busca para junto do cabeçalho, para sobrar espaço para o resultado
            // acima do teclado, e "buscar" no teclado o recolhe.
            onFocus={(event) => {
              const field = event.currentTarget;
              if (!window.matchMedia("(pointer: coarse)").matches) return;
              searchTimer.current = window.setTimeout(() => {
                const top = window.scrollY + field.getBoundingClientRect().top - SEARCH_TOP_GAP;
                window.scrollTo({ top, behavior: "smooth" });
              }, 300);
            }}
            // Saiu da busca antes disso (tocou em uma categoria, por exemplo): não rola mais.
            onBlur={() => window.clearTimeout(searchTimer.current)}
            onKeyDown={(event) => event.key === "Enter" && event.currentTarget.blur()}
            className="h-11 w-full rounded-full border border-field bg-surface pr-5 pl-11 text-[16px] placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-accent"
          />
        </label>
        <p role="status" className="sr-only">
          {query.trim() ? t.results(resultCount) : ""}
        </p>
      </div>

      <CategoryNav categories={categories} activeId={activeId} />

      {/* Com a barra do pedido fixa no rodapé, sobra espaço para o último item não ficar atrás dela. */}
      <div
        className={`mx-auto max-w-6xl px-5 lg:pb-16 ${count > 0 && ordering ? "pb-32" : "pb-16"} ${
          ordering ? "lg:grid lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-10" : ""
        }`}
      >
        <div>
          {categories.length === 0 && (
            <p className="py-16 text-center text-[17px] text-ink-soft">{t.notFound(query.trim())}</p>
          )}

          {categories.map((category) => {
            const text = categoryText(category, lang);
            return (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className="pt-7 first:pt-4 sm:pt-10"
              >
                <h2 id={`${category.id}-title`} className="display text-[28px] sm:text-[36px]">
                  {text.name}
                </h2>
                {text.note && <p className="mt-1.5 text-[15px] text-ink-soft">{text.note}</p>}
                <ul
                  className={`mt-3 grid border-t border-line md:grid-cols-2 md:gap-x-8 ${
                    ordering ? "" : "lg:grid-cols-3"
                  }`}
                >
                  {category.items.map((item) => (
                    <MenuItemRow
                      key={item.id}
                      item={item}
                      quantity={cart[item.id] ?? 0}
                      ordering={ordering}
                      onOpen={() => {
                        setOpenItemId(item.id);
                        openWithHistory(itemDialogRef.current, ITEM_DIALOG);
                      }}
                    />
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {ordering && (
          // Desktop: o pedido fica sempre à vista ao lado do cardápio, sem precisar abrir nada.
          <aside aria-label={t.yourOrder} className="hidden lg:block">
            <div className="sticky top-32 mt-10 flex max-h-[calc(100dvh-10rem)] flex-col overflow-hidden rounded-3xl border border-line">
              <h2 className="border-b border-line px-5 py-4 text-xl font-semibold tracking-tight">{t.yourOrder}</h2>
              {panel}
            </div>
          </aside>
        )}
      </div>

      <ItemSheet
        dialogRef={itemDialogRef}
        item={openItem}
        quantity={openItem ? (cart[openItem.id] ?? 0) : 0}
        ordering={ordering}
        onClosed={() => releaseHistory(ITEM_DIALOG)}
      />

      {ordering && (
        <>
          {count > 0 && (
            <CartBar
              count={count}
              total={getOrderTotal(lines)}
              onOpen={() => openWithHistory(dialogRef.current, ORDER_DIALOG)}
            />
          )}
          <CartSheet dialogRef={dialogRef} onClosed={() => releaseHistory(ORDER_DIALOG)}>
            {panel}
          </CartSheet>
        </>
      )}
    </>
  );
};
