import { useTranslations } from "next-intl";
import Image from "next/image";
import { assets } from "@/lib/assets";
import { Link, routes } from "@/lib/navigation";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-espresso/10 bg-ivory">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label="BAOBÁ" className="inline-block">
            <Image
              src={assets.logo}
              alt="BAOBÁ"
              width={96}
              height={96}
              className="h-20 w-20 object-contain"
            />
          </Link>
          <p className="mt-6 max-w-xs text-[11px] font-bold uppercase tracking-[0.24em] text-espresso/50">
            {t("empresa")}
          </p>
        </div>

        <nav aria-label={t("colMarca")}>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">
            {t("colMarca")}
          </p>
          <ul className="mt-5 space-y-3">
            {routes.slice(0, 3).map((route) => (
              <li key={route.href}>
                <Link
                  href={route.href}
                  className="text-sm text-espresso/70 transition-colors duration-300 hover:text-gold-deep"
                >
                  {/* reuso dos rótulos de navegação */}
                  <FooterLabel routeKey={route.key} />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("colUniverso")}>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">
            {t("colUniverso")}
          </p>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/universo" className="text-sm text-espresso/70 transition-colors duration-300 hover:text-gold-deep">
                /universo
              </Link>
            </li>
            <li>
              <Link href="/historias" className="text-sm text-espresso/70 transition-colors duration-300 hover:text-gold-deep">
                /historias
              </Link>
            </li>
            <li>
              <Link href="/loja" className="text-sm text-espresso/70 transition-colors duration-300 hover:text-gold-deep">
                /loja
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t("colExperiencia")}>
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-clay">
            {t("colExperiencia")}
          </p>
          <ul className="mt-5 space-y-3">
            <li>
              <Link
                href="/#faca-parte"
                className="text-sm text-espresso/70 transition-colors duration-300 hover:text-gold-deep"
              >
                Faça parte
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-espresso/10">
        <div className="container-x flex flex-col items-start justify-between gap-3 py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-espresso/55">
            © {year} {t("empresa")}. {t("direitos")}
          </p>
          <a
            href="#top"
            className="text-[11px] font-bold uppercase tracking-[0.22em] text-espresso/60 transition-colors duration-300 hover:text-gold-deep"
          >
            ↑ {t("voltarTopo")}
          </a>
        </div>
      </div>
    </footer>
  );
}

function FooterLabel({
  routeKey,
}: {
  routeKey: (typeof routes)[number]["key"];
}) {
  const t = useTranslations("nav");
  return t(routeKey);
}
