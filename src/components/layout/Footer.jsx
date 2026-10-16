"use client";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaTelegramPlane, FaYoutube } from "react-icons/fa";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer({ settings, profile }) {
  const year = new Date().getFullYear();
  const { t, localize } = useLanguage();
  const siteName = t(settings?.websiteName);
  const address = t(settings?.address);
  const copyright = t(settings?.footerCopyright);
  const profileText = localize(profile);
  const shortBio = profileText?.shortBio || "";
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
      href: settings?.social?.facebook,
      label: "Facebook",
      icon: <FaFacebookF size={18} />,
      hover: "hover:bg-blue-600",
    },
    {
      href: settings?.social?.youtube,
      label: "YouTube",
      icon: <FaYoutube size={20} />,
      hover: "hover:bg-red-600",
    },
    {
      href: settings?.social?.telegram,
      label: "Telegram",
      icon: <FaTelegramPlane size={19} />,
      hover: "hover:bg-sky-600",
    },
  ].filter((item) => item.href);

  return (
    <footer className="mt-20 bg-emerald-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <h2 className="mb-4 text-2xl font-bold">
              {siteName}
            </h2>

            {shortBio && (
              <p className="mt-2 line-clamp-4 text-sm leading-7 text-emerald-100/80">
                {shortBio}
              </p>
            )}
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
                <div className="flex items-center gap-3">
                  <Phone size={18} />
                  <span>{settings.phone}</span>
                </div>
              )}

              {settings?.email && (
                <div className="flex items-center gap-3">
                  <Mail size={18} />
                  <span>{settings.email}</span>
                </div>
              )}

              {address && (
                <div className="flex items-center gap-3">
                  <MapPin size={18} />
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
                  rel="noreferrer"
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
          © {year} {copyright}. {t("copyright")}
        </div>
      </div>
    </footer>
  );
}
