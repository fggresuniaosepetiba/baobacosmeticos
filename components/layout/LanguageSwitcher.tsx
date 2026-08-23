"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { locales, localeFlags, localeAriaLabels, type Locale } from "@/i18n/routing";
import { usePathname, useRouter } from "@/lib/navigation";

export default function LanguageSwitcher() {
  const t = useTranslations("intl");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale || pending) return;
    startTransition(() => {
      router.replace(pathname, { locale: next });
    });
  }

  return (
    <nav
      aria-label={t("trocarIdioma")}
      className={`flex items-center gap-2.5 ${pending ? "opacity-60" : ""}`}
    >
      {locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchTo(code)}
            aria-label={localeAriaLabels[code]}
            aria-current={active ? "true" : undefined}
            title={localeAriaLabels[code]}
            className="group cursor-pointer rounded-full p-0.5 transition-opacity duration-300 hover:opacity-100"
          >
            <span
              aria-hidden="true"
              className={`fi fi-${localeFlags[code]} block h-[15px] w-[22px] rounded-[2px] bg-cover bg-no-repeat shadow-[0_0_0_1px_rgba(247,243,239,0.18)] transition-all duration-300 ease-[var(--ease-luxe)] group-hover:saturate-100 ${
                active ? "saturate-100" : "saturate-0 opacity-55 group-hover:opacity-90"
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
