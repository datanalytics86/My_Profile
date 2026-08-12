import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/profile";

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: <T extends { es: string; en: string }>(value: T) => string;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    const stored = window.localStorage.getItem("na-lang");
    if (stored === "es" || stored === "en") setLangState(stored);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("na-lang", next);
    document.documentElement.lang = next === "es" ? "es" : "en";
  };

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      t: (entry) => entry[lang],
    }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside LangProvider");
  return ctx;
}
