import { useTranslations } from "next-intl";
import Reveal from "@/components/ui/Reveal";
import Eyebrow from "@/components/ui/Eyebrow";
import LeadForm from "@/components/forms/LeadForm";

export default function PreLaunch() {
  const t = useTranslations("facaParte");

  return (
    <section id="faca-parte" className="scroll-mt-24 bg-ivory-soft py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
        <Reveal>
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04]">
            {t("titulo")}
          </h2>
          <p className="mt-7 max-w-md text-base leading-relaxed text-espresso/70 sm:text-lg">
            {t("texto")}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  );
}
