"use client";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaTelegramPlane, FaYoutube } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";
import { normalizeUrl } from "@/utils/url";

export default function Footer({ settings }) {
  const year = new Date().getFullYear();
  const { t } = useLanguage();
  const siteName = t(settings?.websiteName);
  const address = t(settings?.address);
  const copyright = t(settings?.footerCopyright);
  const quickLinks = [
    {
      key: "home",
      href: "/",
    },
    {
      key: "about",
      href: "/about",
    },
    {
      key: "content",
      href: "/content",
    },
    {
      key: "programs",
      href: "/programs",
    },
    {
      key: "contact",
      href: "/contact",
    },
  ];
  const socialLinks = [
    {
      href: normalizeUrl(settings?.social?.facebook, "facebook"),
      label: "Facebook",
      icon: <FaFacebookF size={18} />,
      hover: "hover:bg-blue-600",
    },
    {
      href: normalizeUrl(settings?.social?.youtube, "youtube"),
      label: "YouTube",
      icon: <FaYoutube size={20} />,
      hover: "hover:bg-red-600",
    },
    {
      href: normalizeUrl(settings?.social?.telegram, "telegram"),
      label: "Telegram",
      icon: <FaTelegramPlane size={19} />,
      hover: "hover:bg-sky-600",
    },
  ].filter((item) => item.href);

  return (
    <footer className="mt-20 bg-emerald-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex min-w-0 items-center gap-3">
              {settings?.logo && (
                <span className="flex h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-2.5 shadow-lg">
                  <img
                    src={settings.logo}
                    alt={siteName}
                    className="h-9 w-auto max-w-[130px] object-contain"
                  />
                </span>
              )}

              <h2 className="min-w-0 break-words text-xl font-bold leading-snug">
                {siteName}
              </h2>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              {t("quickLinks")}
            </h3>

            <div className="flex flex-col gap-3">
              {quickLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-emerald-100 transition hover:text-yellow-300"
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              {t("contact")}
            </h3>

            <div className="space-y-4 text-emerald-100">
              {settings?.phone && (
                <a
                  href={`tel:${String(settings.phone).replace(/[^\d+]/g, "")}`}
                  className="flex items-center gap-3 transition hover:text-yellow-300"
                >
                  <Phone size={18} />
                  <span dir="ltr">{settings.phone}</span>
                </a>
              )}

              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 break-all transition hover:text-yellow-300"
                >
                  <Mail size={18} className="shrink-0" />
                  <span>{settings.email}</span>
                </a>
              )}

              {address && (
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="mt-1 shrink-0" />
                  <span>{address}</span>
                </div>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">
              {t("followUs")}
            </h3>

            <div className="flex gap-4">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={`flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition ${item.hover}`}
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-emerald-800 pt-6 text-center text-sm text-emerald-200">
          © {year} {copyright || siteName}. {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
