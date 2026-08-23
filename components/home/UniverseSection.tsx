import { useTranslations } from "next-intl";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import ButtonLink from "@/components/ui/ButtonLink";
import { assets } from "@/lib/assets";

type Item = { nome: string; descricao: string; status: string };

export default function UniverseSection() {
  const t = useTranslations("universoHome");
  const items = t.raw("itens") as Item[];
  const images = [
    assets.photos.universoHair,
    assets.photos.universoSkin,
    assets.photos.universoBody,
    assets.photos.universoBeauty,
  ];

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-end gap-8 md:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02]">
              {t("titulo")}
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-espresso/70 md:ml-auto md:text-right">
              {t("texto")}
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden border border-espresso/10 bg-espresso/10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.nome} delay={i * 0.08} className="bg-ivory">
              <article className="group h-full">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={images[i]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    quality={80}
                    className="object-cover saturate-[0.85] transition-all duration-700 ease-[var(--ease-luxe)] group-hover:scale-[1.05] group-hover:saturate-100"
                  />
                  <span
                    className={`absolute left-4 top-4 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.22em] ${
                      item.status === "AGORA" || item.status === "NOW" || item.status === "AHORA" || item.status === "MAINTENANT"
                        ? "bg-gold text-espresso"
                        : "bg-ivory/90 text-espresso/70"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl tracking-wide">{item.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/60">
                    {item.descricao}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15} className="mt-12 text-center">
          <ButtonLink href="/universo" variant="outline-dark">
            {t("cta")}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
