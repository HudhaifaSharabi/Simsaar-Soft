export const locales = ["en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const normalizeLocale = (value?: string): Locale =>
  locales.includes(value as Locale) ? (value as Locale) : defaultLocale;
