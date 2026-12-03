"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Globe, Sparkles, X } from "lucide-react";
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

  function isActive(href) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(`${href}/`);
  }

  const languageSelect = (extraClass = "") => (
    <div className={`relative flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white px-4 py-2.5 shadow-sm ${extraClass}`}>
      <Globe size={18} className="shrink-0 text-emerald-700" />

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label="Language"
        className="w-full appearance-none bg-transparent pr-7 text-sm font-semibold text-slate-700 outline-none"
      >
        <option value="en">English</option>
        <option value="bn">বাংলা</option>
        <option value="ar">العربية</option>
      </select>

      <ChevronDown
        size={16}
        className={`pointer-events-none absolute text-slate-400 ${isRTL ? "left-4" : "right-4"}`}
      />
    </div>
  );

  return (
    <header dir={isRTL ? "rtl" : "ltr"} className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/90 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl">
      {/* Top row: logo, full name, language and programs button */}
      <Container className="flex min-h-20 items-center justify-between gap-4 py-3">
        <Link href="/" className="group flex min-w-0 items-center gap-3">
          {settings?.logo ? (
            <span className="flex h-12 shrink-0 items-center justify-center rounded-2xl bg-white px-2.5 shadow-sm ring-1 ring-emerald-900/10 transition group-hover:-translate-y-0.5 md:h-14">
              <img
                src={settings.logo}
                alt={siteName}
                className="h-8 w-auto max-w-[110px] object-contain md:h-9 md:max-w-[130px]"
              />
            </span>
          ) : (
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-950 text-lg font-black text-white shadow-lg shadow-emerald-900/20 ring-1 ring-white/70 transition group-hover:-translate-y-0.5">
              <span className="absolute inset-1 rounded-xl border border-white/15" />
              <span className="relative">
                {siteName.charAt(0)}
              </span>
            </div>
          )}

          <div className="min-w-0">
            <h2 className="text-sm font-extrabold leading-tight tracking-tight text-emerald-950 sm:text-base md:text-lg">
              {siteName}
            </h2>
            <p className="mt-0.5 hidden text-xs font-medium uppercase tracking-[0.18em] text-emerald-700/70 sm:block">
              {t("officialWebsite")}
            </p>
          </div>
        </Link>

        {/* Right Side (desktop) */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          {languageSelect()}

          <Link
            href="/programs"
            className="hidden items-center gap-2 rounded-full bg-emerald-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:bg-emerald-900 lg:inline-flex"
          >
            <Sparkles size={16} />
            {t("programs")}
          </Link>
        </div>

        {/* Language button (mobile) */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-900/10 bg-white text-emerald-950 shadow-sm transition hover:bg-emerald-50 md:hidden"
          aria-label={isOpen ? "Close language menu" : "Change language"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Globe size={20} />}
        </button>
      </Container>

      {/* Main menu: always visible as a horizontal bar, scrolls sideways on small phones */}
      <div className="border-t border-emerald-900/10 bg-emerald-950">
        <Container>
          <nav
            aria-label="Main menu"
            className="-mx-2 flex items-center gap-0.5 overflow-x-auto py-2 sm:gap-1 [scrollbar-width:none] md:justify-center [&::-webkit-scrollbar]:hidden"
          >
            {menus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                aria-current={isActive(menu.href) ? "page" : undefined}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-semibold transition sm:px-4 sm:text-sm md:px-5 ${isActive(menu.href)
                  ? "bg-yellow-400 text-emerald-950 shadow-sm"
                  : "text-emerald-50 hover:bg-white/10 hover:text-yellow-300"
                  }`}
              >
                {t(menu.label)}
              </Link>
            ))}
          </nav>
        </Container>
      </div>

      {/* Mobile language panel */}
      {isOpen && (
        <div className="border-t border-emerald-900/10 bg-white/95 shadow-2xl shadow-emerald-950/10 backdrop-blur-xl md:hidden">
          <Container className="py-4">
            {languageSelect("rounded-2xl")}
          </Container>
        </div>
      )}
    </header>
  );
}
