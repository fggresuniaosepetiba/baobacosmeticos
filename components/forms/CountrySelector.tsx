"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Search } from "lucide-react";
import {
  sortedCountries,
  type Country,
} from "@/lib/countries";

type Props = {
  value: Country;
  onChange: (country: Country) => void;
  t: (key: string) => string;
  invalid?: boolean;
};

export default function CountrySelector({ value, onChange, t, invalid }: Props) {
  const locale = useLocale() as "pt-BR" | "en" | "es" | "fr";
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listboxId = useId();

  const options = useMemo(() => {
    const all = sortedCountries(locale);
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (c) =>
        c.name[locale].toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.iso2.includes(q)
    );
  }, [locale, query]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);

    const timeout = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.clearTimeout(timeout);
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const el = listRef.current?.children[activeIndex] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  function select(country: Country) {
    onChange(country);
    setOpen(false);
    setQuery("");
    triggerRef.current?.focus();
  }

  function onKeyDownRoot(e: React.KeyboardEvent) {
    if (!open) {
      if (["Enter", " ", "ArrowDown", "ArrowUp"].includes(e.key)) {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    switch (e.key) {
      case "Escape":
        e.preventDefault();
        setOpen(false);
        setQuery("");
        triggerRef.current?.focus();
        break;
      case "ArrowDown":
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIndex(Math.max(options.length - 1, 0));
        break;
      case "Tab":
        setOpen(false);
        setQuery("");
        break;
      default:
        break;
    }
  }

  const borderClass = invalid ? "border-[#9E3B1F]" : "border-espresso/25 hover:border-gold-deep focus-within:border-gold-deep";

  return (
    <div ref={rootRef} className="relative" onKeyDown={onKeyDownRoot}>
      <button
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-label={`${t("paisTelefone")}: ${value.name[locale]} +${value.dial}`}
        onClick={() => setOpen((v) => !v)}
        className={`flex cursor-pointer items-center gap-2 whitespace-nowrap border-b bg-transparent py-3 pr-2 pl-1 transition-colors duration-300 ${borderClass}`}
      >
        <span
          aria-hidden="true"
          className={`fi fi-${value.iso2} block h-[14px] w-[20px] rounded-[2px] bg-cover bg-no-repeat shadow-[0_0_0_1px_rgba(34,21,3,0.15)]`}
        />
        <span className="text-sm font-semibold text-espresso">+{value.dial}</span>
        <ChevronDown
          size={15}
          strokeWidth={1.75}
          aria-hidden="true"
          className={`text-espresso/50 transition-transform duration-300 ease-[var(--ease-luxe)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute bottom-full left-0 z-30 mb-2 w-64 overflow-hidden border border-espresso/10 bg-ivory-soft shadow-[0_24px_64px_rgba(23,16,9,0.18)]"
            role="dialog"
            aria-label={t("paisTelefone")}
          >
            <div className="flex items-center gap-2 border-b border-espresso/10 px-3 py-2">
              <Search size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-espresso/40" />
              <input
                ref={inputRef}
                type="text"
                role="searchbox"
                aria-label={t("buscarPais")}
                placeholder={t("buscarPais")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent py-1 text-sm text-espresso outline-none placeholder:text-espresso/35"
              />
            </div>

            <ul
              ref={listRef}
              id={listboxId}
              role="listbox"
              aria-label={t("paisTelefone")}
              className="max-h-56 overflow-y-auto overscroll-contain py-1"
            >
              {options.length === 0 && (
                <li className="px-4 py-3 text-sm text-espresso/45">{t("nenhumPais")}</li>
              )}
              {options.map((c, i) => {
                const selected = c.iso2 === value.iso2 && c.dial === value.dial;
                const active = i === activeIndex;
                return (
                  <li
                    key={`${c.iso2}-${c.dial}`}
                    id={`${listboxId}-opt-${i}`}
                    role="option"
                    aria-selected={selected}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => select(c)}
                    className={`flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm transition-colors duration-150 ${
                      active ? "bg-espresso/[0.06]" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`fi fi-${c.iso2} block h-[13px] w-[19px] shrink-0 rounded-[2px] bg-cover bg-no-repeat shadow-[0_0_0_1px_rgba(34,21,3,0.12)]`}
                    />
                    <span className="min-w-0 flex-1 truncate text-espresso">
                      {c.name[locale]}
                    </span>
                    <span className="text-xs tabular-nums text-espresso/55">+{c.dial}</span>
                    {selected && (
                      <Check size={14} strokeWidth={2} aria-hidden="true" className="shrink-0 text-gold-deep" />
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
