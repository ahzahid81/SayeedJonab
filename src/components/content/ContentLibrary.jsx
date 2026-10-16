"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  BookOpen,
  FileText,
  PlayCircle,
  Search,
  Video,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import { formatDate, getLocaleTag } from "@/utils/media";

const TYPE_STYLES = {
  khutbah: {
    icon: BookOpen,
    color: "from-emerald-900 via-emerald-700 to-teal-600",
  },
  lecture: {
    icon: Video,
    color: "from-sky-900 via-sky-700 to-cyan-500",
  },
  dars: {
    icon: PlayCircle,
    color: "from-amber-900 via-orange-700 to-yellow-500",
  },
};

function getTypeStyle(type = "") {
  return (
    TYPE_STYLES[type.toLowerCase()] || {
      icon: FileText,
      color: "from-slate-900 via-slate-700 to-slate-500",
    }
  );
}

const CONTENT_TYPES = [
  "khutbah",
  "lecture",
  "dars",
  "series",
  "interview",
  "short-video",
];

export default function ContentLibrary({
  contents = [],
}) {
  const { t, language, isRTL } = useLanguage();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  const locale = getLocaleTag(language);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return contents.filter((item) => {
      const matchesType = !type || item.type === type;

      if (!query) return matchesType;

      const haystack = [
        item.bangla?.title,
        item.english?.title,
        item.arabic?.title,
        item.speaker,
        item.mosque,
        item.city,
        ...(Array.isArray(item.tags) ? item.tags : []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesType && haystack.includes(query);
    });
  }, [contents, search, type]);

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-slate-50 py-16"
    >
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

        {/* Type filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setType("")}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
              !type
                ? "bg-emerald-800 text-white shadow-md shadow-emerald-900/15"
                : "border border-slate-200 bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
            }`}
          >
            {t("allTypes")}
          </button>

          {CONTENT_TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold capitalize transition ${
                type === item
                  ? "bg-emerald-800 text-white shadow-md shadow-emerald-900/15"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-emerald-50 hover:text-emerald-800"
              }`}
            >
              {t(item)}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 rounded-[32px] border border-dashed border-emerald-300 bg-white py-24 text-center shadow-sm">
            <BookOpen
              size={70}
              className="mx-auto text-emerald-600"
            />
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
              const content =
                item[language] ||
                item.bangla ||
                item.english ||
                item.arabic ||
                {};

              const typeStyle = getTypeStyle(item.type);
              const Icon = typeStyle.icon;

              return (
                <Link
                  key={item._id}
                  href={`/content/${item._id}`}
                  className="group overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    {item.thumbnail?.trim() ? (
                      <Image
                        src={item.thumbnail}
                        alt={content?.title || "Content"}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div
                        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${typeStyle.color}`}
                      >
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.18),transparent_45%)]" />
                        <Icon
                          size={68}
                          strokeWidth={1.4}
                          className="relative text-white"
                        />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    <span className="absolute left-6 top-6 rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-900">
                      {t(item.type)}
                    </span>

                    {item.featured && (
                      <span className="absolute right-6 top-6 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm backdrop-blur">
                        {t("featured")}
                      </span>
                    )}
                  </div>

                  <div
                    className={`p-7 ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    <h3 className="line-clamp-2 text-2xl font-bold leading-snug text-slate-900 transition group-hover:text-emerald-700">
                      {content?.title || t("content")}
                    </h3>

                    <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-slate-600">
                      {content?.description || t("clickToWatch")}
                    </p>

                    <div className="mt-8 flex items-center justify-between border-t pt-5">
                      <div className="flex items-center gap-3 text-sm font-semibold text-emerald-700">
                        {item.publishDate && (
                          <span>
                            {formatDate(item.publishDate, locale)}
                          </span>
                        )}
                      </div>

                      <ArrowRight
                        size={20}
                        className="text-emerald-700 transition group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
