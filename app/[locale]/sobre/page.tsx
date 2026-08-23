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
  const t = await getTranslations({ locale, namespace: "meta.sobre" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pathAlternates("/sobre"),
  };
}

export default async function SobrePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pageSobre");
  const blocos = t.raw("blocos") as { titulo: string; texto: string }[];
  const filosofia = t.raw("filosofia") as { termo: string; definicao: string }[];
  const declaracaoLinhas = t("declaracao").split("\n");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title="A BAOBÁ."
        lead={t("introducao")}
      />

      <section className="bg-ivory pb-24 sm:pb-28">
        <div className="container-x">
          <Reveal>
            <h2 className="max-w-5xl font-display text-[clamp(1.7rem,4.4vw,3.4rem)] leading-[1.12] text-espresso">
              {declaracaoLinhas.map((linha, i) => (
                <span key={i} className={i > 0 ? "block italic text-clay" : "block"}>
                  {linha}
                </span>
              ))}
            </h2>
          </Reveal>

          <div className="mt-20 grid gap-14 md:grid-cols-3 md:gap-10">
            {blocos.map((bloco, i) => (
              <Reveal key={bloco.titulo} delay={i * 0.1}>
                <article className="border-t border-espresso/15 pt-6">
                  <span className="text-[11px] font-bold tracking-[0.24em] text-gold-deep">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-2xl">{bloco.titulo}</h3>
                  <p className="mt-4 text-base leading-relaxed text-espresso/70">
                    {bloco.texto}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-night py-24 text-ivory sm:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <Reveal>
            <Eyebrow tone="light">{t("filosofiaTitulo")}</Eyebrow>
          </Reveal>
          <dl>
            {filosofia.map((item, i) => (
              <Reveal key={item.termo} delay={i * 0.07}>
                <div className="grid gap-2 border-b border-ivory/10 py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
                  <dt className="font-display text-2xl italic text-gold-light">
                    {item.termo}
                  </dt>
                  <dd className="text-base leading-relaxed text-ivory/75">
                    {item.definicao}
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ivory py-24 sm:py-28">
        <div className="container-x max-w-3xl text-center">
          <Reveal>
            <Eyebrow className="justify-center">{t("encontrosTitulo")}</Eyebrow>
            <p className="mt-8 font-display text-[clamp(1.35rem,2.6vw,2rem)] leading-snug text-espresso">
              {t("encontrosTexto")}
            </p>
            <div className="mt-10">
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
