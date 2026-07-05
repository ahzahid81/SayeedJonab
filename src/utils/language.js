export const LANGUAGES = {
  en: "english",
  bn: "bangla",
  ar: "arabic",
};

export function getSavedLanguage() {
  if (typeof window === "undefined") return "en";

  return localStorage.getItem("language") || "en";
}

export function saveLanguage(language) {
  localStorage.setItem("language", language);
}

export function getLocalizedValue(data, language) {
  if (!data) return "";

  const key = LANGUAGES[language] || "english";

  return (
    data[key] ||
    data.english ||
    data.bangla ||
    data.arabic ||
    ""
  );
}