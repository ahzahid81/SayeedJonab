"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  CalendarDays,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import { formatDate, getLocaleTag } from "@/utils/media";

const PROGRAM_TYPES = [
  "conference",
  "friday-khutbah",
  "public-lecture",
  "seminar",
  "course",
  "dawah-tour",
  "ramadan-program",
  "hajj-program",
  "umrah-program",
];

export default function ProgramsList({
  programs = [],
}) {
  const { t, language, isRTL } = useLanguage();
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");

  const locale = getLocaleTag(language);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();

    return programs.filter((item) => {
      const matchesType = !type || item.type === type;

      if (!query) return matchesType;

      const haystack = [
        item.bangla?.title,
        item.english?.title,
        item.arabic?.title,
        item.city,
        item.country,
        item.venue,
        item.organizer,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesType && haystack.includes(query);
    });
  }, [programs, search, type]);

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

          {PROGRAM_TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setType(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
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
          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((program) => {
              const data =
                program[language] ||
                program.bangla ||
                program.english ||
                program.arabic ||
                {};

              return (
                <article
                  key={program._id}
                  className="group overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    {program.banner?.trim() ? (
                      <Image
                        src={program.banner}
                        alt={data?.title || "Program"}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-600">
                        <Sparkles
                          size={68}
                          className="text-white/80"
                        />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <span className="absolute bottom-5 left-5 rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold uppercase text-gray-900">
                      {t(program.type)}
                    </span>

                    {program.featured && (
                      <span className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-emerald-800 shadow-sm backdrop-blur">
                        {t("featured")}
                      </span>
                    )}
                  </div>

                  <div
                    className={`p-7 ${
                      isRTL ? "text-right" : "text-left"
                    }`}
                  >
                    <h3 className="line-clamp-2 text-2xl font-black text-slate-900">
                      {data?.title || t("program")}
                    </h3>

                    {data?.shortDescription && (
                      <p className="mt-4 line-clamp-3 leading-7 text-slate-600">
                        {data.shortDescription}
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
                            {formatDate(program.programDate, locale)}
                          </span>
                        </div>
                      )}

                      {(program.city || program.country) && (
                        <div className="flex items-center gap-3">
                          <MapPin
                            size={18}
                            className="text-emerald-700"
                          />
                          <span>
                            {[program.venue, program.city, program.country]
                              .filter(Boolean)
                              .join(", ")}
                          </span>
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
            })}
          </div>
        )}
      </div>
    </section>
  );
}
