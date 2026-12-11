"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Mode } from "@/content/data";

const STORAGE_KEY = "ik-mode";

type ModeContextValue = {
  mode: Mode;
  setMode: (mode: Mode) => void;
  toggleMode: () => void;
};

const ModeContext = createContext<ModeContextValue | null>(null);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>("engineer");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "athlete" || saved === "engineer") setModeState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("mode-athlete", mode === "athlete");
    window.localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const setMode = useCallback((next: Mode) => setModeState(next), []);
  const toggleMode = useCallback(
    () => setModeState((current) => (current === "engineer" ? "athlete" : "engineer")),
    []
  );

  return <ModeContext.Provider value={{ mode, setMode, toggleMode }}>{children}</ModeContext.Provider>;
}

export function useMode() {
  const ctx = useContext(ModeContext);
  if (!ctx) throw new Error("useMode must be used inside ModeProvider");
  return ctx;
}
