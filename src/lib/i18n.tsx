import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Locale = "ru" | "kz";
/** Текст на сайте: просто строка или пара переводов { ru, kz }. */
export type Text = string | { ru: string; kz?: string };

const LocaleContext = createContext<{ locale: Locale; setLocale: (l: Locale) => void }>({
  locale: "ru",
  setLocale: () => {},
});

export function LocaleProvider({ children, defaultLocale = "ru" }: { children: ReactNode; defaultLocale?: Locale }) {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  useEffect(() => {
    document.documentElement.lang = locale === "kz" ? "kk" : "ru";
  }, [locale]);
  return <LocaleContext.Provider value={{ locale, setLocale }}>{children}</LocaleContext.Provider>;
}

export const useLocale = () => useContext(LocaleContext);

/** t(текст) → строка на текущем языке (если перевода нет — русский). */
export function useT() {
  const { locale } = useLocale();
  return useCallback(
    (v: Text) => (typeof v === "string" ? v : locale === "kz" && v.kz ? v.kz : v.ru),
    [locale],
  );
}
