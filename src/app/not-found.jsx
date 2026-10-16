"use client";

import Link from "next/link";
import { FileQuestion } from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function NotFound() {
  const { t, isRTL } = useLanguage();

  return (
    <div
      dir={isRTL ? "rtl" : "ltr"}
      className="flex min-h-[70vh] items-center justify-center px-6"
    >
      <div className="text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-emerald-50 text-emerald-700">
          <FileQuestion size={52} />
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
          404
        </p>

        <h1 className="mt-3 text-5xl font-black text-slate-950">
          {t("notFound")}
        </h1>

        <p className="mx-auto mt-5 max-w-md leading-8 text-slate-600">
          {t("contentNotFound")}
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-emerald-800 px-8 py-4 font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:bg-emerald-900"
        >
          {t("home")}
        </Link>
      </div>
    </div>
  );
}
