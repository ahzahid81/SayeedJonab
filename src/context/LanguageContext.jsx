"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { ui } from "@/locales/ui";


const LanguageContext = createContext(null);

function toCamelCase(value) {
    return String(value)
        .replace(/-([a-z])/g, (_, letter) =>
            letter.toUpperCase()
        )
        .replace(/\s+([a-z])/g, (_, letter) =>
            letter.toUpperCase()
        );
}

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

    function localize(data) {
        if (!data) return {};

        const key = LANGUAGE_MAP[language].key;

        return (
            data[key] ||
            data.english ||
            data.bangla ||
            data.arabic ||
            {}
        );
    }

    const value = useMemo(
        () => ({
            language,

            setLanguage,

            localize,

            isRTL: LANGUAGE_MAP[language].dir === "rtl",

            t(value) {

                if (!value) return "";

                // Database object
                if (typeof value === "object") {

                    return (
                        value[LANGUAGE_MAP[language].key] ||
                        value.english ||
                        value.bangla ||
                        value.arabic ||
                        ""
                    );

                }

                // UI Dictionary
                if (typeof value === "string") {

                    return (
                        ui[value]?.[language] ||
                        ui[toCamelCase(value)]?.[language] ||
                        value
                    );

                }

                return "";

            }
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