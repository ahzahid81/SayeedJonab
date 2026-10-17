"use client";

import Image from "next/image";
import Link from "next/link";

import {
  CalendarDays,
  Clock,
  Sparkles,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

import { formatDate, getLocaleTag } from "@/utils/media";

export default function ProgramsSection({ programs = [] }) {
  const { t, localize, language, isRTL } = useLanguage();

  const locale = getLocaleTag(language);

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}

        <div
          className={`mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${
            isRTL ? "md:flex-row-reverse" : ""
          }`}
        >
          <div className={isRTL ? "text-right" : "text-left"}>
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t("upcomingPrograms")}
            </span>

            <h2 className="mt-5 text-4xl font-black text-gray-900 lg:text-5xl">
              {t("joinUpcomingEvents")}
            </h2>

            <p className="mt-4 max-w-2xl text-lg text-gray-600">
              {t("programDescription")}
            </p>
          </div>

          <Link
            href="/programs"
            className="rounded-xl border border-emerald-700 px-6 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
          >
            {t("viewAll")}
          </Link>
        </div>

        {/* Empty State */}

        {programs.length === 0 ? (
          <div className="rounded-3xl border bg-gray-50 py-20 text-center">
            <Sparkles
              size={60}
              className="mx-auto text-emerald-700"
            />

            <h3 className="mt-6 text-2xl font-bold">
              {t("noUpcomingPrograms")}
            </h3>

            <p className="mt-4 text-gray-500">
              {t("programsWillAppear")}
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            {programs.map((program) => {
              const data = localize(program);

              return (
                <article
                  key={program._id}
                  className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Banner */}

                  <div className="relative aspect-square overflow-hidden bg-slate-100">
                    {program.banner?.trim() ? (
                      <Image
                        src={program.banner}
                        alt={data?.title || t("program")}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-contain"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-800 to-teal-600">
                        <Sparkles
                          size={70}
                          className="text-white/80"
                        />
                      </div>
                    )}
                  </div>

                  {/* Content */}

                  <div
                    className={
                      isRTL
                        ? "p-7 text-right"
                        : "p-7 text-left"
                    }
                  >
                    <h3 className="line-clamp-2 text-2xl font-black text-gray-900">
                      {data?.title}
                    </h3>

                    {data?.description && (
                      <p className="mt-4 line-clamp-3 leading-7 text-gray-600">
                        {data.description}
                      </p>
                    )}

                    <div className="mt-6 space-y-3 text-sm text-gray-600">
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
                      className="mt-8 inline-flex font-bold text-emerald-700 hover:text-emerald-900"
                    >
                      {t("viewDetails")} →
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
