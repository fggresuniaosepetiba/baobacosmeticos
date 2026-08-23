"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { submitLead } from "@/lib/leads";
import {
  defaultCountryIso,
  findCountry,
  formatNational,
  isValidNational,
  maxDigitsFor,
  placeholderFor,
  type Country,
} from "@/lib/countries";
import CountrySelector from "./CountrySelector";

type Status = "idle" | "sending" | "success" | "error";

/**
 * E-mail: exige local@dominio.tld com TLD alfabético (2+ letras).
 * Rejeita "abc", "abc@", "abc@teste", "abc.com", "@teste.com".
 */
const EMAIL_RE =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)*\.[A-Za-z]{2,}$/;

export default function LeadForm() {
  const t = useTranslations("formulario");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    nome: "",
    email: "",
    interesse: "",
    empresa: "", // honeypot
  });
  const [country, setCountry] = useState<Country>(() => findCountry(defaultCountryIso));
  const [phone, setPhone] = useState("");

  const interesseOptions = [
    { value: "cabelos", label: t("opcoes.cabelos") },
    { value: "pele", label: t("opcoes.pele") },
    { value: "corpo", label: t("opcoes.corpo") },
    { value: "masculina", label: t("opcoes.masculina") },
    { value: "feminina", label: t("opcoes.feminina") },
    { value: "todos", label: t("opcoes.todos") },
    { value: "acompanhar", label: t("opcoes.acompanhar") },
  ];

  function set(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => (e[field] ? { ...e, [field]: "" } : e));
  }

  function onPhoneChange(raw: string) {
    const digits = raw.replace(/\D/g, "").slice(0, maxDigitsFor(country));
    setPhone(digits);
    setErrors((e) => (e.whatsapp ? { ...e, whatsapp: "" } : e));
  }

  function onCountryChange(next: Country) {
    if (next.iso2 === country.iso2) return;
    setCountry(next);
    setPhone((p) => p.replace(/\D/g, "").slice(0, maxDigitsFor(next)));
    setErrors((e) => (e.whatsapp ? { ...e, whatsapp: "" } : e));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.nome.trim()) next.nome = t("validacao.obrigatorio");
    else if (form.nome.trim().length < 2) next.nome = t("validacao.nome");

    const email = form.email.trim();
    if (!email) next.email = t("validacao.obrigatorio");
    else if (!EMAIL_RE.test(email)) next.email = t("validacao.email");

    if (!phone) next.whatsapp = t("validacao.obrigatorio");
    else if (!isValidNational(phone, country)) next.whatsapp = t("validacao.telefone");

    if (!form.interesse) next.interesse = t("validacao.selecione");
    return next;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    const next = validate();
    setErrors(next);
    if (Object.values(next).some(Boolean)) {
      const firstKey = Object.keys(next).find((k) => next[k]);
      document.getElementById(`lead-${firstKey}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      await submitLead({
        nome: form.nome.trim(),
        email: form.email.trim(),
        whatsapp: `+${country.dial} ${formatNational(phone, country)}`,
        interesse: form.interesse,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full border-b bg-transparent py-3 text-base text-espresso outline-none transition-colors duration-300 placeholder:text-espresso/35 border-espresso/25 focus:border-gold-deep";
  const errorClass = "mt-2 text-xs text-[#9E3B1F]";
  const hasError = (f: string) => Boolean(errors[f]);

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        role="status"
        className="border border-gold/40 bg-ivory-soft p-10 text-center"
      >
        <CheckCircle2 aria-hidden="true" size={44} strokeWidth={1.4} className="mx-auto text-gold-deep" />
        <h3 className="mt-5 font-display text-2xl">{t("sucessoTitulo")}</h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-espresso/70">
          {t("sucessoTexto")}
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
      {/* honeypot anti-spam — invisível para humanos */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="lead-empresa">Empresa</label>
        <input
          id="lead-empresa"
          tabIndex={-1}
          autoComplete="off"
          value={form.empresa}
          onChange={(e) => set("empresa", e.target.value)}
        />
      </div>

      <div>
        <label
          htmlFor="lead-nome"
          className="text-[11px] font-bold uppercase tracking-[0.24em] text-clay"
        >
          {t("nome")} *
        </label>
        <input
          id="lead-nome"
          type="text"
          autoComplete="name"
          value={form.nome}
          onChange={(e) => set("nome", e.target.value)}
          aria-invalid={hasError("nome")}
          aria-describedby={hasError("nome") ? "lead-nome-erro" : undefined}
          className={`${inputClass} ${hasError("nome") ? "border-[#9E3B1F]" : ""}`}
        />
        {hasError("nome") && (
          <p id="lead-nome-erro" className={errorClass}>
            {errors.nome}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="lead-email"
          className="text-[11px] font-bold uppercase tracking-[0.24em] text-clay"
        >
          {t("email")} *
        </label>
        <input
          id="lead-email"
          type="email"
          autoComplete="email"
          inputMode="email"
          placeholder="nome@email.com"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          aria-invalid={hasError("email")}
          aria-describedby={hasError("email") ? "lead-email-erro" : undefined}
          className={`${inputClass} ${hasError("email") ? "border-[#9E3B1F]" : ""}`}
        />
        {hasError("email") && (
          <p id="lead-email-erro" className={errorClass}>
            {errors.email}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        <label
          htmlFor="lead-whatsapp"
          className="text-[11px] font-bold uppercase tracking-[0.24em] text-clay"
        >
          {t("whatsapp")} *
        </label>
        <div className="flex items-end gap-3">
          <CountrySelector
            value={country}
            onChange={onCountryChange}
            t={(key) => t(key)}
            invalid={hasError("whatsapp")}
          />
          <input
            id="lead-whatsapp"
            type="tel"
            autoComplete="tel-national"
            inputMode="numeric"
            placeholder={placeholderFor(country)}
            value={formatNational(phone, country)}
            onChange={(e) => onPhoneChange(e.target.value)}
            aria-invalid={hasError("whatsapp")}
            aria-describedby={hasError("whatsapp") ? "lead-whatsapp-erro" : undefined}
            className={`${inputClass} min-w-0 flex-1 tabular-nums ${
              hasError("whatsapp") ? "border-[#9E3B1F]" : ""
            }`}
          />
        </div>
        {hasError("whatsapp") && (
          <p id="lead-whatsapp-erro" className={errorClass}>
            {errors.whatsapp}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="lead-interesse"
          className="text-[11px] font-bold uppercase tracking-[0.24em] text-clay"
        >
          {t("interesse")} *
        </label>
        <div className="relative">
          <select
            id="lead-interesse"
            value={form.interesse}
            onChange={(e) => set("interesse", e.target.value)}
            aria-invalid={hasError("interesse")}
            aria-describedby={hasError("interesse") ? "lead-interesse-erro" : undefined}
            className={`${inputClass} appearance-none pr-8 cursor-pointer ${
              form.interesse === "" ? "text-espresso/35" : ""
            } ${hasError("interesse") ? "border-[#9E3B1F]" : ""}`}
          >
            <option value="" disabled>
              {t("interessePlaceholder")}
            </option>
            {interesseOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="text-espresso">
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            aria-hidden="true"
            className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-espresso/50"
          />
        </div>
        {hasError("interesse") && (
          <p id="lead-interesse-erro" className={errorClass}>
            {errors.interesse}
          </p>
        )}
      </div>

      <div className="sm:col-span-2">
        {status === "error" && (
          <p role="alert" className="mb-4 rounded-sm border border-[#9E3B1F]/30 bg-[#9E3B1F]/5 px-4 py-3 text-sm text-[#9E3B1F]">
            {t("erroGeral")}
          </p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-espresso px-10 py-4 text-[12px] font-bold uppercase tracking-[0.22em] text-ivory transition-all duration-500 hover:bg-clay disabled:opacity-60"
        >
          {status === "sending" ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              {t("enviando")}
            </>
          ) : (
            t("enviar")
          )}
        </button>
        <p className="mt-4 text-xs text-espresso/45" aria-live="polite">
          {t("privacidade")}
        </p>
      </div>
    </form>
  );
}
