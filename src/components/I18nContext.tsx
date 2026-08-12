"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "ar" | "fr";

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => any;
  dir: "ltr" | "rtl";
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

const translations: Record<Lang, any> = {
  en: () => import("../i18n/en.json"),
  ar: () => import("../i18n/ar.json"),
  fr: () => import("../i18n/fr.json"),
};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [dict, setDict] = useState<any>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("egos-lang") as Lang) : null;
    if (saved && ["en", "ar", "fr"].includes(saved)) {
      setLangState(saved);
    }
  }, []);

  useEffect(() => {
    translations[lang]().then((mod: any) => {
      setDict(mod.default || mod);
      setLoaded(true);
    });
    if (typeof window !== "undefined") {
      localStorage.setItem("egos-lang", lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      document.body.dir = lang === "ar" ? "rtl" : "ltr";
    }
  }, [lang]);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
  };

  const t = (key: string): any => {
    const keys = key.split(".");
    let value = dict;
    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }
    return value;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir: lang === "ar" ? "rtl" : "ltr" }}>
      {loaded ? children : <div className="min-h-screen bg-egos-dark" />}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
