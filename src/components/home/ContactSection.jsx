"use client";

import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  Globe,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function ContactSection({
  profile,
  settings,
}) {
  const {
    t,
    isRTL,
  } = useLanguage();

  const address =
    t(profile?.address) ||
    t(settings?.address) ||
    profile?.officeAddress ||
    "";

  const email =
    profile?.email ||
    settings?.email ||
    "";

  const phone =
    profile?.phone ||
    settings?.phone ||
    "";

  const whatsapp =
    profile?.whatsapp ||
    settings?.whatsapp ||
    "";

  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 py-24 text-white"
    >
      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,.18),transparent_35%)]" />

      <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:28px_28px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div
          className={`grid gap-14 lg:grid-cols-2 ${
            isRTL ? "lg:flex-row-reverse" : ""
          }`}
        >

          {/* ===========================
              LEFT
          =========================== */}

          <div
            className={
              isRTL
                ? "text-right"
                : "text-left"
            }
          >

            <span className="inline-flex rounded-full bg-emerald-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-emerald-400">

              {t("contact")}

            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight lg:text-5xl">

              {t("getInTouch")}

            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">

              {t("contactDescription")}

            </p>

            {/* Contact Cards */}

            <div className="mt-10 space-y-5">

              {phone && (

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">

                  <div className="rounded-xl bg-emerald-500/10 p-3">

                    <Phone
                      size={22}
                      className="text-emerald-400"
                    />

                  </div>

                  <div>

                    <p className="text-sm text-gray-400">

                      {t("phone")}

                    </p>

                    <p className="mt-1 text-lg font-bold">

                      {phone}

                    </p>

                  </div>

                </div>

              )}

              {email && (

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">

                  <div className="rounded-xl bg-emerald-500/10 p-3">

                    <Mail
                      size={22}
                      className="text-emerald-400"
                    />

                  </div>

                  <div>

                    <p className="text-sm text-gray-400">

                      {t("email")}

                    </p>

                    <p className="mt-1 break-all text-lg font-bold">

                      {email}

                    </p>

                  </div>

                </div>

              )}

              {address && (

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">

                  <div className="rounded-xl bg-emerald-500/10 p-3">

                    <MapPin
                      size={22}
                      className="text-emerald-400"
                    />

                  </div>

                  <div>

                    <p className="text-sm text-gray-400">

                      {t("address")}

                    </p>

                    <p className="mt-1 text-lg font-bold leading-7">

                      {address}

                    </p>

                  </div>

                </div>

              )}

            </div>

            {/* Action Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              {whatsapp && (

                <Link
                  href={`https://wa.me/${whatsapp.replace(
                    /[^0-9]/g,
                    ""
                  )}`}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-bold transition hover:bg-green-700"
                >

                  <MessageCircle size={18} />

                  {t("whatsapp")}

                </Link>

              )}

              {email && (

                <Link
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-bold transition hover:bg-white hover:text-slate-900"
                >

                  <Mail size={18} />

                  {t("email")}

                </Link>

              )}

            </div>

          </div>

          {/* RIGHT SECTION STARTS IN PART 2 */}
                    {/* ===========================
              RIGHT
          =========================== */}

          <div>

            <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl backdrop-blur">

              {profile?.googleMap ? (

                <iframe
                  src={profile.googleMap}
                  width="100%"
                  height="520"
                  loading="lazy"
                  allowFullScreen
                  className="h-[520px] w-full"
                  referrerPolicy="no-referrer-when-downgrade"
                />

              ) : (

                <div className="relative flex h-[520px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900">

                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,#ffffff_1px,transparent_1px)] [background-size:26px_26px]" />

                  <div className="relative z-10 flex flex-col items-center">

                    <div className="rounded-full bg-emerald-500/10 p-6">

                      <Globe
                        size={60}
                        className="text-emerald-400"
                      />

                    </div>

                    <h3 className="mt-6 text-2xl font-bold">

                      {t("locationMap")}

                    </h3>

                    <p className="mt-3 max-w-sm text-center leading-7 text-gray-400">

                      {t("mapWillAppear")}

                    </p>

                  </div>

                </div>

              )}

            </div>

            {/* Bottom Card */}

            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur">

              <h3 className="text-2xl font-bold">

                {t("inviteScholar")}

              </h3>

              <p className="mt-4 leading-8 text-gray-300">

                {t("inviteScholarDescription")}

              </p>

              <div className="mt-8 flex flex-wrap gap-4">

                {whatsapp && (

                  <Link
                    href={`https://wa.me/${whatsapp.replace(
                      /[^0-9]/g,
                      ""
                    )}`}
                    target="_blank"
                    className="rounded-xl bg-emerald-600 px-6 py-3 font-bold transition hover:bg-emerald-700"
                  >
                    {t("contactNow")}
                  </Link>

                )}

                <Link
                  href="/programs"
                  className="rounded-xl border border-white/20 px-6 py-3 font-bold transition hover:bg-white hover:text-slate-900"
                >
                  {t("viewPrograms")}
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}