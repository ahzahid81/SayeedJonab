"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  CalendarDays,
  Clock,
  Search,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import { formatDate, getLocaleTag } from "@/utils/media";

export default function ProgramsList({ programs = [] }) {
  const { t, localize, language, isRTL } = useLanguage();
  const [search, setSearch] = useState("");

  const locale = getLocaleTag(language);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return programs;

    return programs.filter((item) => {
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
  }, [programs, search]);

  // Split into upcoming (today or later, soonest first) and past
  // (most recent first), so finished programs no longer look upcoming.
  const { upcoming, past } = useMemo(() => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const upcomingList = [];
    const pastList = [];

    filtered.forEach((item) => {
      const date = item.programDate ? new Date(item.programDate) : null;

      if (date && date < today) {
        pastList.push(item);
      } else {
        upcomingList.push(item);
      }
    });

    const time = (item) =>
      item.programDate ? new Date(item.programDate).getTime() : Infinity;

    upcomingList.sort((a, b) => time(a) - time(b));
    pastList.sort((a, b) => time(b) - time(a));

    return { upcoming: upcomingList, past: pastList };
  }, [filtered]);

  function renderCard(program, isPast = false) {
    const data = localize(program);

    return (
      <article
        key={program._id}
        className={`group overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-3 hover:shadow-2xl ${
          isPast ? "opacity-90" : ""
        }`}
      >
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          {program.banner?.trim() ? (
            <Image
              src={program.banner}
              alt={data?.title || "Program"}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="object-contain"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-600">
              <Sparkles
                size={68}
                className="text-white/80"
              />
            </div>
          )}

          <span
            className={`absolute top-4 ${
              isRTL ? "right-4" : "left-4"
            } rounded-full px-3 py-1 text-xs font-bold shadow ${
              isPast
                ? "bg-slate-800/85 text-white"
                : "bg-yellow-400 text-emerald-950"
            }`}
          >
            {isPast ? t("completedProgram") : t("upcomingBadge")}
          </span>
        </div>

        <div
          className={`p-7 ${
            isRTL ? "text-right" : "text-left"
          }`}
        >
          <h3 className="line-clamp-2 text-2xl font-black text-slate-900">
            {data?.title || t("program")}
          </h3>

          {data?.description && (
            <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
              {data.description}
            </p>
          )}

          <div className="mt-6 space-y-3 text-sm text-slate-600">
            {program.programDate && (
              <div className="flex items-center gap-3">
                <CalendarDays
                  size={18}
                  className="text-emerald-700"
                />

                <span>
                  {formatDate(
                    program.programDate,
                    locale
                  )}
                </span>
              </div>
            )}

            {program.startTime && (
              <div className="flex items-center gap-3">
                <Clock
                  size={18}
                  className="text-emerald-700"
                />

                <span>{program.startTime}</span>
              </div>
            )}
          </div>

          <Link
            href={`/programs/${program._id}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-700 px-6 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
          >
            {t("viewDetails")}
          </Link>
        </div>
      </article>
    );
  }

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
              {t("events")}
            </span>

            <h1 className="mt-5 text-4xl font-black leading-tight text-slate-950 lg:text-5xl">
              {t("programs")}
            </h1>

            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              {t("programsPageDescription")}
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
              placeholder={t("searchPrograms")}
              className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-12 pr-5 text-sm font-medium text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            />
          </div>
        </div>

        {/* Grid */}

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-[32px] border border-dashed border-emerald-300 bg-white py-24 text-center shadow-sm">
            <Sparkles
              size={70}
              className="mx-auto text-emerald-700"
            />

            <h3 className="mt-6 text-2xl font-bold text-slate-900">
              {t("noUpcomingPrograms")}
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-gray-500">
              {t("filteredNoResults")}
            </p>
          </div>
        ) : (
          <>
            {upcoming.length > 0 ? (
              <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                {upcoming.map((program) => renderCard(program))}
              </div>
            ) : (
              <div className="mt-12 rounded-[32px] border border-dashed border-emerald-300 bg-white py-14 text-center shadow-sm">
                <h3 className="text-xl font-bold text-slate-900">
                  {t("noUpcomingPrograms")}
                </h3>

                <p className="mx-auto mt-3 max-w-lg text-gray-500">
                  {t("programsWillAppear")}
                </p>
              </div>
            )}

            {past.length > 0 && (
              <div className="mt-20">
                <h2
                  className={`text-3xl font-black text-slate-950 ${
                    isRTL ? "text-right" : "text-left"
                  }`}
                >
                  {t("pastPrograms")}
                </h2>

                <div className="mt-8 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                  {past.map((program) => renderCard(program, true))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
