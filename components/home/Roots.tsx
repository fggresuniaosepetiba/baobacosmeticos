"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import ParallaxImage from "@/components/ui/ParallaxImage";
import Eyebrow from "@/components/ui/Eyebrow";
import { assets } from "@/lib/assets";

export default function Roots() {
  const t = useTranslations("raizes");
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

  return (
    <section
      ref={ref}
      aria-label={t("titulo")}
      className="relative h-[105svh] overflow-hidden text-ivory"
    >
      <motion.div style={reduced ? undefined : { scale }} className="absolute inset-0">
        <ParallaxImage
          src={assets.photos.baobaAvenida}
          alt={t("creditoFoto")}
          sizes="100vw"
          amount={8}
          className="absolute inset-0 h-full w-full"
          imgClassName="brightness-[0.72] saturate-[0.9]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-night/80 via-night/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-night/70 to-transparent"
      />

      <div className="container-x relative z-10 flex h-full items-center">
        <div className="max-w-2xl py-28">
          <Eyebrow tone="light">{t("eyebrow")}</Eyebrow>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,6.5vw,5.5rem)] leading-[0.98]">
            {t("titulo")}
          </h2>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {t("paragrafo1")}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            {t("paragrafo2")}
          </p>
        </div>
      </div>

      <p className="absolute bottom-5 right-6 z-10 text-[10px] uppercase tracking-[0.22em] text-ivory/45 lg:right-16">
        {t("creditoFoto")}
      </p>
    </section>
  );
}
