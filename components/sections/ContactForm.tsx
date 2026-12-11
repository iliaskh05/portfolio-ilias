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

export function ContactForm({ locale }: { locale: "fr" | "en" }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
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
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);

      if (json.fallback) {
        const subject = `Portfolio — ${topicLabels[data.topic][locale]} — ${data.name}`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
          `${data.message}\n\n${data.name} — ${data.email}`
        )}`;
      }
      track("contact_submit", { topic: data.topic });
      setStatus("sent");
      reset({ topic: data.topic });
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
            onClick={() => setValue("topic", value)}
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
            className={cn("text-xs", status === "error" ? "text-red-400" : "text-muted")}
          >
            {status === "sent"
              ? t("Merci ! Je vous réponds sous 48 h.", "Thanks! I'll reply within 48h.")
              : status === "error"
                ? t("Oups, réessayez ou écrivez-moi directement.", "Oops, try again or email me directly.")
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
