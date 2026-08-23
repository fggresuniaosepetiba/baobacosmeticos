"use client";

import { useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { assets } from "@/lib/assets";
import ButtonLink from "@/components/ui/ButtonLink";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const t = useTranslations("hero");
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden bg-night text-ivory"
    >
      <motion.div
        style={reduced ? undefined : { y: imgY }}
        className="absolute inset-0"
      >
        <motion.div
          initial={reduced ? false : { scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="absolute inset-0"
        >
          <Image
            src={assets.photos.hero}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover object-[center_25%]"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night via-night/35 to-night/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-night to-transparent"
        />
      </motion.div>

      <motion.div
        style={reduced ? undefined : { y: textY, opacity: fade }}
        className="container-x relative z-10 pb-24 pt-40 sm:pb-28"
      >
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="inline-flex items-center gap-3 rounded-full border border-ivory/15 bg-night/60 py-2.5 pl-4 pr-6 text-[11px] font-bold uppercase tracking-[0.32em] text-gold-light shadow-[0_8px_32px_rgba(23,16,9,0.35)] backdrop-blur-md"
        >
          <span aria-hidden="true" className="h-px w-10 bg-gold/90" />
          {t("eyebrow")}
        </motion.p>

        <h1 className="mt-7 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.95]">
          <span className="-mb-[0.24em] block overflow-hidden pb-[0.24em]">
            <motion.span
              initial={reduced ? false : { y: "145%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.65, ease }}
              className="block"
            >
              {t("tituloA")}
            </motion.span>
          </span>
          <span className="-mb-[0.24em] block overflow-hidden pb-[0.24em] italic text-gold-light">
            <motion.span
              initial={reduced ? false : { y: "145%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1.1, delay: 0.8, ease }}
              className="block"
            >
              {t("tituloB")}
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease }}
          className="mt-8 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
        >
          {t("texto")}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.2, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <ButtonLink href="/#faca-parte" variant="gold">
            {t("ctaPrimario")}
          </ButtonLink>
          <ButtonLink href="/sobre" variant="outline-light">
            {t("ctaSecundario")}
          </ButtonLink>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={reduced ? undefined : { opacity: fade }}
        className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 md:flex lg:right-16"
      >
        <span className="rotate-90 text-[10px] font-bold uppercase tracking-[0.34em] text-ivory/50 [writing-mode:vertical-lr]">
          {t("rolar")}
        </span>
        <motion.span
          initial={reduced ? false : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1.6, delay: 1.6, ease }}
          className="h-16 w-px origin-top bg-gradient-to-b from-gold to-transparent"
        />
      </motion.div>
    </section>
  );
}
