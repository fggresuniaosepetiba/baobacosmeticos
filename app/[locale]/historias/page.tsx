import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import ButtonLink from "@/components/ui/ButtonLink";
import { pathAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.historias" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pathAlternates("/historias"),
  };
}

export default async function HistoriasPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pageHistorias");
  const categorias = t.raw("categorias") as string[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("titulo")} lead={t("lead")} />

      <section className="bg-ivory py-24 sm:py-28">
        <div className="container-x max-w-3xl">
          <Reveal>
            <Eyebrow>{t("categoriasTitulo")}</Eyebrow>
            <ul className="mt-8 flex flex-wrap gap-3" aria-label={t("categoriasTitulo")}>
              {categorias.map((cat) => (
                <li
                  key={cat}
                  className="border border-espresso/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-espresso/70"
                >
                  {cat}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-16 border border-dashed border-espresso/25 bg-ivory-soft px-8 py-14 text-center sm:px-14">
              <p className="font-display text-xl italic text-clay sm:text-2xl">
                {t("emBreve")}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-16 text-center">
              <Eyebrow className="justify-center">{t("ctaTexto")}</Eyebrow>
              <div className="mt-8">
                <ButtonLink href="/#faca-parte" variant="solid">
                  {t("cta")}
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
