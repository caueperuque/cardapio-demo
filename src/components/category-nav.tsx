"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import type { MenuCategory } from "@/data/restaurant";
import { categoryText } from "@/data/translations";
import { useText } from "@/lib/use-text";

type CategoryNavProps = {
  categories: MenuCategory[];
  activeId: string | null;
};

/** Cabeçalho + barra de categorias: onde o título da seção para depois da rolagem. */
const SECTION_OFFSET = 120;
/** Tempo para o teclado do celular terminar de descer antes de rolar a página. */
const KEYBOARD_CLOSE_WAIT = 350;

export const CategoryNav = ({ categories, activeId }: CategoryNavProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const { lang, t } = useText();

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

  // A rolagem até a seção é feita aqui, e não pelo link, por causa do celular: tocar em uma
  // categoria com a busca em foco fecha o teclado, e rolar a página enquanto ele desce deixa
  // as barras fixas desenhadas no lugar errado (o "borrão" no cabeçalho do iPhone).
  const goToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();

    const focused = document.activeElement;
    const typing = focused instanceof HTMLElement && focused.matches("input, textarea");
    if (typing) focused.blur();

    const scroll = () => {
      const top = window.scrollY + section.getBoundingClientRect().top - SECTION_OFFSET;
      window.scrollTo({ top, behavior: "smooth" });
      window.history.replaceState(window.history.state, "", `#${id}`);
    };

    if (typing && window.matchMedia("(pointer: coarse)").matches) window.setTimeout(scroll, KEYBOARD_CLOSE_WAIT);
    else scroll();
  };

  return (
    <nav aria-label={t.categories} className="bar sticky top-13 z-20 border-b border-line/60">
      <ul ref={listRef} className="no-scrollbar mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2">
        {categories.map((category) => {
          const { id } = category;
          const active = id === activeId;
          return (
            <li key={id} className="shrink-0">
              <a
                id={`nav-${id}`}
                href={`#${id}`}
                onClick={(event) => goToSection(event, id)}
                aria-current={active ? "true" : undefined}
                className={`flex h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors ${
                  active ? "bg-ink text-page" : "text-ink-soft hover:text-ink"
                }`}
              >
                {categoryText(category, lang).name}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
