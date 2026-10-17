"use client";

import Image from "next/image";

import { useLanguage } from "@/context/LanguageContext";

export default function AboutView({ profile }) {
  const { t, localize, isRTL } = useLanguage();

  const text = localize(profile);

  const name = text?.name || t("scholar");
  const shortBio = text?.shortBio || "";
  const description = text?.description || "";

  return (
    <main dir={isRTL ? "rtl" : "ltr"} className="bg-slate-50">
      <section className="relative overflow-hidden bg-emerald-950 py-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(251,191,36,.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,.15),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
            {t("biography")}
          </p>

          <h1 className="mt-4 text-4xl font-black sm:text-5xl">
            {name}
          </h1>

          {shortBio && (
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-emerald-50/80">
              {shortBio}
            </p>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Image
              src={
                profile?.profileImage ||
                "/images/scholar.jpg"
              }
              width={700}
              height={875}
              alt={name}
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              {t("aboutScholar")}
            </p>

            {text?.title && (
              <p className="mt-3 text-lg font-semibold text-emerald-700">
                {text.title}
              </p>
            )}

            <div className="mt-6 space-y-5 leading-8 text-slate-700">
              {description ? (
                description
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))
              ) : (
                <p className="text-slate-500">
                  {t("fullBiographyComingSoon")}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
