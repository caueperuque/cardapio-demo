import { useSyncExternalStore } from "react";

export const LANGS = ["pt", "es", "en"] as const;
export type Lang = (typeof LANGS)[number];

export const langNames: Record<Lang, string> = { pt: "Português", es: "Español", en: "English" };
const htmlLang: Record<Lang, string> = { pt: "pt-BR", es: "es", en: "en" };

const STORAGE_KEY = "cardapio:idioma";
const listeners = new Set<() => void>();
let current: Lang | null = null;

const isLang = (value: unknown): value is Lang => LANGS.includes(value as Lang);

/** Idioma escolhido antes; na primeira visita, o do aparelho (turista já abre no idioma dele). */
const detect = (): Lang => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) return saved;
  } catch {
    // Sem armazenamento: segue pelo idioma do aparelho.
  }
  const device = window.navigator.language.slice(0, 2).toLowerCase();
  return isLang(device) ? device : "pt";
};

const getSnapshot = () => {
  if (current === null) {
    current = detect();
    document.documentElement.lang = htmlLang[current];
  }
  return current;
};

// O HTML do servidor sai em português; o idioma do visitante entra depois da hidratação.
const getServerSnapshot = (): Lang => "pt";

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const setLang = (lang: Lang) => {
  current = lang;
  document.documentElement.lang = htmlLang[lang];
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Sem armazenamento, a escolha vale só para esta visita.
  }
  listeners.forEach((listener) => listener());
};

export const useLang = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
