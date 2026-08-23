"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { assets } from "@/lib/assets";
import { Link, usePathname, routes } from "@/lib/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-ivory transition-all duration-500 ease-[var(--ease-luxe)] ${
          scrolled
            ? "border-b border-espresso/10 shadow-[0_1px_24px_rgba(34,21,3,0.06)]"
            : "border-b border-transparent"
        }`}
      >
        <div
          className={`container-x flex items-center justify-between transition-all duration-500 ease-[var(--ease-luxe)] ${
            scrolled ? "py-2.5" : "py-4"
          }`}
        >
          <Link
            href="/"
            aria-label={t("inicio")}
            className={`relative shrink-0 transition-all duration-500 ease-[var(--ease-luxe)] ${
              scrolled ? "h-11 w-11" : "h-14 w-14"
            }`}
          >
            <Image
              src={assets.logo}
              alt="BAOBÁ"
              fill
              sizes="56px"
              className="object-contain"
              priority
            />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
            {routes.map((route) => {
              const active =
                route.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(route.href);
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`group relative py-1 text-[12px] font-bold tracking-[0.22em] transition-colors duration-300 ${
                    active ? "text-clay" : "text-espresso/70 hover:text-espresso"
                  }`}
                >
                  {t(route.key)}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-gold-deep transition-transform duration-500 ease-[var(--ease-luxe)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/#faca-parte"
              className="hidden rounded-full bg-espresso px-6 py-3 text-[11px] font-bold tracking-[0.22em] text-ivory transition-colors duration-500 hover:bg-clay lg:inline-flex"
            >
              {t("facaParte")}
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t("abrirMenu")}
              aria-expanded={open}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-espresso transition-colors hover:bg-espresso/5 lg:hidden"
            >
              <Menu size={22} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-night text-ivory lg:hidden"
            role="dialog"
            aria-modal="true"
          >
            <div className="container-x flex items-center justify-between py-4">
              <Image
                src={assets.logo}
                alt="BAOBÁ"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                autoFocus
                aria-label={t("fecharMenu")}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/10"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="container-x mt-8 flex flex-1 flex-col justify-center gap-2"
            >
              {[{ href: "/" as const, key: "inicio" as const }, ...routes].map(
                (route, i) => (
                  <motion.div
                    key={route.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.08 + i * 0.05,
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={route.href}
                      className="block border-b border-ivory/10 py-4 font-display text-[clamp(1.9rem,7vw,2.6rem)] leading-tight text-ivory transition-colors duration-300 hover:text-gold"
                    >
                      {t(route.key)}
                    </Link>
                  </motion.div>
                )
              )}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="container-x flex items-center justify-between pb-10 pt-6"
            >
              <LanguageSwitcher />
              <Link
                href="/#faca-parte"
                onClick={() => setOpen(false)}
                className="rounded-full bg-gold px-6 py-3 text-[11px] font-bold tracking-[0.22em] text-espresso"
              >
                {t("facaParte")}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
