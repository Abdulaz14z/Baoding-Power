import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { translations } from "../i18n/translations";

const STORAGE_KEY = "bp_lang";

const LanguageContext = createContext(null);

function getInitialLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === "ru" || saved === "en" || saved === "uz" ? saved : "uz";
}

export function LanguageProvider({ children, pageTitleKey = "__title" }) {
  const [lang, setLangState] = useState(getInitialLang);

  const t = useMemo(() => translations[lang] || translations.uz, [lang]);

  const setLang = (next) => {
    setLangState(next);
    localStorage.setItem(STORAGE_KEY, next);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    const title = t[pageTitleKey] || t.__title;
    if (title) document.title = title;
  }, [lang, t, pageTitleKey]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
