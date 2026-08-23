import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Hero from "@/components/home/Hero";
import CrownStories from "@/components/home/CrownStories";
import Roots from "@/components/home/Roots";
import UniverseSection from "@/components/home/UniverseSection";
import FirstChapter from "@/components/home/FirstChapter";
import ScienceSection from "@/components/home/ScienceSection";
import FoundersSection from "@/components/home/FoundersSection";
import PreLaunch from "@/components/sections/PreLaunch";
import CtaFinal from "@/components/sections/CtaFinal";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });
  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Hero />
      <CrownStories />
      <Roots />
      <UniverseSection />
      <FirstChapter />
      <ScienceSection />
      <FoundersSection />
      <PreLaunch />
      <CtaFinal />
    </>
  );
}
