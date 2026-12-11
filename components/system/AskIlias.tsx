"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/data";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const OPEN_ASK_ILIAS_EVENT = "ik:open-ask-ilias";

const suggestions = {
  fr: ["Quels projets en IA santé ?", "Est-il disponible pour un stage ?", "Quel est son palmarès en voile ?"],
  en: ["Which health AI projects?", "Is he available for an internship?", "What are his sailing results?"],
} as const;

export function AskIlias() {
  const params = useParams();
  const locale = params?.locale === "en" ? "en" : "fr";
  const t = (fr: string, en: string) => (locale === "fr" ? fr : en);

  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_ASK_ILIAS_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_ASK_ILIAS_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (open) track("ask_ilias_open");
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status, error]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    sendMessage({ text: value });
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {open ? (
          <motion.div
            role="dialog"
            aria-label={t("Demande à Ilias", "Ask Ilias")}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed bottom-24 right-4 z-[80] flex h-[min(560px,72vh)] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--surface-strong)] shadow-[0_30px_80px_rgba(0,0,0,0.35),0_0_40px_var(--accent-glow)] md:right-6"
          >
            <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
              <div>
                <p className="text-sm font-bold text-ink">{t("Demande à Ilias", "Ask Ilias")}</p>
                <p className="text-[11px] text-muted">{t("Assistant IA · répond sur mon profil", "AI assistant · answers about my profile")}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted transition hover:bg-[var(--surface)] hover:text-ink"
                aria-label={t("Fermer", "Close")}
              >
                ✕
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-ink">
                {t(
                  "Bonjour ! Posez-moi vos questions sur les projets, le parcours ou la voile d'Ilias.",
                  "Hi! Ask me anything about Ilias's projects, background or sailing."
                )}
              </div>

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    message.role === "user"
                      ? "ml-auto rounded-tr-sm bg-accent text-white"
                      : "rounded-tl-sm bg-[var(--surface)] text-ink"
                  )}
                >
                  {message.parts.map((part, i) => (part.type === "text" ? <span key={i}>{part.text}</span> : null))}
                </div>
              ))}

              {status === "submitted" ? (
                <div className="flex w-16 gap-1 rounded-2xl bg-[var(--surface)] px-4 py-3">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-accent"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              ) : null}

              {error ? (
                <div className="rounded-2xl border border-accent/30 bg-[var(--surface)] px-4 py-3 text-sm leading-relaxed text-muted-2">
                  {t(
                    "L'assistant IA arrive très bientôt. En attendant, écrivez directement à Ilias :",
                    "The AI assistant is coming very soon. Meanwhile, write to Ilias directly:"
                  )}{" "}
                  <a href={`mailto:${site.email}`} className="font-semibold text-accent underline-offset-4 hover:underline">
                    {site.email}
                  </a>
                </div>
              ) : null}

              {messages.length === 0 && !error ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions[locale].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs text-muted-2 transition hover:border-accent/40 hover:text-accent"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-[var(--line)] p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={600}
                placeholder={t("Votre question…", "Your question…")}
                className="h-11 flex-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 text-sm text-ink outline-none placeholder:text-muted focus:border-accent/60"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white transition hover:bg-accent-soft disabled:opacity-50"
                aria-label={t("Envoyer", "Send")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-5 right-4 z-[80] flex items-center gap-2 rounded-full bg-accent py-3 pl-3 pr-4 text-sm font-semibold text-white shadow-[0_14px_40px_var(--accent-glow)] md:right-6"
        aria-expanded={open}
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2zm6.5 12l.95 2.55L22 17.5l-2.55.95L18.5 21l-.95-2.55L15 17.5l2.55-.95L18.5 14z" />
          </svg>
        </span>
        {open ? t("Fermer", "Close") : t("Demande à Ilias", "Ask Ilias")}
      </motion.button>
    </>
  );
}
