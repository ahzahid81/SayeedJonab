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

import { useLanguage } from "@/context/LanguageContext";

export default function ContentLibrary({ contents = [] }) {
  const { t, localize, isRTL } = useLanguage();
  const [search, setSearch] = useState("");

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
              const content = localize(item);

              return (
                <Link
                  key={item._id}
                  href={`/content/${item._id}`}
                  className="group overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    {item.thumbnail?.trim() ? (
                      <Image
                        src={item.thumbnail}
                        alt={content?.title || "Content"}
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

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-500 group-hover:opacity-100">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-950/40 backdrop-blur-sm">
                        <PlayCircle
                          size={40}
                          className="text-white"
                          fill="white"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    className={`p-7 ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    <h3 className="line-clamp-2 text-2xl font-bold leading-snug text-slate-900 transition group-hover:text-emerald-700">
                      {content?.title || t("content")}
                    </h3>

                    <div className="mt-8 flex items-center justify-between border-t pt-5">
                      <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700">
                        <PlayCircle size={18} />

                        {t("watchNow")}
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
