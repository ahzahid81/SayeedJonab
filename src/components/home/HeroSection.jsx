"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Globe,
  BookOpen,
  CalendarDays,
  PlayCircle,
} from "lucide-react";

import {
  FaFacebookF,
  FaYoutube,
  FaGlobe,
} from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";

export default function HeroSection({
  profile,
  settings,
  contents = [],
  programs = [],
}) {
  const {
    t,
    localize,
    isRTL,
  } = useLanguage();

  const scholar = localize(profile);

  const websiteName = t(settings?.websiteName);

  const heroImage =
    profile?.coverImage ||
    profile?.profileImage ||
    "/images/default-profile.png";

  const facebook =
    settings?.social?.facebook ||
    profile?.socialLinks?.facebook;

  const youtube =
    settings?.social?.youtube ||
    profile?.socialLinks?.youtube;

  const website =
    profile?.socialLinks?.website;

  const khutbahCount = contents.filter(
    (item) =>
      item?.type?.toLowerCase() ===
      "khutbah"
  ).length;

  const stats = [
    {
      icon: PlayCircle,
      value: contents.length,
      label: t("content"),
    },

    {
      icon: CalendarDays,
      value: programs.length,
      label: t("programs"),
    },
  ];

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 text-white"
    >
      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,.15),transparent_35%)]" />

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-16 px-6 py-6 lg:grid-cols-2">

        {/* ================= LEFT ================= */}

        <div>

          {/* Badge */}
{/* 
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur">

            <Globe size={18} />

            <span className="text-sm font-semibold">

              {t("officialWebsite")}

            </span>

          </div> */}

          {/* Name */}

          <h1 className="mt-8 text-4xl font-black leading-tight md:text-6xl">

            {scholar?.name || websiteName}

          </h1>

          {/* Title */}

          {scholar?.title && (

            <h2 className="mt-5 text-2xl font-bold text-yellow-300">

              {scholar.title}

            </h2>

          )}

          {/* Bio */}

          <p className="mt-8 max-w-2xl text-lg leading-8 text-emerald-50/90">

            {scholar?.shortBio ||

              t("heroDescription")}

          </p>

          {/* CTA */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/content"
              className="rounded-xl bg-yellow-400 px-7 py-4 font-bold text-gray-900 shadow-xl transition hover:bg-yellow-300"
            >
              {t("latestContent")}
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-white/30 px-7 py-4 font-bold transition hover:bg-white hover:text-emerald-900"
            >
              {t("about")}
            </Link>

          </div>

          {/* Social */}

          <div className="mt-10 flex flex-wrap gap-4">

            {website && (

              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 transition hover:bg-white hover:text-emerald-900"
              >
                <FaGlobe />

                {t("website")}
              </a>

            )}

            {youtube && (

              <a
                href={youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 transition hover:bg-red-600"
              >
                <FaYoutube />

                YouTube
              </a>

            )}

            {facebook && (

              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 transition hover:bg-blue-600"
              >
                <FaFacebookF />

                Facebook
              </a>

            )}

          </div>

                    {/* Statistics */}

          <div className="mt-14 grid grid-cols-3 gap-5">

            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur"
                >
                  <Icon
                    size={34}
                    className="mx-auto mb-3 text-yellow-300"
                  />

                  <h3 className="text-3xl font-black">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-sm text-emerald-100">
                    {item.label}
                  </p>
                </div>
              );
            })}

          </div>

        </div>

        {/* ================= RIGHT ================= */}

        <div className="flex justify-center">

          <div className="relative w-full max-w-md">

            {/* Glow */}

            <div className="absolute -inset-5 rounded-[2rem] bg-yellow-300/20 blur-3xl" />

            {/* Card */}

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur-xl">

              <Image
                src={heroImage}
                alt={`${scholar?.name || websiteName} - ${t(
                  "officialWebsite"
                )}`}
                width={700}
                height={900}
                priority
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
              />

              <div className="mt-6 text-center">

                <h2 className="text-3xl font-bold">

                  {scholar?.name || websiteName}

                </h2>

                {scholar?.title && (

                  <p className="mt-3 text-lg text-emerald-200">

                    {scholar.title}

                  </p>

                )}


              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}