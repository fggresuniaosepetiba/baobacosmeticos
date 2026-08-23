import { useTranslations } from "next-intl";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import { assets } from "@/lib/assets";

export default function CrownStories() {
  const t = useTranslations("coroa");
  const images = [
    assets.photos.coroaTrancas,
    assets.photos.coroaCacheo,
    assets.photos.coroaBlackPower,
  ];

  return (
    <section className="bg-night py-24 text-ivory sm:py-32">
      <div className="container-x">
        <Reveal className="max-w-3xl">
          <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02]">
            {t("titulo")}
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
            {t("texto")}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {images.map((src, i) => (
            <Reveal key={src} delay={i * 0.12}>
              <figure>
                <div className="group relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="(min-width: 640px) 33vw, 100vw"
                    quality={82}
                    className="object-cover transition-all duration-700 ease-[var(--ease-luxe)] md:grayscale group-hover:scale-[1.04] md:group-hover:grayscale-0"
                  />
                </div>
                <figcaption className="mt-4 font-display text-sm italic leading-relaxed text-ivory/60">
                  {t.raw(`itens.${i}.legenda`) as string}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <figure className="mx-auto mt-20 max-w-3xl border-t border-gold/25 pt-14 text-center">
            <blockquote className="font-display text-[clamp(1.6rem,3.6vw,2.75rem)] italic leading-snug text-ivory/90">
              “{t("citacao")}”
            </blockquote>
            <figcaption className="mt-10 flex flex-col items-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-14 bg-gradient-to-r from-transparent via-gold to-transparent"
              />
              <span className="-rotate-2 inline-block font-script text-[clamp(1.9rem,4vw,2.9rem)] leading-none text-gold-light drop-shadow-[0_2px_18px_rgba(221,163,66,0.22)] transition-transform duration-500 ease-[var(--ease-luxe)] hover:-translate-y-0.5">
                {t("assinaturaNome")}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ivory/45">
                {t("assinaturaCargo")}
              </span>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
