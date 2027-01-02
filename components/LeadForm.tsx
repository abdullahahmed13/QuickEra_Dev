"use client";

import { useId, useState } from "react";
import { track } from "@/lib/analytics";
import { config } from "@/lib/config";
import type { Dictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/locale";
import Icon from "./Icon";

export type LeadType = "enquiry" | "register" | "call_request" | "brochure" | "broker" | "support" | "contact";

type Values = {
  name: string;
  country: string;
  phone: string;
  email: string;
  preferred: "call" | "whatsapp" | "email";
  unit: "commercial" | "administrative" | "medical";
  agency: string;
  license: string;
  message: string;
};

const empty: Values = {
  name: "",
  country: config.countries[0].code,
  phone: "",
  email: "",
  preferred: "call",
  unit: "commercial",
  agency: "",
  license: "",
  message: "",
};

export default function LeadForm({
  type,
  project = "general",
  locale,
  dict,
  heading,
  dark = false,
}: {
  type: LeadType;
  project?: string;
  locale: Locale;
  dict: Dictionary;
  heading?: string;
  dark?: boolean;
}) {
  const uid = useId();
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const t = dict.common.form;
  const isBroker = type === "broker";
  const isBrochure = type === "brochure";
  const tone = dark ? "text-beige" : "text-ink";
  const muted = dark ? "text-beige/60" : "text-ink/75";

  const set = <K extends keyof Values>(key: K, value: Values[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const country = config.countries.find((c) => c.code === values.country) ?? config.countries[0];

  function validate() {
    const next: Partial<Record<keyof Values, string>> = {};
    const digits = values.phone.replace(/\D/g, "");
    if (!values.name.trim() || values.name.trim().length < 2) next.name = t.requiredError;
    if (digits.length !== country.digits) next.phone = t.phoneError;
    if ((!isBrochure || values.email.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = t.emailError;
    if (isBroker && !values.agency.trim()) next.agency = t.requiredError;
    if (isBroker && !values.license.trim()) next.license = t.requiredError;
    setErrors(next);
    if (Object.keys(next).length) {
      const first = next.name ? "name" : next.phone ? "phone" : next.email ? "email" : next.agency ? "agency" : "license";
      document.getElementById(`lead-${uid}-${first}`)?.focus();
      return false;
    }
    return true;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setState("sending");
    const params = new URLSearchParams(window.location.search);
    const utm = {
      source: params.get("utm_source") ?? undefined,
      medium: params.get("utm_medium") ?? undefined,
      campaign: params.get("utm_campaign") ?? undefined,
      term: params.get("utm_term") ?? undefined,
      content: params.get("utm_content") ?? undefined,
    };
    const payload = {
      type,
      project,
      locale,
      countryCode: values.country,
      name: values.name.trim(),
      phone: values.phone.replace(/\D/g, ""),
      email: values.email.trim(),
      preferredContact: values.preferred,
      unitInterest: values.unit,
      agency: isBroker ? values.agency.trim() : undefined,
      commercialLicense: isBroker ? values.license.trim() : undefined,
      message: values.message.trim(),
      pageUrl: window.location.href,
      utm,
    };
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Request failed");
      track(type === "register" ? "register_submit" : isBrochure ? "brochure_download" : "enquire_submit", { project, locale, type });
      setState("success");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className={`${tone} border border-current/20 p-6 sm:p-8`} role="status" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-olive text-olive"><Icon name="check" className="h-6 w-6" /></span>
        <h3 className="display-3 mt-5 text-burgundy">{isBrochure ? t.brochureTitle : t.successTitle}</h3>
        <p className={`body-copy mt-3 max-w-md ${muted}`}>{isBrochure ? t.brochureBody : t.successBody}</p>
        {isBrochure ? (
          <a href={config.brochureHref} download onClick={() => track("brochure_download", { project, locale })} className="mt-6 inline-flex min-h-11 items-center gap-2 bg-gold px-5 py-2.5 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-ink hover:text-beige">
            <Icon name="download" className="h-4 w-4" />{t.downloadNow}
          </a>
        ) : null}
        <button type="button" onClick={() => { setValues(empty); setState("idle"); }} className="mt-6 block text-[0.75rem] font-medium text-ink/80 underline underline-offset-4">{t.reset}</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={tone}>
      {heading && <h3 className="display-3 text-burgundy">{heading}</h3>}
      {state === "error" && (
        <div role="alert" className="mt-4 border border-ink/30 bg-grey/40 p-4">
          <p className="text-[0.9rem] font-medium">{t.errorTitle}</p>
          <p className={`mt-1 text-[0.85rem] ${muted}`}>{t.errorBody}</p>
        </div>
      )}

      <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field id={`lead-${uid}-name`} label={t.fullName} error={errors.name}>
          <input id={`lead-${uid}-name`} className="field mt-2" autoComplete="name" value={values.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `lead-${uid}-name-error` : undefined} />
        </Field>

        <Field id={`lead-${uid}-phone`} label={t.phone} error={errors.phone}>
          <div className="mt-2 flex items-end gap-2">
            <select aria-label={t.phone} className="field !w-24 shrink-0" value={values.country} onChange={(e) => set("country", e.target.value)}>
              {config.countries.map((c) => <option key={c.code} value={c.code}>{c.iso} {c.code}</option>)}
            </select>
            <input id={`lead-${uid}-phone`} className="field min-w-0 flex-1" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" value={values.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `lead-${uid}-phone-error` : undefined} />
          </div>
        </Field>

        <Field id={`lead-${uid}-email`} label={`${t.email}${isBrochure ? ` (${t.optional})` : ""}`} error={errors.email}>
          <input id={`lead-${uid}-email`} className="field mt-2" type="email" inputMode="email" autoComplete="email" dir="ltr" value={values.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? `lead-${uid}-email-error` : undefined} />
        </Field>

        <Field id={`lead-${uid}-preferred`} label={t.preferredContact}>
          <select id={`lead-${uid}-preferred`} className="field mt-2" value={values.preferred} onChange={(e) => set("preferred", e.target.value as Values["preferred"])}>
            <option value="call">{t.call}</option>
            <option value="whatsapp">{t.whatsappOpt}</option>
            <option value="email">{t.emailOpt}</option>
          </select>
        </Field>

        <Field id={`lead-${uid}-unit`} label={t.unitInterest}>
          <select id={`lead-${uid}-unit`} className="field mt-2" value={values.unit} onChange={(e) => set("unit", e.target.value as Values["unit"])}>
            <option value="commercial">{dict.common.labels.commercial}</option>
            <option value="administrative">{dict.common.labels.administrative}</option>
            <option value="medical">{dict.common.labels.medical}</option>
          </select>
        </Field>

        {isBroker && (
          <>
            <Field id={`lead-${uid}-agency`} label={t.agencyName} error={errors.agency}>
              <input id={`lead-${uid}-agency`} className="field mt-2" value={values.agency} onChange={(e) => set("agency", e.target.value)} aria-invalid={!!errors.agency} aria-describedby={errors.agency ? `lead-${uid}-agency-error` : undefined} />
            </Field>
            <Field id={`lead-${uid}-license`} label={t.commercialLicense} error={errors.license}>
              <input id={`lead-${uid}-license`} className="field mt-2" value={values.license} onChange={(e) => set("license", e.target.value)} aria-invalid={!!errors.license} aria-describedby={errors.license ? `lead-${uid}-license-error` : undefined} />
            </Field>
          </>
        )}

        <Field id={`lead-${uid}-message`} label={`${t.message} (${t.optional})`} className="sm:col-span-2">
          <textarea id={`lead-${uid}-message`} className="field mt-2 resize-y" rows={4} value={values.message} onChange={(e) => set("message", e.target.value)} />
        </Field>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className={`max-w-md text-[0.8125rem] leading-relaxed ${muted}`}>{t.consent}</p>
        <button type="submit" disabled={state === "sending"} className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 bg-gold px-6 py-3 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-ink hover:text-beige disabled:opacity-60 sm:w-auto">
          {state === "sending" ? t.submitting : t.submit}
          <span aria-hidden className="rtl-flip-inline">→</span>
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="eyebrow opacity-75">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[0.75rem] font-medium text-ink">{error}</p>}
    </div>
  );
}
