import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import FounderCard from "@/components/founders/FounderCard";
import ButtonLink from "@/components/ui/ButtonLink";
import { pathAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.fundadores" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pathAlternates("/fundadores"),
  };
}

export default async function FundadoresPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tf = await getTranslations("fundadores");
  const t = await getTranslations("pageFundadores");

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("titulo")} lead={t("lead")} />

      <section className="bg-ivory pb-24 pt-4 sm:pb-28">
        <div className="container-x grid gap-10 md:grid-cols-2 md:gap-12">
          <Reveal delay={0}>
            <FounderCard
              id="thayane"
              nome={tf("thayane.nome")}
              cargo={tf("thayane.cargo")}
              frase={tf("thayane.frase")}
              retratoAlt={tf("thayane.retratoAlt")}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <FounderCard
              id="joao"
              nome={tf("joao.nome")}
              cargo={tf("joao.cargo")}
              frase={tf("joao.frase")}
              retratoAlt={tf("joao.retratoAlt")}
            />
          </Reveal>
        </div>

        <div className="container-x mt-14 grid gap-8 md:grid-cols-2 md:gap-12">
          {[tf("thayane.nome"), tf("joao.nome")].map((nome) => (
            <Reveal key={nome}>
              <p className="border-t border-espresso/15 pt-4 text-sm italic leading-relaxed text-espresso/60">
                {t("bioEmBreve")} — {nome}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="container-x mt-20 text-center">
          <Reveal>
            <Eyebrow className="justify-center">{t("ctaTexto")}</Eyebrow>
            <div className="mt-8">
              <ButtonLink href="/#faca-parte" variant="solid">
                {t("cta")}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
