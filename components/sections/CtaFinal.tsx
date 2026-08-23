"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "framer-motion";
import ParallaxImage from "@/components/ui/ParallaxImage";
import ButtonLink from "@/components/ui/ButtonLink";
import { assets } from "@/lib/assets";

export default function CtaFinal() {
  const t = useTranslations("ctaFinal");
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  return (
    <section
      ref={ref}
      className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-night py-28 text-center text-ivory"
    >
      <ParallaxImage
        src={assets.photos.baobaAtardecer}
        alt=""
        sizes="100vw"
        amount={12}
        className="absolute inset-0"
        imgClassName="brightness-[0.55]"
      />

      <div className="container-x relative z-10">
        <h2 className="mx-auto max-w-4xl font-display text-[clamp(2.2rem,6vw,5rem)] leading-[1.02]">
          {t("titulo")}
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base text-ivory/75 sm:text-lg">
          {t("texto")}
        </p>
        <div className="mt-10">
          <ButtonLink href="/#faca-parte" variant="gold">
            {t("cta")}
          </ButtonLink>
        </div>
      </div>

      <p
        className={`absolute bottom-5 right-6 z-10 text-[10px] uppercase tracking-[0.22em] text-ivory/40 lg:right-16 ${
          reduced ? "" : ""
        }`}
      >
        {t("creditoFoto")}
      </p>
    </section>
  );
}
