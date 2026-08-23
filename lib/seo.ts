import { defaultLocale, locales } from "@/i18n/routing";

export function siteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

/**
 * Constrói canonical + hreflang para uma rota.
 * pt-BR roda sem prefixo; en/es com prefixo (/en, /es).
 */
export function pathAlternates(path: string) {
  const base = siteUrl();
  const clean = path === "/" ? "" : path;

  const languages: Record<string, string> = {};
  for (const locale of locales) {
    const prefix = locale === defaultLocale ? "" : `/${locale}`;
    languages[locale] = `${base}${prefix}${clean || "/"}`;
  }
  languages["x-default"] = `${base}${clean || "/"}`;

  return {
    canonical: `${base}${clean || "/"}`,
    languages,
  };
}

export function ogLocale(locale: string): string {
  switch (locale) {
    case "pt-BR":
      return "pt_BR";
    case "es":
      return "es_ES";
    case "fr":
      return "fr_FR";
    default:
      return "en_US";
  }
}
