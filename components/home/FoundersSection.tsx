import { useTranslations } from "next-intl";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import ButtonLink from "@/components/ui/ButtonLink";
import FounderCard from "@/components/founders/FounderCard";

export default function FoundersSection() {
  const t = useTranslations("fundadores");

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <Eyebrow>{t("eyebrow")}</Eyebrow>
            <h2 className="mt-6 font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02]">
              {t("titulo")}
            </h2>
          </div>
          <p className="max-w-sm pb-2 text-base leading-relaxed text-espresso/65">
            {t("texto")}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:gap-12">
          <Reveal delay={0.05}>
            <FounderCard
              id="thayane"
              nome={t("thayane.nome")}
              cargo={t("thayane.cargo")}
              frase={t("thayane.frase")}
              retratoAlt={t("thayane.retratoAlt")}
            />
          </Reveal>
          <Reveal delay={0.15}>
            <FounderCard
              id="joao"
              nome={t("joao.nome")}
              cargo={t("joao.cargo")}
              frase={t("joao.frase")}
              retratoAlt={t("joao.retratoAlt")}
            />
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-12 text-center">
          <ButtonLink href="/fundadores" variant="outline-dark">
            {t("cta")}
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
