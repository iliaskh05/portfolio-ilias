"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/content/data";
import { useMode } from "@/components/system/ModeProvider";
import { OPEN_PALETTE_EVENT } from "@/components/layout/Header";
import { OPEN_ASK_ILIAS_EVENT } from "@/components/system/AskIlias";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { scrollToHash } from "@/components/system/SmoothScroll";

type Action = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  run: () => void;
};

export function CommandPalette() {
  const params = useParams();
  const pathname = usePathname();
  const locale = params?.locale === "en" ? "en" : "fr";
  const t = (fr: string, en: string) => (locale === "fr" ? fr : en);

  const { resolvedTheme, setTheme } = useTheme();
  const { mode, toggleMode } = useMode();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const go = useCallback(
    (hash: string) => {
      const home = `/${locale}`;
      if (pathname === home || pathname === `${home}/`) {
        scrollToHash(hash);
      } else {
        window.location.href = `${home}${hash}`;
      }
    },
    [locale, pathname]
  );

  const actions = useMemo<Action[]>(() => {
    const nav = t("Navigation", "Navigation");
    const quick = t("Actions rapides", "Quick actions");
    const prefs = t("Préférences", "Preferences");

    return [
      { id: "work", group: nav, label: t("Voir les projets", "View projects"), run: () => go("#work") },
      { id: "path", group: nav, label: t("Parcours & expérience", "Path & experience"), run: () => go("#experience") },
      { id: "sailing", group: nav, label: t("Palmarès voile", "Sailing results"), run: () => go("#sailing") },
      { id: "stack", group: nav, label: t("Compétences", "Skills"), run: () => go("#stack") },
      { id: "contact", group: nav, label: t("Me contacter", "Contact me"), run: () => go("#contact") },
      {
        id: "cv",
        group: quick,
        label: site.cv ? t("Télécharger le CV", "Download CV") : t("Demander le CV par e-mail", "Request CV by email"),
        run: () => {
          track("cv_click", { from: "palette" });
          window.location.href = site.cv ?? `mailto:${site.email}?subject=${encodeURIComponent("CV — Portfolio")}`;
        },
      },
      {
        id: "copy",
        group: quick,
        label: t("Copier mon e-mail", "Copy my email"),
        hint: site.email,
        run: () => {
          navigator.clipboard?.writeText(site.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      {
        id: "ask",
        group: quick,
        label: t("Poser une question à l'IA « Demande à Ilias »", "Ask the « Ask Ilias » AI"),
        run: () => window.dispatchEvent(new Event(OPEN_ASK_ILIAS_EVENT)),
      },
      { id: "linkedin", group: quick, label: "LinkedIn", hint: "↗", run: () => window.open(site.linkedin, "_blank") },
      { id: "github", group: quick, label: "GitHub", hint: "↗", run: () => window.open(site.github, "_blank") },
      {
        id: "mode",
        group: prefs,
        label:
          mode === "engineer"
            ? t("Passer en mode Athlète", "Switch to Athlete mode")
            : t("Passer en mode Ingénieur", "Switch to Engineer mode"),
        run: toggleMode,
      },
      {
        id: "theme",
        group: prefs,
        label: resolvedTheme === "dark" ? t("Thème clair", "Light theme") : t("Thème sombre", "Dark theme"),
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "lang",
        group: prefs,
        label: locale === "fr" ? "English version" : "Version française",
        run: () => {
          window.location.href = pathname.replace(/^\/(fr|en)/, locale === "fr" ? "/en" : "/fr");
        },
      },
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale, mode, resolvedTheme, pathname, go, toggleMode, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.group} ${a.hint ?? ""}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    track("command_palette_open");
    requestAnimationFrame(() => inputRef.current?.focus());
  }, [open]);

  useEffect(() => setActive(0), [query]);

  const runAt = (index: number) => {
    const action = filtered[index];
    if (!action) return;
    action.run();
    if (action.id !== "copy") close();
  };

  const onInputKey = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runAt(active);
    } else if (event.key === "Escape") {
      close();
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/45 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={t("Palette de commandes", "Command palette")}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-strong)] shadow-[0_30px_80px_rgba(0,0,0,0.35),0_0_40px_var(--accent-glow)]"
          >
            <div className="flex items-center gap-3 border-b border-[var(--line)] px-4">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted" aria-hidden>
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder={t("Que voulez-vous faire ?", "What do you want to do?")}
                className="h-14 w-full bg-transparent text-sm text-ink outline-none placeholder:text-muted"
              />
              <kbd className="rounded-md border border-[var(--line)] px-1.5 py-0.5 text-[10px] text-muted">Esc</kbd>
            </div>

            <ul className="max-h-[52vh] overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-sm text-muted">{t("Aucun résultat", "No results")}</li>
              ) : (
                filtered.map((action, index) => {
                  const showGroup = action.group !== lastGroup;
                  lastGroup = action.group;
                  return (
                    <li key={action.id}>
                      {showGroup ? (
                        <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                          {action.group}
                        </p>
                      ) : null}
                      <button
                        type="button"
                        role="option"
                        aria-selected={index === active}
                        onMouseEnter={() => setActive(index)}
                        onClick={() => runAt(index)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                          index === active ? "bg-accent text-white" : "text-ink"
                        )}
                      >
                        <span>{action.id === "copy" && copied ? t("Copié !", "Copied!") : action.label}</span>
                        {action.hint ? (
                          <span className={cn("text-xs", index === active ? "text-white/80" : "text-muted")}>{action.hint}</span>
                        ) : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
