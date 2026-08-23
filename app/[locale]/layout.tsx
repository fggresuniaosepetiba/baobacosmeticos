import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Fraunces, Manrope, Allura } from "next/font/google";
import "../globals.css";
import { routing } from "@/i18n/routing";
import { assets } from "@/lib/assets";
import { ogLocale, pathAlternates, siteUrl } from "@/lib/seo";
import IntlBar from "@/components/layout/IntlBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta.home" });

  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: t("title"),
      template: "%s | BAOBÁ",
    },
    description: t("description"),
    applicationName: "BAOBÁ",
    manifest: assets.manifest,
    icons: {
      icon: [
        { url: assets.favicon.png32, sizes: "32x32", type: "image/png" },
        { url: assets.favicon.png16, sizes: "16x16", type: "image/png" },
        { url: assets.favicon.ico, sizes: "48x48" },
      ],
      apple: {
        url: assets.favicon.apple,
        sizes: "180x180",
      },
    },
    openGraph: {
      type: "website",
      siteName: "BAOBÁ",
      locale: ogLocale(locale),
      images: [
        {
          url: assets.photos.baobaAvenida,
          width: 2400,
          height: 1800,
          alt: "Avenida dos Baobás, Madagascar",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
    },
    alternates: pathAlternates("/"),
  };
}

export const viewport: Viewport = {
  themeColor: "#f7f3ef",
};

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${fraunces.variable} ${manrope.variable} ${allura.variable}`}>
      <body id="top" className="flex min-h-svh flex-col">
        <NextIntlClientProvider>
          <IntlBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
