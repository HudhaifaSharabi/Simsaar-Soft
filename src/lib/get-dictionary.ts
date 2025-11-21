import type { Locale } from "@/lib/i18n";

type Dictionaries = Record<string, string>;

type DictionaryLoader = () => Promise<Dictionaries>;

const FALLBACK_LOCALE: Locale = "en";

const dictionaries: Record<Locale, DictionaryLoader> = {
  en: () => import("@/locales/en.json").then((mod) => mod.default),
  ar: () => import("@/locales/ar.json").then((mod) => mod.default),
};

export const getDictionary = async (locale: Locale): Promise<Dictionaries> => {
  const fallback = await dictionaries[FALLBACK_LOCALE]();
  if (locale === FALLBACK_LOCALE) {
    return fallback;
  }

  try {
    const partial = await dictionaries[locale]();
    return { ...fallback, ...partial };
  } catch {
    return fallback;
  }
};
