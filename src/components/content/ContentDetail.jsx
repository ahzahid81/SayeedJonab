"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowLeft,
  BookOpen,
  Check,
  Download,
  Headphones,
  Link as LinkIcon,
  MapPin,
  MessageCircle,
  PlayCircle,
  Video,
  Share2,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import {
  getYouTubeEmbedUrl,
  getLocaleTag,
  formatDate,
} from "@/utils/media";

const TYPE_STYLES = {
  khutbah: {
    icon: BookOpen,
    color: "from-emerald-900 via-emerald-700 to-teal-600",
    badge: "bg-emerald-100 text-emerald-700",
  },
  lecture: {
    icon: Video,
    color: "from-sky-900 via-sky-700 to-cyan-500",
    badge: "bg-sky-100 text-sky-700",
  },
  dars: {
    icon: PlayCircle,
    color: "from-amber-900 via-orange-700 to-yellow-500",
    badge: "bg-amber-100 text-amber-700",
  },
};

function getTypeStyle(type = "") {
  return (
    TYPE_STYLES[type.toLowerCase()] || {
      icon: Video,
      color: "from-slate-900 via-slate-700 to-slate-500",
      badge: "bg-slate-100 text-slate-700",
    }
  );
}

export default function ContentDetail({
  content,
  profile,
  settings,
}) {
  const { t, language, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);

  const data = content?.[language] ||
    content?.bangla ||
    content?.english ||
    content?.arabic ||
    {};

  const typeStyle = getTypeStyle(content?.type);
  const Icon = typeStyle.icon;
  const embedUrl = getYouTubeEmbedUrl(content?.youtubeUrl);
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

  const speaker = content?.speaker ||
    profile?.bangla?.name ||
    "";

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 py-16 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,.15),transparent_40%)]" />
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative mx-auto max-w-7xl px-6">
          <Link
            href="/content"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100/90 transition hover:text-yellow-300"
          >
            <ArrowLeft size={18} className={isRTL ? "rotate-180" : ""} />
            {t("backToContent")}
          </Link>

          <div className="mt-8 max-w-3xl">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] ${typeStyle.badge}`}
            >
              <Icon size={15} />
              {t(content?.type)}
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
              {data?.title || t("content")}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-emerald-100/85">
              {speaker && (
                <span className="inline-flex items-center gap-2">
                  <PlayCircle size={17} className="text-yellow-300" />
                  {t("bySpeaker")} {speaker}
                </span>
              )}

              {(content?.mosque || content?.city) && (
                <span className="inline-flex items-center gap-2">
                  <MapPin size={17} className="text-yellow-300" />
                  {[content?.mosque, content?.city, content?.country]
                    .filter(Boolean)
                    .join(", ")}
                </span>
              )}

              {content?.publishDate && (
                <span className="inline-flex items-center gap-2">
                  <Share2 size={16} className="text-yellow-300" />
                  {t("publishedOn")} {formatDate(content.publishDate, locale)}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="min-w-0">
            {/* Media */}
            {embedUrl ? (
              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60">
                <div className="relative aspect-video overflow-hidden rounded-3xl">
                  <iframe
                    src={embedUrl}
                    title={data?.title || "Content"}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                </div>
              </div>
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-[28px] border border-slate-200 shadow-xl shadow-slate-200/60">
                {content?.thumbnail?.trim() ? (
                  <Image
                    src={content.thumbnail}
                    alt={data?.title || "Content"}
                    fill
                    priority
                    className="object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${typeStyle.color}`}
                  >
                    <Icon size={90} strokeWidth={1.3} className="text-white/90" />
                  </div>
                )}
              </div>
            )}

            {/* Description */}
            <div className="mt-10 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
              <h2 className="text-2xl font-black text-slate-950">
                {data?.title || t("content")}
              </h2>

              {data?.description ? (
                <div className="mt-6 whitespace-pre-line leading-8 text-slate-700">
                  {data.description}
                </div>
              ) : (
                <p className="mt-6 leading-8 text-slate-500">
                  {t("clickToWatch")}
                </p>
              )}

              {/* Tags */}
              {Array.isArray(content?.tags) && content.tags.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-6">
                  {content.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-medium text-emerald-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Media Links */}
            {(content?.audioUrl ||
              content?.pdfUrl ||
              content?.youtubeUrl ||
              content?.facebookUrl) && (
              <div className="mt-8 rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
                <h3 className="text-xl font-black text-slate-950">
                  {t("watchNow")}
                </h3>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {content?.youtubeUrl && (
                    <a
                      href={content.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-4 font-bold text-white transition hover:bg-red-700"
                    >
                      <Video size={20} />
                      {t("watchOnYoutube")}
                    </a>
                  )}

                  {content?.facebookUrl && (
                    <a
                      href={content.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700"
                    >
                      <Video size={20} />
                      {t("watchOnFacebook")}
                    </a>
                  )}

                  {content?.audioUrl && (
                    <a
                      href={content.audioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-6 py-4 font-bold text-white transition hover:bg-emerald-800"
                    >
                      <Headphones size={20} />
                      {t("listen")}
                    </a>
                  )}

                  {content?.pdfUrl && (
                    <a
                      href={content.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl border border-slate-300 px-6 py-4 font-bold text-slate-700 transition hover:bg-slate-50"
                    >
                      <Download size={20} />
                      {t("downloadPdf")}
                    </a>
                  )}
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

            {/* Info Card */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="text-xl font-black text-slate-950">
                {t("content")}
              </h3>

              <div className="mt-6 space-y-4 text-sm text-slate-600">
                {content?.speaker && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("bySpeaker")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {content.speaker}
                    </span>
                  </div>
                )}

                {content?.category && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("category")}
                    </span>
                    <span className="text-right font-semibold capitalize text-slate-800">
                      {content.category}
                    </span>
                  </div>
                )}

                {(content?.mosque || content?.city) && (
                  <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <span className="font-medium text-slate-400">
                      {t("atMosque")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {[content.mosque, content.city, content.country]
                        .filter(Boolean)
                        .join(", ")}
                    </span>
                  </div>
                )}

                {content?.publishDate && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-slate-400">
                      {t("publishedOn")}
                    </span>
                    <span className="text-right font-semibold text-slate-800">
                      {formatDate(content.publishDate, locale)}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* CTA */}
            {settings?.social?.youtube || settings?.social?.facebook ? (
              <div className="rounded-[28px] bg-gradient-to-br from-emerald-950 to-teal-900 p-8 text-white shadow-xl">
                <h3 className="text-xl font-black">
                  {t("followUs")}
                </h3>
                <p className="mt-3 text-sm leading-7 text-emerald-100/80">
                  {t("contactDescription")}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {settings?.social?.youtube && (
                    <a
                      href={settings.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold transition hover:bg-red-700"
                    >
                      YouTube
                    </a>
                  )}
                  {settings?.social?.facebook && (
                    <a
                      href={settings.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold transition hover:bg-blue-700"
                    >
                      Facebook
                    </a>
                  )}
                </div>
              </div>
            ) : null}
          </aside>
        </div>
      </section>
    </div>
  );
}
