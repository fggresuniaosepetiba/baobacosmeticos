"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { founderPhotos, founderSignatures } from "@/lib/assets";

type Props = {
  id: "joao" | "thayane";
  nome: string;
  cargo: string;
  frase: string;
  retratoAlt: string;
};

export default function FounderCard({ id, nome, cargo, frase, retratoAlt }: Props) {
  const t = useTranslations("fundadores");
  const photo = founderPhotos[id];
  const signature = founderSignatures[id];

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-night">
        {photo ? (
          <Image
            src={photo}
            alt={retratoAlt}
            fill
            sizes="(min-width: 768px) 45vw, 100vw"
            quality={85}
            className="object-cover transition-all duration-700 ease-[var(--ease-luxe)] md:grayscale group-hover:scale-[1.04] md:group-hover:grayscale-0 md:group-focus-within:grayscale-0"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-bark to-espresso" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-transparent"
        />

        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">
            {cargo}
          </p>
          <h3 className="mt-2 font-display text-2xl tracking-wide text-ivory sm:text-3xl">
            {nome}
          </h3>
          <span
            aria-hidden="true"
            className="mt-4 block h-px w-12 origin-left scale-x-100 bg-gold/70 transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-x-[1.8]"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col border-b border-r border-espresso/10 bg-ivory p-6 sm:p-8">
        <blockquote className="font-display text-base italic leading-relaxed text-espresso/85 sm:text-lg">
          “{frase}”
        </blockquote>

        <div className="mt-auto flex items-end justify-end gap-4 pt-6">
          {signature ? (
            <Image
              src={signature}
              alt={t("assinar")}
              width={160}
              height={64}
              className="h-auto w-36 object-contain sm:w-40"
            />
          ) : (
            <span
              aria-label={t("assinar")}
              role="img"
              className="-rotate-2 inline-block cursor-default font-script text-[clamp(1.8rem,3vw,2.4rem)] leading-none text-gold-deep transition-transform duration-500 ease-[var(--ease-luxe)] group-hover:-translate-y-0.5"
            >
              {nome
                .toLowerCase()
                .split(" ")
                .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                .join(" ")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
