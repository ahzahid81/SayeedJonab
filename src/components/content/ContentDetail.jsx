"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowLeft,
  Check,
  Link as LinkIcon,
  MessageCircle,
  PlayCircle,
  Video,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";
import { normalizeUrl } from "@/utils/url";

import { getVideoSource } from "@/utils/media";

export default function ContentDetail({ content, settings }) {
  const { t, localize, isRTL } = useLanguage();
  const [copied, setCopied] = useState(false);

  const data = localize(content);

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

  const mediaUrl =
    content?.link ||
    content?.youtubeUrl ||
    content?.facebookUrl ||
    "";

  const videoSource = getVideoSource(mediaUrl);

  const embedUrl = videoSource?.isEmbed ? videoSource.src : "";

  const isYouTube = videoSource?.provider === "youtube";
  const isFacebook = videoSource?.provider === "facebook";

  const hasSocial =
    settings?.social?.youtube || settings?.social?.facebook;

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
            <h1 className="text-4xl font-black leading-tight md:text-5xl">
              {data?.title || t("content")}
            </h1>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="min-w-0">
            {/* Media */}
            {embedUrl ? (
              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white p-2 shadow-xl shadow-slate-200/60">
                <div className="relative aspect-video overflow-hidden rounded-3xl bg-black">
                  {videoSource?.provider === "file" ? (
                    <video
                      src={embedUrl}
                      controls
                      playsInline
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <iframe
                      src={embedUrl}
                      title={data?.title || "Content"}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  )}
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
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-600">
                    <PlayCircle
                      size={90}
                      strokeWidth={1.3}
                      className="text-white/90"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Watch / Open link */}
            {mediaUrl && !embedUrl && (
              <div className="mt-8">
                <a
                  href={mediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 rounded-2xl px-6 py-4 font-bold text-white transition ${
                    isYouTube
                      ? "bg-red-600 hover:bg-red-700"
                      : isFacebook
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-emerald-700 hover:bg-emerald-800"
                  }`}
                >
                  {isYouTube || isFacebook ? (
                    <Video size={20} />
                  ) : (
                    <LinkIcon size={20} />
                  )}

                  {isYouTube
                    ? t("watchOnYoutube")
                    : isFacebook
                    ? t("watchOnFacebook")
                    : t("watchNow")}
                </a>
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
                  {copied && <Check size={18} className="text-emerald-600" />}
                </button>
              </div>
            </div>

            {/* Follow CTA */}
            {hasSocial && (
              <div className="rounded-[28px] bg-gradient-to-br from-emerald-950 to-teal-900 p-8 text-white shadow-xl">
                <h3 className="text-xl font-black">
                  {t("followUs")}
                </h3>

                <div className="mt-6 flex flex-wrap gap-3">
                  {settings?.social?.youtube && (
                    <a
                      href={normalizeUrl(settings.social.youtube, "youtube")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-bold transition hover:bg-red-700"
                    >
                      {t("youtube")}
                    </a>
                  )}

                  {settings?.social?.facebook && (
                    <a
                      href={normalizeUrl(settings.social.facebook, "facebook")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-bold transition hover:bg-blue-700"
                    >
                      {t("facebook")}
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}
