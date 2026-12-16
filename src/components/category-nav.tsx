"use client";

import { useEffect } from "react";
import type { MenuCategory } from "@/data/restaurant";

type CategoryNavProps = {
  categories: MenuCategory[];
  activeId: string | null;
};

export const CategoryNav = ({ categories, activeId }: CategoryNavProps) => {
  // Mantém a categoria atual visível na barra quando ela rola para fora da tela.
  useEffect(() => {
    if (!activeId) return;
    document.getElementById(`nav-${activeId}`)?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [activeId]);

  return (
    <nav aria-label="Categorias do cardápio" className="bar sticky top-13 z-20 border-b border-line/60">
      <ul className="no-scrollbar mx-auto flex max-w-3xl gap-1 overflow-x-auto px-3 py-2">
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
