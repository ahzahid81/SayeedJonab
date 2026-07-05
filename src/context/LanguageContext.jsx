"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";


const LanguageContext = createContext(null);


const LANGUAGE_MAP = {
  en: {
    key: "english",
    dir: "ltr",
    lang: "en",
    font: "font-en",
  },
  bn: {
    key: "bangla",
    dir: "ltr",
    lang: "bn",
    font: "font-bn",
  },
  ar: {
    key: "arabic",
    dir: "rtl",
    lang: "ar",
    font: "font-ar",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    const saved = localStorage.getItem("language");

    if (saved && LANGUAGE_MAP[saved]) {
      setLanguage(saved);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);

    const config = LANGUAGE_MAP[language];

    document.documentElement.lang = config.lang;
    document.documentElement.dir = config.dir;

    document.body.classList.remove(
      "font-en",
      "font-bn",
      "font-ar"
    );

    document.body.classList.add(config.font);
  }, [language]);

  const value = useMemo(
    () => ({
      language,

      setLanguage,

      isRTL: LANGUAGE_MAP[language].dir === "rtl",

      translate(data) {
        if (!data) return "";

        return (
          data[LANGUAGE_MAP[language].key] ||
          data.english ||
          data.bangla ||
          data.arabic ||
          ""
        );
      },
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}