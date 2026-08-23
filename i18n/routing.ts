import { defineRouting } from "next-intl/routing";

export const locales = ["pt-BR", "en", "es", "fr"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt-BR";

export const localeFlags: Record<Locale, string> = {
  "pt-BR": "br",
  en: "us",
  es: "es",
  fr: "fr",
};

export const localeAriaLabels: Record<Locale, string> = {
  "pt-BR": "Português do Brasil",
  en: "English",
  es: "Español",
  fr: "Français",
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: "as-needed",
});
