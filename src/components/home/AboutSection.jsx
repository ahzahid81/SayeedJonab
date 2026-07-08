"use client";

import Image from "next/image";
import Link from "next/link";

import {
  GraduationCap,
  Users,
} from "lucide-react";

import { useLanguage } from "@/context/LanguageContext";

export default function AboutSection({ profile }) {

  const {
    t,
    localize,
    isRTL,
  } = useLanguage();


  const profileText = localize(profile);


  return (
    <section
      dir={isRTL ? "rtl" : "ltr"}
      className="bg-white py-20"
    >

      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">


          {/* Image */}

          <div>

            <Image
              src={
                profile?.profileImage ||
                "/images/default-profile.png"
              }
              width={700}
              height={850}
              alt={
                profileText?.name ||
                t("scholar")
              }
              className="w-full rounded-3xl object-cover shadow-2xl"
            />

          </div>



          {/* Content */}

          <div
            className={
              isRTL
                ? "text-right"
                : "text-left"
            }
          >


            <span className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">

              {t("aboutScholar")}

            </span>



            <h2 className="mt-4 text-4xl font-black text-gray-900">

              {profileText?.name}

            </h2>



            {profileText?.title && (

              <p className="mt-3 text-xl font-semibold text-emerald-700">

                {profileText.title}

              </p>

            )}



            <p className="mt-8 leading-8 text-gray-600">

              {
                profileText?.shortBio ||
                profileText?.description ||
                t("biographyComingSoon")
              }

            </p>



            {/* Info Cards */}

            <div className="mt-10 grid gap-6 sm:grid-cols-2">


              <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">

                <GraduationCap
                  className="mb-3 text-emerald-700"
                  size={32}
                />


                <h3 className="font-bold text-gray-900">

                  {t("education")}

                </h3>


                <p className="mt-2 text-gray-500">

                  {profile?.education?.length || 0}

                  {" "}

                  {t("records")}

                </p>


              </div>



              <div className="rounded-2xl border border-gray-100 p-6 shadow-sm">


                <Users
                  className="mb-3 text-emerald-700"
                  size={32}
                />


                <h3 className="font-bold text-gray-900">

                  {t("teachers")}

                </h3>


                <p className="mt-2 text-gray-500">

                  {profile?.teachers?.length || 0}

                  {" "}

                  {t("records")}

                </p>


              </div>


            </div>



            <Link
              href="/about"
              className="mt-10 inline-flex rounded-xl bg-emerald-700 px-8 py-4 font-semibold text-white transition hover:bg-emerald-800"
            >

              {t("readBiography")}

            </Link>


          </div>


        </div>


      </div>


    </section>
  );
}