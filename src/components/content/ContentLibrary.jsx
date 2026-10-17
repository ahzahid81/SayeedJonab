"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  BookOpen,
  PlayCircle,
  Search,
} from "lucide-react";
import { FaFacebookF, FaYoutube } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";
import { getVideoSource } from "@/utils/media";

function getContentVideoUrl(item) {
  return item?.link || item?.youtubeUrl || item?.facebookUrl || "";
}

export default function ContentLibrary({ contents = [] }) {
  const { t, localize, isRTL } = useLanguage();
  const [search, setSearch] = useState("");
  const [playingId, setPlayingId] = useState(null);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return contents;

    return contents.filter((item) => {
      const haystack = [
        item.bangla?.title,
        item.english?.title,
        item.arabic?.title,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [contents, search]);

  return (
    <section dir={isRTL ? "rtl" : "ltr"} className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}

        <div
          className={`flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${
            isRTL ? "lg:flex-row-reverse" : ""
          }`}
        >
          <div className={isRTL ? "text-right" : "text-left"}>
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
              {t("contentLibrary")}
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950 lg:text-5xl">
              {t("khutbahLecturesDars")}
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              {t("contentPageDescription")}
            </p>
          </div>

          <div
            className={`relative w-full lg:w-80 ${
              isRTL ? "lg:mr-auto" : "lg:ml-auto"
            }`}
          >
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("searchContent")}
              className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-5 text-sm font-medium text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            />
          </div>
        </div>

        {/* Grid */}

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-[32px] border border-dashed border-emerald-300 bg-white py-24 text-center shadow-sm">
            <BookOpen size={70} className="mx-auto text-emerald-600" />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              {t("noData")}
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-gray-500">
              {t("filteredNoResults")}
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((item) => {
              const data = localize(item);
              const url = getContentVideoUrl(item);
              const video = getVideoSource(url);

              const thumbnail = item.thumbnail?.trim()
                ? item.thumbnail
                : video?.thumbnail || "";

              const isPlaying =
                playingId === item._id && video?.isEmbed;

              const playSource = getVideoSource(url, {
                autoplay: true,
              });

              return (
                <div
                  key={item._id}
                  className="group flex flex-col overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Media */}

                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    {isPlaying ? (
                      <div className="absolute inset-0 bg-black">
                        {playSource?.provider === "file" ? (
                          <video
                            src={playSource.src}
                            controls
                            autoPlay
                            playsInline
                            className="h-full w-full"
                          />
                        ) : (
                          <iframe
                            src={playSource?.src || ""}
                            title={data?.title || "Content"}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full"
                          />
                        )}
                      </div>
                    ) : (
                      <>
                        {thumbnail ? (
                          <Image
                            src={thumbnail}
                            alt={data?.title || "Content"}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                            className="object-cover transition duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-600">
                            <PlayCircle
                              size={68}
                              strokeWidth={1.4}
                              className="text-white"
                            />
                          </div>
                        )}

                        {video?.isEmbed && (
                          <button
                            type="button"
                            onClick={() => setPlayingId(item._id)}
                            aria-label={t("watchNow")}
                            className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/35"
                          >
                            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-950/50 backdrop-blur-sm transition group-hover:scale-110">
                              <PlayCircle
                                size={40}
                                className="text-white"
                                fill="white"
                              />
                            </span>
                          </button>
                        )}

                        {video?.provider === "youtube" && (
                          <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-red-600/95 px-3 py-1 text-xs font-bold text-white shadow">
                            <FaYoutube size={13} />
                            {t("youtube")}
                          </span>
                        )}

                        {video?.provider === "facebook" && (
                          <span className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-blue-600/95 px-3 py-1 text-xs font-bold text-white shadow">
                            <FaFacebookF size={11} />
                            {t("facebook")}
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  {/* Body */}

                  <div
                    className={`flex flex-1 flex-col p-7 ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    <Link
                      href={`/content/${item._id}`}
                      className="line-clamp-2 text-2xl font-bold leading-snug text-slate-900 transition hover:text-emerald-700"
                    >
                      {data?.title || t("content")}
                    </Link>

                    <div className="mt-auto flex items-center justify-between border-t pt-5">
                      {video?.isEmbed ? (
                        <button
                          type="button"
                          onClick={() => setPlayingId(item._id)}
                          className="flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
                        >
                          <PlayCircle size={18} />
                          {t("watchNow")}
                        </button>
                      ) : (
                        <Link
                          href={`/content/${item._id}`}
                          className="flex items-center gap-2 text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
                        >
                          <PlayCircle size={18} />
                          {t("watchNow")}
                        </Link>
                      )}

                      <Link
                        href={`/content/${item._id}`}
                        aria-label={t("viewDetails")}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
                      >
                        <ArrowRight
                          size={18}
                          className={isRTL ? "rotate-180" : ""}
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
