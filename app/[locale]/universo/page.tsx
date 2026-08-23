import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import PageHero from "@/components/sections/PageHero";
import Reveal from "@/components/ui/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";
import { assets } from "@/lib/assets";
import { pathAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.universo" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pathAlternates("/universo"),
  };
}

const imagens = [
  { src: assets.photos.universoHair, altKey: "haircare" },
  { src: assets.photos.universoSkin, altKey: "skincare" },
  { src: assets.photos.universoBody, altKey: "bodycare" },
  { src: assets.photos.universoBeauty, altKey: "beauty" },
];

export default async function UniversoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pageUniverso");
  const alts = t.raw("alts") as Record<string, string>;
  const expansoes = t.raw("expansoes") as {
    nome: string;
    status: string;
    selo: string;
    titulo: string;
    texto: string;
  }[];

  return (
    <>
      <PageHero eyebrow={t("eyebrow")} title={t("titulo")} lead={t("lead")} />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="container-x flex flex-col gap-20 sm:gap-28">
          {expansoes.map((exp, i) => (
            <Reveal key={exp.nome}>
              <article
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-night sm:aspect-[5/4] lg:aspect-[4/5]">
                  <Image
                    src={imagens[i].src}
                    alt={alts[imagens[i].altKey]}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    quality={82}
                    className="object-cover"
                  />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`px-3 py-1 text-[10px] font-bold uppercase tracking-[0.26em] ${
                        exp.status === "AGORA"
                          ? "bg-gold text-night"
                          : exp.status === "PRÓXIMO" || exp.status === "NEXT"
                            ? "border border-gold-deep/60 text-gold-deep"
                            : "border border-espresso/25 text-espresso/50"
                      }`}
                    >
                      {exp.status}
                    </span>
                    {exp.selo && (
                      <span className="animate-pulse px-3 py-1 text-[10px] font-bold uppercase tracking-[0.26em] bg-night text-gold-light">
                        {exp.selo}
                      </span>
                    )}
                  </div>

                  <p className="mt-6 font-display text-sm italic tracking-wide text-clay">
                    {exp.nome}
                  </p>
                  <h2 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.9rem)] leading-tight text-espresso">
                    {exp.titulo}
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-relaxed text-espresso/70">
                    {exp.texto}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-night py-24 text-center text-ivory sm:py-28">
        <div className="container-x max-w-3xl">
          <Reveal>
            <h2 className="font-display text-[clamp(1.7rem,4vw,3rem)] italic leading-snug">
              {t("encerramento")}
            </h2>
            <div className="mt-10">
              <ButtonLink href="/#faca-parte" variant="gold">
                {t("cta")}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
