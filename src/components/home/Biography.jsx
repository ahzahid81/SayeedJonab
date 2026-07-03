import Link from "next/link";
import { GraduationCap, BookOpen, Users, ArrowRight } from "lucide-react";

export default function Biography() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <span className="text-green-700 font-semibold uppercase tracking-widest">
            Biography
          </span>

          <h2 className="text-4xl font-bold mt-3">
            About The Scholar
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto">
            Learn about the educational background, dawah journey,
            and Islamic services of Sayeed Bin Nuruzzaman Al Madani.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div>
            <img
              src="/images/scholar.jpg"
              alt="Scholar"
              className="rounded-3xl shadow-xl w-full h-[520px] object-cover"
            />
          </div>

          {/* Content */}
          <div>

            <h3 className="text-3xl font-bold mb-6">
              Sayeed Bin Nuruzzaman Al Madani
            </h3>

            <p className="text-gray-600 leading-8">
              Sayeed Bin Nuruzzaman Al Madani is engaged in Islamic
              education, Friday Khutbah, public lectures, and Dawah
              activities. Through this website, visitors can access
              khutbahs, lectures, articles, and updates about
              upcoming programs.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mt-10">

              <div className="border rounded-2xl p-5">
                <GraduationCap
                  className="text-green-700 mb-3"
                  size={36}
                />

                <h4 className="font-semibold text-lg">
                  Education
                </h4>

                <p className="text-gray-600 mt-2">
                  Islamic Studies & Higher Education
                </p>
              </div>

              <div className="border rounded-2xl p-5">
                <Users
                  className="text-green-700 mb-3"
                  size={36}
                />

                <h4 className="font-semibold text-lg">
                  Imam & Khateeb
                </h4>

                <p className="text-gray-600 mt-2">
                  Friday Khutbah & Community Leadership
                </p>
              </div>

              <div className="border rounded-2xl p-5">
                <BookOpen
                  className="text-green-700 mb-3"
                  size={36}
                />

                <h4 className="font-semibold text-lg">
                  Islamic Lectures
                </h4>

                <p className="text-gray-600 mt-2">
                  Aqeedah, Fiqh, Quran and Hadith
                </p>
              </div>

              <div className="border rounded-2xl p-5">
                <BookOpen
                  className="text-green-700 mb-3"
                  size={36}
                />

                <h4 className="font-semibold text-lg">
                  Dawah Activities
                </h4>

                <p className="text-gray-600 mt-2">
                  Conferences, Seminars and Public Programs
                </p>
              </div>

            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-10 bg-green-700 text-white px-6 py-3 rounded-xl hover:bg-green-800 transition"
            >
              Read Full Biography
              <ArrowRight size={18} />
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}