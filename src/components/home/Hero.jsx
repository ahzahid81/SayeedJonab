"use client";

import Link from "next/link";
import {
  Globe,
  PlayCircle,
  User,
} from "lucide-react";

import { FaFacebookF, FaYoutube } from "react-icons/fa";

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

  const website = profile?.socialLinks?.website;

  const facebook =
    settings?.social?.facebook ||
    profile?.socialLinks?.facebook;

  const youtube =
    settings?.social?.youtube ||
    profile?.socialLinks?.youtube;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-700 text-white">

      {/* Background */}
      <div className="absolute inset-0 bg-black/20" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 py-20 lg:grid-cols-2 lg:items-center">

        {/* ================= LEFT ================= */}

        <div className={isRTL ? "text-right" : "text-left"}>

          {/* Badge */}

          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">

            <Globe size={16} className="me-2" />

            {t("officialWebsite")}

          </span>

          {/* Name */}

          <h1 className="mt-8 text-4xl font-black leading-tight md:text-6xl">

            {scholar?.name}

          </h1>

          {/* Title */}

          {scholar?.title && (

            <h2 className="mt-5 text-2xl font-semibold text-yellow-300">

              {scholar.title}

            </h2>

          )}

          {/* Short Bio */}

          {scholar?.shortBio && (

            <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-100">

              {scholar.shortBio}

            </p>

          )}

          {/* CTA */}

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/content"
              className="rounded-xl bg-white px-7 py-3 font-semibold text-emerald-900 transition hover:bg-gray-100"
            >
              {t("latestContent")}
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-white px-7 py-3 font-semibold transition hover:bg-white hover:text-emerald-900"
            >
              {t("about")}
            </Link>

          </div>

          {/* Social Links */}

          <div className="mt-10 flex flex-wrap gap-4">

            {website && (

              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 transition hover:bg-white hover:text-emerald-900"
              >
                <Globe size={18} />

                Website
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

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur">

              <PlayCircle
                size={34}
                className="mx-auto mb-3 text-yellow-300"
              />

              <h3 className="text-3xl font-black">
                {contents?.length || 0}
              </h3>

              <p className="mt-2 text-sm text-emerald-100">
                {t("latestContent")}
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur">

              <User
                size={34}
                className="mx-auto mb-3 text-yellow-300"
              />

              <h3 className="text-3xl font-black">
                1
              </h3>

              <p className="mt-2 text-sm text-emerald-100">
                {t("scholar")}
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-5 text-center backdrop-blur">

              <Globe
                size={34}
                className="mx-auto mb-3 text-yellow-300"
              />

              <h3 className="text-3xl font-black">
                {programs?.length || 0}
              </h3>

              <p className="mt-2 text-sm text-emerald-100">
                {t("programs")}
              </p>

            </div>

          </div>

        </div>

        {/* ================= RIGHT ================= */}

        <div className="flex justify-center">

          <div className="w-full max-w-md">

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur">

              <img
                src={
                  profile?.profileImage ||
                  "/images/default-profile.png"
                }
                alt={scholar?.name || websiteName}
                className="h-[550px] w-full rounded-2xl object-cover"
              />

              <div className="mt-6 text-center">

                <h2 className="text-3xl font-bold">

                  {scholar?.name}

                </h2>

                {scholar?.title && (

                  <p className="mt-3 text-emerald-200">

                    {scholar.title}

                  </p>

                )}

                {(profile?.city || profile?.country) && (

                  <p className="mt-4 text-sm text-emerald-100">

                    {[profile?.city, profile?.country]
                      .filter(Boolean)
                      .join(", ")}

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