"use client";

import { Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { restaurant } from "@/data/restaurant";
import { useCart } from "@/lib/cart-store";
import { normalize } from "@/lib/format";
import { getOrderCount, getOrderLines, getOrderTotal } from "@/lib/order";
import { CartBar } from "./cart-bar";
import { CartSheet } from "./cart-sheet";
import { CategoryNav } from "./category-nav";
import { MenuItemRow } from "./menu-item-row";

export const Menu = () => {
  const cart = useCart();
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string | null>(restaurant.categories[0]?.id ?? null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const categories = useMemo(() => {
    const term = normalize(query.trim());
    if (!term) return restaurant.categories;

    return restaurant.categories
      .map((category) => ({
        ...category,
        items: category.items.filter((item) => normalize(`${item.name} ${item.description}`).includes(term)),
      }))
      .filter((category) => category.items.length > 0);
  }, [query]);

  const lines = getOrderLines(cart);
  const count = getOrderCount(lines);

  // Marca na barra a categoria que está passando logo abaixo dela.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "-130px 0px -65% 0px" },
    );

    categories.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, [categories]);

  return (
    <>
      <CategoryNav categories={categories} activeId={activeId} />

      {/* Com a barra do pedido fixa no rodapé, sobra espaço para o último item não ficar atrás dela. */}
      <div className={`mx-auto max-w-3xl px-5 pt-6 ${count > 0 ? "pb-32" : "pb-16"}`}>
        <label className="relative block">
          <span className="sr-only">Buscar no cardápio</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-ink-soft"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Buscar no cardápio"
            className="h-12 w-full rounded-full bg-surface pr-5 pl-11 text-[17px] placeholder:text-ink-soft focus-visible:outline-2 focus-visible:outline-accent"
          />
        </label>

        {categories.length === 0 && (
          <p className="py-16 text-center text-[17px] text-ink-soft">
            Nada encontrado para “{query.trim()}”. Tente outro nome.
          </p>
        )}

        {categories.map((category) => (
          <section key={category.id} id={category.id} aria-labelledby={`${category.id}-title`} className="pt-12">
            <h2 id={`${category.id}-title`} className="display text-[32px] sm:text-[40px]">
              {category.name}
            </h2>
            {category.note && <p className="mt-2 text-[15px] text-ink-soft">{category.note}</p>}
            <ul className="mt-3 divide-y divide-line border-t border-line">
              {category.items.map((item) => (
                <MenuItemRow key={item.id} item={item} quantity={cart[item.id] ?? 0} />
              ))}
            </ul>
          </section>
        ))}
      </div>

      {count > 0 && (
        <CartBar count={count} total={getOrderTotal(lines)} onOpen={() => dialogRef.current?.showModal()} />
      )}
      <CartSheet dialogRef={dialogRef} lines={lines} />
    </>
  );
};
