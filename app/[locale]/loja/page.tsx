import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import PreLaunch from "@/components/sections/PreLaunch";
import { pathAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.loja" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pathAlternates("/loja"),
  };
}

export default async function LojaPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pageLoja");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("titulo")} />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <span className="animate-pulse inline-block bg-night px-4 py-2 text-[11px] font-bold uppercase tracking-[0.3em] text-gold-light">
              {t("selo")}
            </span>
            <p className="mt-10 font-display text-[clamp(1.35rem,2.8vw,2.1rem)] leading-snug text-espresso">
              {t("texto1")}
            </p>
            <p className="mt-6 text-base leading-relaxed text-espresso/70 sm:text-lg">
              {t("texto2")}
            </p>
          </Reveal>
        </div>
      </section>

      <PreLaunch />
    </>
  );
}
