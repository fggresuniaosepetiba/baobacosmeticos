import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { pathAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.manifesto" });
  return {
    title: t("title"),
    description: t("description"),
    alternates: pathAlternates("/manifesto"),
  };
}

export default async function ManifestoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pageManifesto");
  const linhas = t.raw("linhas") as string[];
  const destaque = Number(t.raw("destaqueIndice"));

  return (
    <section className="bg-night pb-28 pt-24 text-ivory sm:pb-40 sm:pt-28">
      <div className="container-x max-w-4xl">
        <Reveal>
          <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
        </Reveal>

        <div className="mt-14">
          {linhas.map((linha, i) =>
            i === 0 ? (
              <Reveal key={i} y={34}>
                <h1 className="font-display text-[clamp(1.9rem,5vw,3.6rem)] italic leading-[1.18] text-gold-light">
                  {linha}
                </h1>
              </Reveal>
            ) : (
              <Reveal key={i} delay={0.04} y={34}>
                <p
                  className={
                    i === destaque
                      ? "my-8 font-display text-[clamp(1.9rem,5vw,3.6rem)] italic leading-[1.15] text-gold-light"
                      : i === linhas.length - 1
                        ? "mt-16 font-display text-[clamp(1.6rem,3.8vw,2.8rem)] leading-snug text-ivory"
                        : "font-display text-[clamp(1.35rem,3.2vw,2.2rem)] leading-snug text-ivory/85"
                  }
                >
                  {linha}
                </p>
              </Reveal>
            )
          )}
        </div>

        <Reveal delay={0.1}>
          <p className="mt-20 border-t border-gold/25 pt-8 text-[11px] font-bold uppercase tracking-[0.32em] text-gold">
            {t("assinatura")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
