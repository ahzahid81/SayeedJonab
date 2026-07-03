"use client";

import Link from "next/link";
import { PlayCircle, BookOpen, CalendarDays } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 text-white">
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <span className="inline-block bg-white/10 border border-white/20 px-4 py-2 rounded-full text-sm">
              Official Website
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">
              Sayeed Bin
              <br />
              Nuruzzaman
              <span className="block text-yellow-300">
                Al Madani
              </span>
            </h1>

            <p className="mt-6 text-lg text-green-100 leading-8">
              Representative Da'ee,
              Ministry of Islamic Affairs,
              Dawah and Guidance,
              Kingdom of Saudi Arabia.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/khutbah"
                className="bg-white text-green-800 font-semibold px-6 py-3 rounded-xl hover:bg-gray-100 transition"
              >
                Latest Khutbah
              </Link>

              <Link
                href="/about"
                className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-green-800 transition"
              >
                Biography
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-5">
              <div className="bg-white/10 rounded-xl p-5 text-center">
                <BookOpen className="mx-auto mb-2" size={32} />
                <h3 className="text-2xl font-bold">250+</h3>
                <p className="text-sm text-green-100">
                  Lectures
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-5 text-center">
                <PlayCircle className="mx-auto mb-2" size={32} />
                <h3 className="text-2xl font-bold">120+</h3>
                <p className="text-sm text-green-100">
                  Khutbah
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-5 text-center">
                <CalendarDays className="mx-auto mb-2" size={32} />
                <h3 className="text-2xl font-bold">80+</h3>
                <p className="text-sm text-green-100">
                  Programs
                </p>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <div className="bg-white/10 backdrop-blur rounded-3xl p-5 shadow-2xl">
                <img
                  src="/images/scholar.jpg"
                  alt="Sayeed Bin Nuruzzaman Al Madani"
                  className="w-full h-[550px] object-cover rounded-2xl"
                />

                <div className="mt-5 text-center">
                  <h2 className="text-2xl font-bold">
                    Sayeed Bin Nuruzzaman Al Madani
                  </h2>

                  <p className="text-green-200 mt-2">
                    Imam • Khateeb • Islamic Scholar
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}