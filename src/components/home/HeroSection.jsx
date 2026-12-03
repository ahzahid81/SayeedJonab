"use client";

import Image from "next/image";
import Link from "next/link";

import { FaFacebookF, FaYoutube, FaTelegramPlane } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";
import { normalizeUrl } from "@/utils/url";

export default function HeroSection({ profile, settings }) {
  const { t, localize, isRTL } = useLanguage();

  const scholar = localize(profile);

  const websiteName = t(settings?.websiteName);

  const heroImage =
    profile?.coverImage || profile?.profileImage || "/images/scholar.jpg";

  const socials = [
    {
      href: normalizeUrl(settings?.social?.facebook, "facebook"),
      label: "Facebook",
      icon: <FaFacebookF />,
      hover: "hover:bg-blue-600 hover:border-blue-600",
    },
    {
      href: normalizeUrl(settings?.social?.youtube, "youtube"),
      label: "YouTube",
      icon: <FaYoutube />,
      hover: "hover:bg-red-600 hover:border-red-600",
    },
    {
      href: normalizeUrl(settings?.social?.telegram, "telegram"),
      label: "Telegram",
      icon: <FaTelegramPlane />,
      hover: "hover:bg-sky-600 hover:border-sky-600",
    },
  ].filter((item) => item.href);

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-800 text-white"
    >
      {/* Decorative background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,.16),transparent_38%)]" />

      <div className="absolute -top-24 -right-16 h-72 w-72 rounded-full bg-yellow-300/10 blur-3xl" />

      <div className="absolute inset-0 bg-black/10" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-12 lg:grid-cols-2 lg:py-14">
        {/* ================= LEFT ================= */}

        <div className={isRTL ? "text-right" : "text-left"}>

          <h1 className="mt-7 text-4xl font-black leading-tight md:text-6xl">
            {scholar?.name || websiteName}
          </h1>

          {scholar?.title && (
            <p className="mt-5 text-xl font-semibold text-yellow-300 md:text-2xl">
              {scholar.title}
            </p>
          )}

          {/* CTA */}

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/content"
              className="rounded-xl bg-yellow-400 px-7 py-4 font-bold text-gray-900 shadow-xl transition hover:-translate-y-0.5 hover:bg-yellow-300"
            >
              {t("latestContent")}
            </Link>

            <Link
              href="/about"
              className="rounded-xl border border-white/30 px-7 py-4 font-bold transition hover:-translate-y-0.5 hover:bg-white hover:text-emerald-900"
            >
              {t("about")}
            </Link>
          </div>

          {/* Social links (from Website Settings) */}

          {socials.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-3">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={`flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-sm font-semibold backdrop-blur transition ${item.hover}`}
                >
                  {item.icon}

                  {item.label}
                </a>
              ))}
            </div>
          )}
        </div>

        {/* ================= RIGHT ================= */}

        <div className="flex justify-center">
          <div className="relative w-full max-w-md">
            {/* Glow */}

            <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-tr from-yellow-300/25 via-transparent to-emerald-300/20 blur-3xl" />

            {/* Card */}

            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
              <Image
                src={heroImage}
                alt={scholar?.name || websiteName || "Scholar"}
                width={800}
                height={1000}
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="aspect-[4/5] w-full rounded-[1.6rem] bg-emerald-950/20 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
