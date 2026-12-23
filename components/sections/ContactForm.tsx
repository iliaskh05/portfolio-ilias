"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { contactSchema, contactTopics, type ContactInput } from "@/lib/contact-schema";
import { site } from "@/content/data";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const topicLabels: Record<(typeof contactTopics)[number], { fr: string; en: string }> = {
  recruiting: { fr: "Recrutement / stage", en: "Hiring / internship" },
  partnership: { fr: "Partenariat / sponsoring", en: "Partnership / sponsoring" },
  other: { fr: "Autre projet", en: "Other project" },
};

const fieldClass =
  "w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted focus:border-accent/60 focus:shadow-[0_0_0_4px_var(--accent-glow)] sm:text-sm";

function buildMailto(data: ContactInput, locale: "fr" | "en") {
  const subject = `Portfolio — ${topicLabels[data.topic][locale]} — ${data.name}`;
  const body = `${data.message}\n\n—\n${data.name}\n${data.email}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function openMailto(data: ContactInput, locale: "fr" | "en") {
  window.location.href = buildMailto(data, locale);
}

async function fetchWithTimeout(input: RequestInfo, init: RequestInit, ms = 8000) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(input, { ...init, signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

/** FormSubmit via FormData (more reliable than JSON AJAX on some networks). */
async function sendViaFormSubmit(data: ContactInput, locale: "fr" | "en") {
  const form = new FormData();
  form.append("name", data.name);
  form.append("email", data.email);
  form.append("topic", topicLabels[data.topic][locale]);
  form.append("message", data.message);
  form.append("_subject", `Portfolio [${topicLabels[data.topic][locale]}] — ${data.name}`);
  form.append("_replyto", data.email);
  form.append("_template", "table");
  form.append("_captcha", "false");
  form.append("_honey", "");

  const res = await fetchWithTimeout(
    `https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`,
    { method: "POST", headers: { Accept: "application/json" }, body: form },
    8000
  );

  const json = (await res.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(json.message || json.error || "formsubmit_failed");
  }

  const raw = `${json.success ?? ""} ${json.message ?? ""}`.toLowerCase();
  // FormSubmit returns success:"false" when the inbox still needs activation.
  if (String(json.success) === "false" || raw.includes("activate") || raw.includes("confirm")) {
    return { needsActivation: true as const };
  }

  return { needsActivation: false as const };
}

async function sendViaFormspree(data: ContactInput) {
  const res = await fetchWithTimeout(
    "/api/contact",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    },
    8000
  );
  const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!res.ok || !json.ok) throw new Error(json.error || "formspree_failed");
}

export function ContactForm({ locale }: { locale: "fr" | "en" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "activate" | "mailto" | "error">("idle");
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: "recruiting" },
  });
  const topic = watch("topic");
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    try {
      if (formspreeId) {
        await sendViaFormspree(data);
        track("contact_submit", { topic: data.topic, via: "formspree" });
        setStatus("sent");
        reset({ topic: data.topic, name: "", email: "", message: "" });
        return;
      }

      const result = await sendViaFormSubmit(data, locale);
      track("contact_submit", { topic: data.topic, via: "formsubmit" });

      if (result.needsActivation) {
        // Still deliver this message via the visitor's mail app.
        openMailto(data, locale);
        setStatus("activate");
      } else {
        setStatus("sent");
      }
      reset({ topic: data.topic, name: "", email: "", message: "" });
    } catch {
      // Guaranteed delivery path when FormSubmit is blocked / slow / unactivated.
      openMailto(data, locale);
      track("contact_submit", { topic: data.topic, via: "mailto" });
      setStatus("mailto");
      reset({ topic: data.topic, name: "", email: "", message: "" });
    }
  };

  const t = (fr: string, en: string) => (locale === "fr" ? fr : en);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative mx-auto mt-10 w-full max-w-2xl rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] p-5 text-left backdrop-blur-xl md:p-7"
    >
      <div className="mb-5 flex flex-wrap gap-2" role="radiogroup" aria-label={t("Sujet", "Topic")}>
        {contactTopics.map((value) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={topic === value}
            onClick={() => setValue("topic", value, { shouldDirty: true, shouldValidate: true })}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-semibold transition",
              topic === value
                ? "border-accent bg-accent text-white shadow-[0_6px_20px_var(--accent-glow)]"
                : "border-[var(--line)] text-muted hover:border-accent/40 hover:text-ink"
            )}
          >
            {topicLabels[value][locale]}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-muted-2">{t("Nom", "Name")}</span>
          <input {...register("name")} autoComplete="name" className={fieldClass} placeholder={t("Votre nom", "Your name")} />
          {errors.name ? <span className="mt-1 block text-xs text-red-400">{t("Nom requis", "Name required")}</span> : null}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-muted-2">E-mail</span>
          <input
            {...register("email")}
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder={t("vous@entreprise.com", "you@company.com")}
          />
          {errors.email ? <span className="mt-1 block text-xs text-red-400">{t("E-mail invalide", "Invalid email")}</span> : null}
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-xs font-semibold text-muted-2">Message</span>
        <textarea
          {...register("message")}
          rows={4}
          className={cn(fieldClass, "resize-none")}
          placeholder={
            topic === "partnership"
              ? t("Parlez-moi de votre marque et de l'association envisagée…", "Tell me about your brand and the partnership you have in mind…")
              : t("Le poste, le projet, le timing…", "The role, the project, the timing…")
          }
        />
        {errors.message ? (
          <span className="mt-1 block text-xs text-red-400">{t("10 caractères minimum", "At least 10 characters")}</span>
        ) : null}
      </label>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <AnimatePresence mode="wait">
          <motion.p
            key={status}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={cn(
              "max-w-[18rem] text-xs leading-relaxed",
              status === "error" ? "text-red-400" : status === "activate" || status === "mailto" ? "text-amber-300" : "text-muted"
            )}
          >
            {status === "sent"
              ? t("Message envoyé. Je vous réponds sous 48 h.", "Message sent. I'll reply within 48h.")
              : status === "activate"
                ? t(
                    `Votre messagerie s'ouvre pour envoyer le message. Sur ${site.email}, cliquez aussi le lien FormSubmit « Activate Form » (une fois) pour les prochains envois automatiques.`,
                    `Your mail app is opening to send the message. On ${site.email}, also click FormSubmit's Activate Form link once for future automatic sends.`
                  )
                : status === "mailto"
                  ? t(
                      "Votre messagerie s'ouvre avec le message prêt — cliquez Envoyer pour me le transmettre.",
                      "Your mail app is opening with the message ready — click Send to deliver it."
                    )
                  : status === "error"
                    ? t(`Écrivez-moi : ${site.email}`, `Email me: ${site.email}`)
                    : t("Réponse sous 48 h.", "Reply within 48h.")}
          </motion.p>
        </AnimatePresence>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_40px_var(--accent-glow)] transition hover:bg-accent-soft disabled:opacity-60 sm:w-auto sm:py-3"
        >
          {status === "sending" ? t("Envoi…", "Sending…") : t("Envoyer", "Send")}
          <span aria-hidden>↗</span>
        </button>
      </div>
    </form>
  );
}
