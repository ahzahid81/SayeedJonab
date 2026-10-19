"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  Link as LinkIcon,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import { getLocaleTag, formatDate } from "@/utils/media";

export default function ProgramDetail({ program }) {
  const { t, localize, language, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);

  const data = localize(program);

  const locale = getLocaleTag(language);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    (data?.title || "").trim()
  )}`;

  function shareOnWhatsApp(e) {
    const text = `${data?.title || ""} ${window.location.href}`.trim();
    e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 py-16 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto max-w-7xl px-6">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100/90 transition hover:text-yellow-300"
          >
            <ArrowLeft
              size={18}
              className={isRTL ? "rotate-180" : ""}
            />
            {t("backToPrograms")}
          </Link>

          <div className="mt-8 max-w-3xl">
            <h1 className="text-4xl font-black leading-tight md:text-5xl">
              {data?.title || t("program")}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-emerald-100/85">
              {program?.programDate && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays
                    size={17}
                    className="text-yellow-300"
                  />
                  {formatDate(program.programDate, locale)}
                </span>
              )}

              {program?.startTime && (
                <span className="inline-flex items-center gap-2">
                  <Clock
                    size={17}
                    className="text-yellow-300"
                  />
                  {program.startTime}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="min-w-0">
            {/* Banner */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-slate-200 bg-slate-100 shadow-xl shadow-slate-200/60">
              {program?.banner?.trim() ? (
                <Image
                  src={program.banner}
                  alt={data?.title || "Program"}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-600">
                  <Sparkles
                    size={90}
                    strokeWidth={1.3}
                    className="text-white/80"
                  />
                </div>
              )}
            </div>

            {/* Description */}
            {data?.description && (
              <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
                <h2 className="text-2xl font-black text-slate-950">
                  {t("program")}
                </h2>

                <div className="mt-6 whitespace-pre-line leading-8 text-slate-700">
                  {data.description}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Share */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-black text-slate-950">
                {t("shareThis")}
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappShare}
                  onClick={shareOnWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl bg-green-600 px-5 py-3.5 font-bold text-white transition hover:bg-green-700"
                >
                  <MessageCircle size={19} />
                  {t("shareOnWhatsapp")}
                </a>

                <button
                  type="button"
                  onClick={copyLink}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 px-5 py-3.5 font-bold text-slate-700 transition hover:bg-slate-50"
                >
                  <span className="flex items-center gap-3">
                    <LinkIcon size={19} />
                    {copied ? t("copied") : t("copyLink")}
                  </span>
                  {copied && (
                    <Check
                      size={18}
                      className="text-emerald-600"
                    />
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
