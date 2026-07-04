import Link from "next/link";

export default async function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-700 text-white">

      <div className="absolute inset-0 opacity-10">
        <div className="h-full w-full bg-[url('/images/islamic-pattern.svg')] bg-repeat"></div>
      </div>

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-between gap-16 px-6 py-20 lg:flex-row">

        {/* Left */}

        <div className="max-w-2xl">

          <span className="rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
            Islamic Scholar • Speaker • Teacher
          </span>

          <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
            Bringing the Light of the
            <span className="block text-yellow-300">
              Qur'an & Sunnah
            </span>
            to Every Heart
          </h1>

          <p className="mt-8 text-lg leading-8 text-gray-200">
            Explore authentic Khutbah,
            Lectures, Dars, Articles and
            Programs with multilingual
            support in Bangla, English and
            Arabic.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              href="/khutbah"
              className="rounded-xl bg-yellow-400 px-8 py-4 font-semibold text-gray-900 transition hover:bg-yellow-300"
            >
              Latest Khutbah
            </Link>

            <Link
              href="/programs"
              className="rounded-xl border border-white px-8 py-4 font-semibold transition hover:bg-white hover:text-teal-900"
            >
              Upcoming Programs
            </Link>

          </div>

          <div className="mt-12 grid grid-cols-3 gap-8">

            <div>

              <h2 className="text-3xl font-bold">
                500+
              </h2>

              <p className="text-gray-300">
                Khutbah
              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold">
                30+
              </h2>

              <p className="text-gray-300">
                Countries
              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold">
                20+
              </h2>

              <p className="text-gray-300">
                Years
              </p>

            </div>

          </div>

        </div>

        {/* Right */}

        <div className="relative">

          <div className="absolute -inset-5 rounded-full bg-yellow-400/30 blur-3xl"></div>

          <img
            src="/images/scholar.jpg"
            alt="Scholar"
            className="relative w-full max-w-md rounded-3xl border-4 border-white/20 object-cover shadow-2xl"
          />

        </div>

      </div>

    </section>
  );
}