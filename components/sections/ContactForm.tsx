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
  "w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent/60 focus:shadow-[0_0_0_4px_var(--accent-glow)]";

async function sendViaFormSubmit(data: ContactInput, locale: "fr" | "en") {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(site.email)}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      topic: topicLabels[data.topic][locale],
      message: data.message,
      _subject: `Portfolio [${topicLabels[data.topic][locale]}] — ${data.name}`,
      _replyto: data.email,
      _template: "table",
      _captcha: "false",
      _honey: "",
    }),
  });

  const json = (await res.json().catch(() => ({}))) as {
    success?: string | boolean;
    message?: string;
    error?: string;
  };

  if (!res.ok) {
    throw new Error(json.message || json.error || "formsubmit_failed");
  }

  const raw = `${json.success ?? ""} ${json.message ?? ""}`.toLowerCase();
  return {
    needsActivation: raw.includes("confirm") || raw.includes("activate") || raw.includes("activation"),
  };
}

export function ContactForm({ locale }: { locale: "fr" | "en" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "activate" | "error">("idle");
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

  const onSubmit = async (data: ContactInput) => {
    setStatus("sending");
    try {
      // Prefer Formspree via API when configured; otherwise FormSubmit from the browser
      // (FormSubmit blocks many Vercel serverless IPs with 403).
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const apiJson = (await apiRes.json()) as {
        ok?: boolean;
        useClientProvider?: boolean;
        error?: string;
      };

      let needsActivation = false;

      if (apiJson.useClientProvider) {
        const result = await sendViaFormSubmit(data, locale);
        needsActivation = result.needsActivation;
      } else if (!apiRes.ok || !apiJson.ok) {
        throw new Error(apiJson.error || "send_failed");
      }

      track("contact_submit", { topic: data.topic });
      setStatus(needsActivation ? "activate" : "sent");
      reset({ topic: data.topic, name: "", email: "", message: "" });
    } catch {
      setStatus("error");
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
              status === "error" ? "text-red-400" : status === "activate" ? "text-amber-300" : "text-muted"
            )}
          >
            {status === "sent"
              ? t("Message envoyé. Je vous réponds sous 48 h.", "Message sent. I'll reply within 48h.")
              : status === "activate"
                ? t(
                    `Premier envoi : ouvrez le mail reçu sur ${site.email}, cliquez le lien d'activation FormSubmit (une fois), puis renvoyez le formulaire.`,
                    `First send: open the email at ${site.email}, click the FormSubmit activation link once, then submit again.`
                  )
                : status === "error"
                  ? t(
                      `Envoi impossible. Écrivez-moi : ${site.email}`,
                      `Could not send. Email me: ${site.email}`
                    )
                  : t("Réponse sous 48 h.", "Reply within 48h.")}
          </motion.p>
        </AnimatePresence>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_40px_var(--accent-glow)] transition hover:bg-accent-soft disabled:opacity-60"
        >
          {status === "sending" ? t("Envoi…", "Sending…") : t("Envoyer", "Send")}
          <span aria-hidden>↗</span>
        </button>
      </div>
    </form>
  );
}
