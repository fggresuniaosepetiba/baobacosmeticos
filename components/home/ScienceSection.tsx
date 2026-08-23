import { useTranslations } from "next-intl";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { assets } from "@/lib/assets";

export default function ScienceSection() {
  const t = useTranslations("ciencia");
  const pilares = t.raw("pilares") as { numero: string; nome: string }[];
  const tituloLinhas = t("titulo").split("\n");

  return (
    <section className="bg-night py-24 text-ivory sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden lg:aspect-[5/6]">
            <Image
              src={assets.photos.ciencia}
              alt={t("altImagem")}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={82}
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-night/60 via-transparent to-transparent"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-4 -left-4 hidden h-28 w-28 border-b border-l border-gold/40 lg:block"
          />
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.06]">
              {tituloLinhas.map((linha, i) => (
                <span key={i} className={i === 1 ? "block italic text-gold-light" : "block"}>
                  {linha}
                </span>
              ))}
            </h2>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-ivory/75 sm:text-lg">
              {t("paragrafo1")}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/75 sm:text-lg">
              {t("paragrafo2")}
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-12 grid grid-cols-2 gap-x-10 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-5">
              {pilares.map((p) => (
                <li
                  key={p.numero}
                  className="border-t border-ivory/15 pt-5 pr-3 last:pr-0"
                >
                  <span className="text-[11px] font-bold tracking-[0.24em] text-gold">
                    {p.numero}
                  </span>
                  <p className="mt-3 text-sm font-semibold uppercase leading-relaxed tracking-[0.14em] text-ivory/85">
                    {p.nome}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
