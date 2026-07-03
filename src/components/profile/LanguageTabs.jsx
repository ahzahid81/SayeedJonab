"use client";

export default function LanguageTabs({
  activeLanguage,
  setActiveLanguage,
}) {
  const languages = [
    {
      key: "bangla",
      label: "🇧🇩 বাংলা",
    },
    {
      key: "english",
      label: "🇺🇸 English",
    },
    {
      key: "arabic",
      label: "🇸🇦 العربية",
    },
  ];

  return (
    <div className="mb-8 flex flex-wrap gap-3">
      {languages.map((language) => (
        <button
          key={language.key}
          type="button"
          onClick={() => setActiveLanguage(language.key)}
          className={`rounded-lg px-5 py-3 font-medium transition ${
            activeLanguage === language.key
              ? "bg-green-700 text-white"
              : "border bg-white hover:bg-gray-100"
          }`}
        >
          {language.label}
        </button>
      ))}
    </div>
  );
}