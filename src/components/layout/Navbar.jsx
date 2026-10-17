"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Menu, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import Container from "@/components/common/Container";

const menus = [
  {
    label: "home",
    href: "/",
  },
  {
    label: "about",
    href: "/about",
  },
  {
    label: "content",
    href: "/content",
  },
  {
    label: "programs",
    href: "/programs",
  },
  {
    label: "contact",
    href: "/contact",
  },
];


export default function Navbar({ settings }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const {
    language,
    setLanguage,
    t,
    isRTL,
  } = useLanguage();

  const siteName = t(settings?.websiteName);
  return (
    <header dir={isRTL ? "rtl" : "ltr"} className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/90 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      <Container className="flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          {settings?.logo ? (
            <span className="flex h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-2.5 shadow-sm ring-1 ring-emerald-900/10 transition group-hover:-translate-y-0.5">
              <img
                src={settings.logo}
                alt={siteName}
                className="h-9 w-auto max-w-[130px] object-contain"
              />
            </span>
          ) : (
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-950 text-lg font-black text-white shadow-lg shadow-emerald-900/20 ring-1 ring-white/70 transition group-hover:-translate-y-0.5">
              <span className="absolute inset-1 rounded-xl border border-white/15" />
              <span className="relative">
                {siteName.charAt(0)}
              </span>
            </div>
          )}

          <div className="hidden sm:block">
            <h2 className="text-base font-extrabold tracking-tight text-emerald-950 md:text-lg">
              {siteName}
            </h2>
            <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.18em] text-emerald-700/70">
              {t("officialWebsite")}
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center rounded-full border border-emerald-900/10 bg-emerald-950/[0.03] p-1.5 shadow-inner shadow-white lg:flex">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${pathname === menu.href
                ? "bg-white text-emerald-800 shadow-sm ring-1 ring-emerald-900/10"
                : "text-slate-600 hover:bg-white/70 hover:text-emerald-800"
                }`}
            >
              {t(menu.label)}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white px-4 py-2.5 shadow-sm">
            <Globe size={18} className="text-emerald-700" />

            <select
              value={language}
              onChange={(e) => {
                const value = e.target.value;
                setLanguage(value);
              }} className="appearance-none bg-transparent pr-7 text-sm font-semibold text-slate-700 outline-none"
            >
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
              <option value="ar">العربية</option>
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-4 text-slate-400"
            />
          </div>

          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:bg-emerald-900"
          >
            <Sparkles size={16} />
            {t("programs")}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <div className="hidden h-11 w-11 items-center justify-center rounded-full border border-emerald-900/10 bg-emerald-50 text-emerald-800 sm:flex">
            <Globe size={17} />
          </div>

          {/* Mobile Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-emerald-900/10 bg-white text-emerald-950 shadow-sm transition hover:bg-emerald-50"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-emerald-900/10 bg-white/95 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl lg:hidden">
          <Container className="py-4">
            <div className="grid gap-2 rounded-3xl border border-emerald-900/10 bg-gradient-to-b from-white to-emerald-50/60 p-3 shadow-sm">
              {menus.map((menu) => (
                <Link
                  key={menu.href}
                  href={menu.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${pathname === menu.href
                    ? "bg-emerald-800 text-white shadow-md shadow-emerald-900/15"
                    : "text-slate-700 hover:bg-white hover:text-emerald-800"
                    }`}
                >
                  {t(menu.label)}
                </Link>
              ))}

              <div className="mt-2 border-t border-emerald-900/10 pt-3">
                <div className="relative flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-emerald-900/10">
                  <Globe size={18} className="text-emerald-700" />

                  <select
                    value={language}
                    onChange={(e) => {
                      setLanguage(e.target.value);
                    }}
                    className="w-full appearance-none bg-transparent pr-8 text-sm font-semibold text-slate-700 outline-none"
                  >
                    <option value="en">English</option>
                    <option value="bn">বাংলা</option>
                    <option value="ar">العربية</option>
                  </select>

                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute right-4 text-slate-400"
                  />
                </div>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
