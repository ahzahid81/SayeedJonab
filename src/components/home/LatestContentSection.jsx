"use client";

import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  BookOpen,
  PlayCircle,
  Video,
  FileText,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function LatestContentSection({
  contents = [],
}) {
  const {
    t,
    localize,
    isRTL,
  } = useLanguage();

  const getType = (type = "") => {
    switch (type.toLowerCase()) {
      case "khutbah":
        return {
          icon: BookOpen,
          color:
            "from-emerald-900 via-emerald-700 to-teal-600",
        };

      case "lecture":
        return {
          icon: Video,
          color:
            "from-sky-900 via-sky-700 to-cyan-500",
        };

      case "dars":
        return {
          icon: PlayCircle,
          color:
            "from-amber-900 via-orange-700 to-yellow-500",
        };

      default:
        return {
          icon: FileText,
          color:
            "from-slate-900 via-slate-700 to-slate-500",
        };
    }
  };

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white py-24"
    >
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_center,#065f46_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Header */}

        <div
          className={`mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between ${isRTL ? "lg:flex-row-reverse" : ""
            }`}
        >
          <div
            className={
              isRTL ? "text-right" : "text-left"
            }
          >
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
              {t("latestContent")}
            </span>

            <h2 className="mt-5 max-w-2xl text-4xl font-black leading-tight text-gray-900 lg:text-5xl">
              {t("khutbahLecturesDars")}
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-600">
              {t("latestContentDescription")}
            </p>
          </div>

          <Link
            href="/content"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-700 px-6 py-3 font-semibold text-emerald-700 transition hover:bg-emerald-700 hover:text-white"
          >
            {t("viewAll")}

            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Empty State */}

        {contents.length === 0 ? (
          <div className="rounded-[32px] border border-dashed border-emerald-300 bg-white py-24 text-center shadow-sm">
            <BookOpen
              size={70}
              className="mx-auto text-emerald-600"
            />

            <h3 className="mt-6 text-2xl font-bold">
              {t("noContent")}
            </h3>

            <p className="mx-auto mt-3 max-w-lg text-gray-500">
              {t("publishedContentWillAppear")}
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {contents.slice(0, 6).map((item) => {

              const content = localize(item);

              const type = getType(item.type);

              const Icon = type.icon;

              return (
                <Link
                  key={item._id}
                  href={`/content/${item._id}`}
                  className="group overflow-hidden rounded-[32px] bg-white shadow-lg shadow-gray-200/60 transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
                >

                  {/* Hero Area */}

                  <div className="relative h-72 overflow-hidden">
                    {item.thumbnail?.trim() ? (

                      <Image
                        src={item.thumbnail}
                        alt={content?.title || "Content"}
                        fill
                        className="object-cover transition duration-700 group-hover:scale-110"
                      />

                    ) : (

                      <div
                        className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${type.color}`}
                      >

                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.18),transparent_45%)]" />

                        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,white_25%,white_26%,transparent_26%,transparent_50%,white_50%,white_51%,transparent_51%)] [background-size:32px_32px]" />

                        <div className="relative flex flex-col items-center">

                          <Icon
                            size={74}
                            strokeWidth={1.4}
                            className="text-white"
                          />

                          <span className="mt-5 rounded-full border border-white/20 bg-white/15 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-white backdrop-blur">

                            {t(item.type)}

                          </span>

                        </div>

                      </div>

                    )}

                    {/* Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Play */}

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-500 group-hover:opacity-100">

                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur">

                        <PlayCircle
                          size={52}
                          className="text-white"
                          fill="white"
                        />

                      </div>

                    </div>

                    {/* Badge */}

                    <div className="absolute left-6 top-6">

                      <span className="rounded-full bg-yellow-400 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-900">

                        {t(item.type)}

                      </span>

                    </div>

                  </div>

                  {/* Body */}

                  <div
                    className={`p-7 ${isRTL ? "text-right" : "text-left"
                      }`}
                  >

                    <h3 className="line-clamp-2 text-2xl font-bold leading-snug text-gray-900 transition group-hover:text-emerald-700">

                      {content?.title}

                    </h3>

                    <p className="mt-4 line-clamp-3 text-[15px] leading-7 text-gray-600">

                      {content?.description ||
                        t("clickToWatch")}

                    </p>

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