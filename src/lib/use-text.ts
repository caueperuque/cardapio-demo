import { dictionaries } from "./i18n";
import { useLang } from "./lang-store";

/** Idioma atual e os textos da interface nele. */
export const useText = () => {
  const lang = useLang();
  return { lang, t: dictionaries[lang] };
};
