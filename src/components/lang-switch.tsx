"use client";

import { LANGS, langNames, setLang } from "@/lib/lang-store";
import { useText } from "@/lib/use-text";

/** Troca de idioma: três opções sempre à vista, porque turista não procura em menu. */
export const LangSwitch = () => {
  const { lang, t } = useText();

  return (
    <div role="group" aria-label={t.language} className="flex items-center rounded-full bg-surface p-0.5">
      {LANGS.map((option) => (
        <button
          key={option}
          type="button"
          lang={option}
          onClick={() => setLang(option)}
          aria-pressed={option === lang}
          // Área de toque de 44 px de altura; o desenho da pílula é menor, por isso o relevo fica no ::before.
          className="relative flex h-11 w-11 cursor-pointer items-center justify-center text-[13px] font-semibold text-ink-soft uppercase before:absolute before:inset-x-0 before:inset-y-1.5 before:rounded-full aria-pressed:text-ink aria-pressed:before:bg-page aria-pressed:before:shadow-sm"
        >
          <span className="relative">
            {option}
            {/* Nome por extenso para leitor de tela; na tela vai só a sigla. */}
            <span className="sr-only"> {langNames[option]}</span>
          </span>
        </button>
      ))}
    </div>
  );
};
