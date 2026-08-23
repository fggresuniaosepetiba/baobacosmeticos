import { useTranslations } from "next-intl";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import ButtonLink from "@/components/ui/ButtonLink";
import { Plus } from "lucide-react";

export default function FirstChapter() {
  const t = useTranslations("capitulo");
  const needs = t.raw("necessidades") as string[];

  return (
    <section className="relative overflow-hidden bg-bark py-24 text-ivory sm:py-32">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-8 select-none font-display text-[clamp(7rem,22vw,19rem)] leading-none text-ivory/[0.04]"
      >
        01
      </span>

      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.05]">
            {t("titulo")}
          </h2>
          <p className="mt-7 max-w-lg text-base leading-relaxed text-ivory/75 sm:text-lg">
            {t("texto")}
          </p>

          <div className="mt-9 inline-flex items-center gap-2 rounded-full border border-gold/50 px-5 py-2.5 text-[11px] font-bold tracking-[0.26em] text-gold-light">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            {t("selo")}
          </div>
        </Reveal>

        <Reveal delay={0.15} className="lg:pt-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">
            {t("listaTitulo")}
          </p>
          <ul className="mt-6 divide-y divide-ivory/10 border-y border-ivory/10">
            {needs.map((need) => (
              <li key={need} className="flex items-center gap-4 py-4">
                <Plus size={15} strokeWidth={2} className="text-gold" aria-hidden="true" />
                <span className="font-display text-lg tracking-wide text-ivory/90">
                  {need}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-7 max-w-md font-display text-base italic leading-relaxed text-ivory/55">
            {t("nota")}
          </p>
          <div className="mt-9">
            <ButtonLink href="/loja" variant="outline-light">
              {t("ctaLoja")}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
