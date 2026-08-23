import type { MetadataRoute } from "next";
import { locales, defaultLocale } from "@/i18n/routing";
import { siteUrl } from "@/lib/seo";

const rotas = [
  "",
  "/sobre",
  "/manifesto",
  "/universo",
  "/fundadores",
  "/loja",
  "/historias",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const rota of rotas) {
    for (const locale of locales) {
      const prefix = locale === defaultLocale ? "" : `/${locale}`;
      const url = `${base}${prefix}${rota || "/"}`;
      entries.push({
        url,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: rota === "" ? 1 : 0.7,
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [
              l,
              `${base}${l === defaultLocale ? "" : `/${l}`}${rota || "/"}`,
            ]),
          ),
        },
      });
    }
  }

  return entries;
}
