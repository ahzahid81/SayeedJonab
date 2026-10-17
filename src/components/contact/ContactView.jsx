"use client";

import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

function ContactCard({ icon, title, value, href }) {
  const content = (
    <>
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
        {icon}
      </div>

      <h2 className="mt-5 font-black text-slate-950">
        {title}
      </h2>

      <p className="mt-2 break-words text-slate-600">{value}</p>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      {content}
    </div>
  );
}

export default function ContactView({ settings }) {
  const { t, isRTL } = useLanguage();

  const email = settings?.email || "";
  const phone = settings?.phone || "";
  const whatsapp = settings?.whatsapp || "";
  const address = t(settings?.address);

  const whatsappHref = whatsapp
    ? `https://wa.me/${String(whatsapp).replace(
        /[^0-9]/g,
        ""
      )}`
    : "";

  return (
    <main
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-slate-50 py-16"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
          {t("contact")}
        </p>

        <h1 className="mt-3 text-4xl font-black text-slate-950">
          {t("getInTouch")}
        </h1>

        <p className="mt-4 max-w-2xl leading-8 text-slate-600">
          {t("contactDescription")}
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <ContactCard
            icon={<Phone size={22} />}
            title={t("phone")}
            value={phone || "-"}
            href={phone ? `tel:${phone}` : ""}
          />

          <ContactCard
            icon={<Mail size={22} />}
            title={t("email")}
            value={email || "-"}
            href={email ? `mailto:${email}` : ""}
          />

          <ContactCard
            icon={<MessageCircle size={22} />}
            title={t("whatsapp")}
            value={whatsapp || "-"}
            href={whatsappHref}
          />

          <ContactCard
            icon={<MapPin size={22} />}
            title={t("address")}
            value={address || "-"}
          />
        </div>
      </div>
    </main>
  );
}
