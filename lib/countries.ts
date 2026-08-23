import type { Locale } from "@/i18n/routing";

/**
 * Países suportados pelo seletor de DDI do formulário de pré-lançamento.
 * Arquitetura aberta: adicionar novos países aqui é suficiente — o seletor,
 * a busca, as bandeiras e as máscaras se adaptam automaticamente.
 */
export type Country = {
  /** ISO 3166-1 alpha-2 (usado pela biblioteca flag-icons) */
  iso2: string;
  /** Código internacional (DDI), sem o "+" */
  dial: string;
  name: Record<Locale, string>;
};

export const countries: Country[] = [
  { iso2: "br", dial: "55", name: { "pt-BR": "Brasil", en: "Brazil", es: "Brasil", fr: "Brésil" } },
  { iso2: "pt", dial: "351", name: { "pt-BR": "Portugal", en: "Portugal", es: "Portugal", fr: "Portugal" } },
  { iso2: "ao", dial: "244", name: { "pt-BR": "Angola", en: "Angola", es: "Angola", fr: "Angola" } },
  { iso2: "mz", dial: "258", name: { "pt-BR": "Moçambique", en: "Mozambique", es: "Mozambique", fr: "Mozambique" } },
  { iso2: "cv", dial: "238", name: { "pt-BR": "Cabo Verde", en: "Cape Verde", es: "Cabo Verde", fr: "Cap-Vert" } },
  { iso2: "us", dial: "1", name: { "pt-BR": "Estados Unidos", en: "United States", es: "Estados Unidos", fr: "États-Unis" } },
  { iso2: "ca", dial: "1", name: { "pt-BR": "Canadá", en: "Canada", es: "Canadá", fr: "Canada" } },
  { iso2: "mx", dial: "52", name: { "pt-BR": "México", en: "Mexico", es: "México", fr: "Mexique" } },
  { iso2: "ar", dial: "54", name: { "pt-BR": "Argentina", en: "Argentina", es: "Argentina", fr: "Argentine" } },
  { iso2: "cl", dial: "56", name: { "pt-BR": "Chile", en: "Chile", es: "Chile", fr: "Chili" } },
  { iso2: "co", dial: "57", name: { "pt-BR": "Colômbia", en: "Colombia", es: "Colombia", fr: "Colombie" } },
  { iso2: "pe", dial: "51", name: { "pt-BR": "Peru", en: "Peru", es: "Perú", fr: "Pérou" } },
  { iso2: "uy", dial: "598", name: { "pt-BR": "Uruguai", en: "Uruguay", es: "Uruguay", fr: "Uruguay" } },
  { iso2: "py", dial: "595", name: { "pt-BR": "Paraguai", en: "Paraguay", es: "Paraguay", fr: "Paraguay" } },
  { iso2: "bo", dial: "591", name: { "pt-BR": "Bolívia", en: "Bolivia", es: "Bolivia", fr: "Bolivie" } },
  { iso2: "ec", dial: "593", name: { "pt-BR": "Equador", en: "Ecuador", es: "Ecuador", fr: "Équateur" } },
  { iso2: "ve", dial: "58", name: { "pt-BR": "Venezuela", en: "Venezuela", es: "Venezuela", fr: "Venezuela" } },
  { iso2: "cr", dial: "506", name: { "pt-BR": "Costa Rica", en: "Costa Rica", es: "Costa Rica", fr: "Costa Rica" } },
  { iso2: "pa", dial: "507", name: { "pt-BR": "Panamá", en: "Panama", es: "Panamá", fr: "Panama" } },
  { iso2: "do", dial: "1", name: { "pt-BR": "República Dominicana", en: "Dominican Republic", es: "República Dominicana", fr: "République dominicaine" } },
  { iso2: "gt", dial: "502", name: { "pt-BR": "Guatemala", en: "Guatemala", es: "Guatemala", fr: "Guatemala" } },
  { iso2: "hn", dial: "504", name: { "pt-BR": "Honduras", en: "Honduras", es: "Honduras", fr: "Honduras" } },
  { iso2: "sv", dial: "503", name: { "pt-BR": "El Salvador", en: "El Salvador", es: "El Salvador", fr: "Salvador" } },
  { iso2: "ni", dial: "505", name: { "pt-BR": "Nicarágua", en: "Nicaragua", es: "Nicaragua", fr: "Nicaragua" } },
  { iso2: "cu", dial: "53", name: { "pt-BR": "Cuba", en: "Cuba", es: "Cuba", fr: "Cuba" } },
  { iso2: "es", dial: "34", name: { "pt-BR": "Espanha", en: "Spain", es: "España", fr: "Espagne" } },
  { iso2: "fr", dial: "33", name: { "pt-BR": "França", en: "France", es: "Francia", fr: "France" } },
  { iso2: "it", dial: "39", name: { "pt-BR": "Itália", en: "Italy", es: "Italia", fr: "Italie" } },
  { iso2: "de", dial: "49", name: { "pt-BR": "Alemanha", en: "Germany", es: "Alemania", fr: "Allemagne" } },
  { iso2: "gb", dial: "44", name: { "pt-BR": "Reino Unido", en: "United Kingdom", es: "Reino Unido", fr: "Royaume-Uni" } },
  { iso2: "ie", dial: "353", name: { "pt-BR": "Irlanda", en: "Ireland", es: "Irlanda", fr: "Irlande" } },
  { iso2: "nl", dial: "31", name: { "pt-BR": "Países Baixos", en: "Netherlands", es: "Países Bajos", fr: "Pays-Bas" } },
  { iso2: "be", dial: "32", name: { "pt-BR": "Bélgica", en: "Belgium", es: "Bélgica", fr: "Belgique" } },
  { iso2: "ch", dial: "41", name: { "pt-BR": "Suíça", en: "Switzerland", es: "Suiza", fr: "Suisse" } },
  { iso2: "at", dial: "43", name: { "pt-BR": "Áustria", en: "Austria", es: "Austria", fr: "Autriche" } },
  { iso2: "za", dial: "27", name: { "pt-BR": "África do Sul", en: "South Africa", es: "Sudáfrica", fr: "Afrique du Sud" } },
  { iso2: "ng", dial: "234", name: { "pt-BR": "Nigéria", en: "Nigeria", es: "Nigeria", fr: "Nigeria" } },
  { iso2: "ke", dial: "254", name: { "pt-BR": "Quênia", en: "Kenya", es: "Kenia", fr: "Kenya" } },
  { iso2: "gh", dial: "233", name: { "pt-BR": "Gana", en: "Ghana", es: "Ghana", fr: "Ghana" } },
  { iso2: "ma", dial: "212", name: { "pt-BR": "Marrocos", en: "Morocco", es: "Marruecos", fr: "Maroc" } },
  { iso2: "jp", dial: "81", name: { "pt-BR": "Japão", en: "Japan", es: "Japón", fr: "Japon" } },
  { iso2: "cn", dial: "86", name: { "pt-BR": "China", en: "China", es: "China", fr: "Chine" } },
  { iso2: "in", dial: "91", name: { "pt-BR": "Índia", en: "India", es: "India", fr: "Inde" } },
  { iso2: "kr", dial: "82", name: { "pt-BR": "Coreia do Sul", en: "South Korea", es: "Corea del Sur", fr: "Corée du Sud" } },
  { iso2: "au", dial: "61", name: { "pt-BR": "Austrália", en: "Australia", es: "Australia", fr: "Australie" } },
  { iso2: "nz", dial: "64", name: { "pt-BR": "Nova Zelândia", en: "New Zealand", es: "Nueva Zelanda", fr: "Nouvelle-Zélande" } },
  { iso2: "ae", dial: "971", name: { "pt-BR": "Emirados Árabes Unidos", en: "United Arab Emirates", es: "Emiratos Árabes Unidos", fr: "Émirats arabes unis" } },
];

export const defaultCountryIso = "br";

export function findCountry(iso2: string): Country {
  return (
    countries.find((c) => c.iso2 === iso2) ??
    countries.find((c) => c.iso2 === defaultCountryIso)!
  );
}

/** Ordena com o Brasil primeiro e depois alfabético no idioma ativo. */
export function sortedCountries(locale: Locale): Country[] {
  return [...countries].sort((a, b) => {
    if (a.iso2 === defaultCountryIso) return -1;
    if (b.iso2 === defaultCountryIso) return 1;
    return a.name[locale].localeCompare(b.name[locale], locale);
  });
}

/**
 * Máscara nacional por país ("#" = dígito).
 * Países sem máscara dedicada usam agrupamento genérico.
 */
const masks: Record<string, string> = {
  br: "", // tratado dinamicamente (10 ou 11 dígitos)
  pt: "### ### ###",
  es: "### ### ###",
  fr: "", // tratado dinamicamente (9 ou 10 dígitos)
  us: "(###) ###-####",
  ca: "(###) ###-####",
  mx: "## #### ####",
  ar: "## ####-####",
  cl: "# #### ####",
  co: "### ### ####",
  gb: "#### ######",
  it: "### ### ####",
  de: "#### #######",
};

export function maskFor(country: Country, digitCount: number): string {
  if (country.iso2 === "br") {
    return digitCount > 10 ? "(##) #.####-####" : "(##) ####-####";
  }
  if (country.iso2 === "fr") {
    // +33 6 12 34 56 78 (sem o 0 nacional) ou 06 12 34 56 78
    return digitCount > 9 ? "## ## ## ## ##" : "# ## ## ## ##";
  }
  return masks[country.iso2] ?? "";
}

/** Comprimento máximo de dígitos nacionais do país. */
export function maxDigitsFor(country: Country): number {
  if (country.iso2 === "br") return 11;
  if (country.iso2 === "fr") return 10;
  const m = masks[country.iso2];
  if (m) return m.split("").filter((ch) => ch === "#").length;
  return 15;
}

/** Aplica a máscara aos dígitos informados. */
export function formatNational(digits: string, country: Country): string {
  const clean = digits.replace(/\D/g, "").slice(0, maxDigitsFor(country));
  const mask = maskFor(country, clean.length);
  if (!mask) {
    // agrupamento genérico de 3
    return clean.replace(/(\d{3})(?=\d)/g, "$1 ").trim();
  }
  let out = "";
  let i = 0;
  for (const ch of mask) {
    if (i >= clean.length) break;
    out += ch === "#" ? clean[i++] : ch;
  }
  // preserva separadores já alcançados (ex.: parêntese de abertura enquanto digita)
  if (i < clean.length) out += clean.slice(i);
  return out;
}

/** Placeholder visual completo, ex.: "+55 (00) 1.2345-6789". */
export function placeholderFor(country: Country): string {
  if (country.iso2 === "br") {
    return `+${country.dial} (00) 1.2345-6789`;
  }
  const mask = maskFor(country, maxDigitsFor(country));
  if (!mask) return `+${country.dial}`;
  return `+${country.dial} ${mask.replaceAll("#", "0")}`;
}

/** Valida o número nacional de acordo com o país selecionado. */
export function isValidNational(digits: string, country: Country): boolean {
  const len = digits.length;
  if (len < 6) return false;
  switch (country.iso2) {
    case "br":
      return len === 10 || len === 11;
    case "fr":
      return len === 9 || len === 10;
    case "us":
    case "ca":
      return len === 10;
    default: {
      const max = maxDigitsFor(country);
      if (max === 15) return len <= 14;
      // países com comprimento variável (ex.: Itália, Alemanha): aceita até max
      return len >= Math.min(max - 2, 8) && len <= max;
    }
  }
}
