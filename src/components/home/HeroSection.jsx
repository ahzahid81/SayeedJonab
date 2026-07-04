import Link from "next/link";

export default async function HeroSection({
  profile,
  contents = [],
  programs = [],
  settings,
}) {
  const language =
    profile?.settings?.defaultLanguage || "bangla";
  const profileText =
    profile?.[language] ||
    profile?.bangla ||
    profile?.english ||
    {};
  const siteName =
    settings?.websiteName?.[language] ||
    profileText.name ||
    "Islamic Scholar";
  const heroImage =
    profile?.coverImage ||
    profile?.profileImage ||
    "/images/scholar.jpg";

  const khutbahCount = contents.filter(
    (item) => item.type === "khutbah"
  ).length;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-emerald-800 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(250,204,21,0.2),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(20,184,166,0.2),transparent_30%)]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col items-center justify-between gap-14 px-6 py-16 lg:flex-row lg:py-20">
        <div className="max-w-2xl">
          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
            {profileText.title || "Islamic Scholar"}
          </span>

          <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
            {profileText.name || siteName}
            <span className="mt-2 block text-yellow-300">
              Qur&apos;an & Sunnah
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-emerald-50/85">
            {profileText.shortBio ||
              "Biography, khutbah, lectures and programs will appear from the admin panel after you publish them."}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/content"
              className="rounded-xl bg-yellow-400 px-8 py-4 font-bold text-gray-950 shadow-lg shadow-yellow-950/20 transition hover:bg-yellow-300"
            >
              Latest Content
            </Link>

            <Link
              href="/programs"
              className="rounded-xl border border-white/30 px-8 py-4 font-bold transition hover:bg-white hover:text-teal-950"
            >
              Upcoming Programs
            </Link>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-3 gap-4">
            {[
              ["Content", contents.length],
              ["Khutbah", khutbahCount],
              ["Programs", programs.length],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
              >
                <h2 className="text-3xl font-black">
                  {value}
                </h2>
                <p className="mt-1 text-sm text-emerald-50/75">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-md">
          <div className="absolute -inset-5 rounded-[2rem] bg-yellow-300/20 blur-3xl" />
          <img
            src={heroImage}
            alt={profileText.name || siteName}
            className="relative aspect-[4/5] w-full rounded-[2rem] border border-white/20 object-cover shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
