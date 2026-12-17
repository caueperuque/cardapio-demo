"use client";

import { useEffect, useRef } from "react";
import type { MenuCategory } from "@/data/restaurant";

type CategoryNavProps = {
  categories: MenuCategory[];
  activeId: string | null;
};

export const CategoryNav = ({ categories, activeId }: CategoryNavProps) => {
  const listRef = useRef<HTMLUListElement>(null);

  // Centraliza a categoria atual na barra rolando só a própria barra.
  // scrollIntoView também mexe na página e interrompe a rolagem suave em andamento.
  useEffect(() => {
    const list = listRef.current;
    const link = activeId ? document.getElementById(`nav-${activeId}`) : null;
    if (!list || !link) return;

    const listBox = list.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    const left = list.scrollLeft + linkBox.left - listBox.left - (listBox.width - linkBox.width) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [activeId]);

  return (
    <nav aria-label="Categorias do cardápio" className="bar sticky top-13 z-20 border-b border-line/60">
      <ul ref={listRef} className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2">
        {categories.map(({ id, name }) => {
          const active = id === activeId;
          return (
            <li key={id} className="shrink-0">
              <a
                id={`nav-${id}`}
                href={`#${id}`}
                aria-current={active ? "true" : undefined}
                className={`flex h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors ${
                  active ? "bg-ink text-page" : "text-ink-soft hover:text-ink"
                }`}
              >
                {name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
