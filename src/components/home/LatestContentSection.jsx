"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  BookOpen,
  Link as LinkIcon,
  PlayCircle,
} from "lucide-react";
import { FaFacebookF, FaYoutube } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";
import { getVideoSource } from "@/utils/media";

function getContentVideoUrl(item) {
  return item?.link || item?.youtubeUrl || item?.facebookUrl || "";
}

export default function LatestContentSection({ contents = [] }) {
  const { t, localize, isRTL } = useLanguage();

  const items = contents.map((item) => {
    const video = getVideoSource(getContentVideoUrl(item));

    return {
      raw: item,
      data: localize(item),
      video,
      thumbnail: item.thumbnail?.trim()
        ? item.thumbnail
        : video?.thumbnail || "",
    };
  });

  const playable = items.filter((item) => item.video?.isEmbed);

  const [activeId, setActiveId] = useState(
    () => playable[0]?.raw?._id ?? null
  );

  const [autoplay, setAutoplay] = useState(false);

  const active =
    items.find((item) => item.raw._id === activeId) ||
    playable[0] ||
    items[0] ||
    null;

  const activeSource = active
    ? getVideoSource(getContentVideoUrl(active.raw), { autoplay })
    : null;

  function selectVideo(id) {
    setActiveId(id);
    setAutoplay(true);
  }

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white py-20"
    >
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,#065f46_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}

        <div
          className={`mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between ${
            isRTL ? "lg:flex-row-reverse" : ""
          }`}
        >
          <div className={isRTL ? "text-right" : "text-left"}>
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
              {t("latestContent")}
            </span>

            <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight text-gray-900 lg:text-4xl">
              {t("khutbahLecturesDars")}
            </h2>

            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
              {t("latestContentDescription")}
            </p>
          </div>

          <Link
            href="/content"
            className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-700 px-6 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
          >
            {t("viewAll")}

            <ArrowRight size={18} className={isRTL ? "rotate-180" : ""} />
          </Link>
        </div>

        {/* Empty State */}

        {items.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-emerald-300 bg-white py-24 text-center shadow-sm">
            <BookOpen size={70} className="mx-auto text-emerald-600" />

            <h3 className="mt-6 text-2xl font-bold">{t("noContent")}</h3>

            <p className="mx-auto mt-3 max-w-lg text-gray-500">
              {t("publishedContentWillAppear")}
            </p>
          </div>
        ) : playable.length > 0 ? (
          /* ================= Video timeline ================= */

          <div className="grid gap-8 lg:grid-cols-[1.7fr_1fr]">
            {/* Player */}

            <div className="min-w-0">
              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-black shadow-2xl shadow-slate-300/50">
                <div className="relative aspect-video">
                  {activeSource?.provider === "file" ? (
                    <video
                      key={active?.raw?._id}
                      src={activeSource.src}
                      controls
                      playsInline
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <iframe
                      key={`${active?.raw?._id}-${autoplay}`}
                      src={activeSource?.src || ""}
                      title={active?.data?.title || "Video"}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  )}
                </div>
              </div>

              {/* Active meta */}

              <div
                className={`mt-5 flex flex-wrap items-center justify-between gap-4 ${
                  isRTL ? "flex-row-reverse" : ""
                }`}
              >
                <h3 className="text-xl font-bold text-gray-900 md:text-2xl">
                  {active?.data?.title}
                </h3>

                {activeSource?.provider === "youtube" && (
                  <a
                    href={activeSource.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-700"
                  >
                    <FaYoutube size={17} />
                    {t("watchOnYoutube")}
                  </a>
                )}

                {activeSource?.provider === "facebook" && (
                  <a
                    href={activeSource.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    <FaFacebookF size={15} />
                    {t("watchOnFacebook")}
                  </a>
                )}
              </div>
            </div>

            {/* Playlist */}

            <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
                {t("latestContent")}
              </h3>

              <ul className="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1 lg:max-h-[520px]">
                {items.map((item) => {
                  const isActive = item.raw._id === active?.raw?._id;
                  const canPlay = item.video?.isEmbed;

                  const inner = (
                    <>
                      <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                        {item.thumbnail ? (
                          <Image
                            src={item.thumbnail}
                            alt={item.data?.title || "Content"}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-600">
                            <PlayCircle size={26} className="text-white" />
                          </div>
                        )}

                        {canPlay && (
                          <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                            <PlayCircle
                              size={30}
                              className="text-white"
                              fill="white"
                            />
                          </span>
                        )}
                      </div>

                      <div className="min-w-0">
                        <p
                          className={`line-clamp-2 text-sm font-bold ${
                            isActive
                              ? "text-emerald-700"
                              : "text-slate-800"
                          }`}
                        >
                          {item.data?.title}
                        </p>

                        <span className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-400">
                          {item.video?.provider === "youtube" && (
                            <>
                              <FaYoutube size={13} />
                              {t("youtube")}
                            </>
                          )}

                          {item.video?.provider === "facebook" && (
                            <>
                              <FaFacebookF size={12} />
                              {t("facebook")}
                            </>
                          )}

                          {item.video?.provider === "file" && (
                            <>
                              <PlayCircle size={13} />
                              {t("watchNow")}
                            </>
                          )}

                          {!canPlay && (
                            <>
                              <LinkIcon size={13} />
                              {t("viewDetails")}
                            </>
                          )}
                        </span>
                      </div>
                    </>
                  );

                  const baseClass =
                    "flex w-full items-center gap-3 rounded-2xl border p-2 text-left transition";

                  if (canPlay) {
                    return (
                      <li key={item.raw._id}>
                        <button
                          type="button"
                          onClick={() => selectVideo(item.raw._id)}
                          className={`${baseClass} ${
                            isActive
                              ? "border-emerald-600 bg-emerald-50"
                              : "border-slate-200 hover:border-emerald-300 hover:bg-slate-50"
                          }`}
                        >
                          {inner}
                        </button>
                      </li>
                    );
                  }

                  return (
                    <li key={item.raw._id}>
                      <Link
                        href={`/content/${item.raw._id}`}
                        className={`${baseClass} border-slate-200 hover:border-emerald-300 hover:bg-slate-50`}
                      >
                        {inner}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : (
          /* ================= Text-only fallback ================= */

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {items.map((item) => (
              <Link
                key={item.raw._id}
                href={`/content/${item.raw._id}`}
                className="group overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.data?.title || "Content"}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-600">
                      <PlayCircle
                        size={74}
                        strokeWidth={1.4}
                        className="text-white"
                      />
                    </div>
                  )}
                </div>

                <div
                  className={`p-7 ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                >
                  <h3 className="line-clamp-2 text-2xl font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700">
                    {item.data?.title}
                  </h3>

                  <div className="mt-6 flex items-center justify-between border-t pt-5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                      <PlayCircle size={18} />
                      {t("watchNow")}
                    </span>

                    <ArrowRight
                      size={20}
                      className={`text-emerald-700 transition group-hover:translate-x-1 ${
                        isRTL ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
