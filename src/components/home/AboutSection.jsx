"use client";

import Link from "next/link";

import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection({ profile }) {
  const { t, localize, isRTL } = useLanguage();

  const text = localize(profile);

  // The homepage shows the short biography; the full biography lives on /about.
  const biography = text?.shortBio || text?.description || "";

  if (!biography) {
    return null;
  }

  return (
    <section dir={isRTL ? "rtl" : "ltr"} className="relative bg-white py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
          {t("aboutScholar")}
        </span>

        <p className="mt-7 whitespace-pre-line text-lg leading-9 text-slate-600">
          {biography}
        </p>

        <Link
          href="/about"
          className="mt-9 inline-flex rounded-xl bg-emerald-700 px-8 py-4 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-800"
        >
          {t("readBiography")}
        </Link>
      </div>
    </section>
  );
}
