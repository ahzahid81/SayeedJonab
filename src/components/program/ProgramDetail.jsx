"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowLeft,
  CalendarDays,
  Check,
  Clock,
  ExternalLink,
  Link as LinkIcon,
  MapPin,
  MessageCircle,
  Sparkles,
  Ticket,
  User,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import {
  getLocaleTag,
  formatDate,
} from "@/utils/media";

export default function ProgramDetail({
  program,
  profile,
  settings,
}) {
  const { t, language, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);

  const data =
    program?.[language] ||
    program?.bangla ||
    program?.english ||
    program?.arabic ||
    {};

  const locale = getLocaleTag(language);
  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href
      : "";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  }

  const whatsappShare = shareUrl
    ? `https://wa.me/?text=${encodeURIComponent(
        `${data?.title || ""} ${shareUrl}`
      )}`
    : "#";

  const whatsapp =
    profile?.whatsapp ||
    settings?.whatsapp ||
    "";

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
            <ArrowLeft size={18} className={isRTL ? "rotate-180" : ""} />
            {t("backToPrograms")}
          </Link>

          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-gray-900">
              <Sparkles size={14} />
              {t(program?.type)}
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
              {data?.title || t("program")}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-emerald-100/85">
              {program?.programDate && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={17} className="text-yellow-300" />
                  {formatDate(program.programDate, locale)}
                </span>
              )}

              {(program?.startTime || program?.endTime) && (
                <span className="inline-flex items-center gap-2">
                  <Clock size={17} className="text-yellow-300" />
                  {[program.startTime, program.endTime]
                    .filter(Boolean)
                    .join(" - ")}
                </span>
              )}

              {(program?.city || program?.country) && (
                <span className="inline-flex items-center gap-2">
                  <MapPin size={17} className="text-yellow-300" />
                  {[program.venue, program.city, program.country]
                    .filter(Boolean)
                    .join(", ")}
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
            <div className="relative aspect-video overflow-hidden rounded-[28px] border border-slate-200 shadow-xl shadow-slate-200/60">
              {program?.banner?.trim() ? (
                <Image
                  src={program.banner}
                  alt={data?.title || "Program"}
                  fill
                  priority
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-600">
                  <Sparkles size={90} strokeWidth={1.3} className="text-white/80" />
                </div>
              )}
            </div>

            {/* Description */}
            <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
              <h2 className="text-2xl font-black text-slate-950">
                {t("program")}
              </h2>

              {data?.description ? (
                <div className="mt-6 whitespace-pre-line leading-8 text-slate-700">
                  {data.description}
                </div>
              ) : data?.shortDescription ? (
                <p className="mt-6 leading-8 text-slate-600">
                  {data.shortDescription}
                </p>
              ) : (
                <p className="mt-6 leading-8 text-slate-500">
                  {t("programDescription")}
                </p>
              )}
            </div>

            {/* Map */}
            {program?.googleMap && (
              <div className="mt-8 overflow-hidden rounded-[28px] border border-slate-200 bg-white p-2 shadow-sm">
                <iframe
                  src={program.googleMap}
                  width="100%"
                  height="420"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-[420px] w-full rounded-3xl"
                />
              </div>
            )}

            {/* Action Links */}
            {(program?.registrationUrl ||
              program?.facebookEventUrl ||
              program?.youtubeLiveUrl) && (
              <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-black text-slate-950">
                  {t("viewDetails")}
                </h3>

                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  {program?.registrationUrl && (
                    <a
                      href={program.registrationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-6 py-4 font-bold text-white transition hover:bg-emerald-800"
                    >
                      <Ticket size={20} />
                      {t("register")}
                    </a>
                  )}

                  {program?.facebookEventUrl && (
                    <a
                      href={program.facebookEventUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
                    >
                      <ExternalLink size={20} />
                      Facebook
                    </a>
                  )}

                  {program?.youtubeLiveUrl && (
                    <a
                      href={program.youtubeLiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 font-bold text-white transition hover:bg-red-700"
                    >
                      <ExternalLink size={20} />
                      YouTube Live
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Info */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-black text-slate-950">
                {t("viewDetails")}
              </h3>

              <div className="mt-6 space-y-4 text-sm text-slate-600">
                {program?.programDate && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("date")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {formatDate(program.programDate, locale)}
                    </span>
                  </div>
                )}

                {(program?.startTime || program?.endTime) && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("time")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {[program.startTime, program.endTime]
                        .filter(Boolean)
                        .join(" - ")}
                    </span>
                  </div>
                )}

                {program?.venue && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("venue")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {program.venue}
                    </span>
                  </div>
                )}

                {(program?.city || program?.country) && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("address")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {[program.city, program.country]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </div>
                )}

                {program?.organizer && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-slate-400">
                      {t("organizer")}
                    </span>
                    <span className="flex items-center gap-2 text-right font-semibold text-slate-800">
                      <User size={15} />
                      {program.organizer}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Share */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-black text-slate-950">
                {t("shareThis")}
              </h3>

              <div className="mt-6 flex flex-col gap-3">
                <a
                  href={whatsappShare}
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
                  {copied && <Check size={18} className="text-emerald-600" />}
                </button>
              </div>
            </div>

            {/* Invite CTA */}
            {whatsapp && (
              <div className="rounded-[28px] bg-gradient-to-br from-emerald-950 to-teal-900 p-8 text-white shadow-xl">
                <h3 className="text-xl font-black">
                  {t("inviteScholar")}
                </h3>
                <p className="mt-3 text-sm leading-7 text-emerald-100/80">
                  {t("inviteScholarDescription")}
                </p>
                <a
                  href={`https://wa.me/${whatsapp.replace(
                    /[^0-9]/g,
                    ""
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-yellow-400 px-6 py-3 font-bold text-gray-900 transition hover:bg-yellow-300"
                >
                  <MessageCircle size={18} />
                  {t("contactNow")}
                </a>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
