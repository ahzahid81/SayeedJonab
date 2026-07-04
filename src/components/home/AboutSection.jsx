import Link from "next/link";

export default async function AboutSection({profile}) {
  const language =
    profile?.settings?.defaultLanguage || "bangla";
  const profileText =
    profile?.[language] ||
    profile?.bangla ||
    profile?.english ||
    {};

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Image */}

          <div>

            <img
              src={
                profile?.profileImage ||
                "/images/scholar.jpg"
              }
              alt={
                profileText.name ||
                "Scholar"
              }
              className="w-full rounded-3xl shadow-2xl"
            />

          </div>

          {/* Content */}

          <div>

            <span className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              About The Scholar
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">

              {profile?.bangla?.name ||
                profileText.name ||
                "Scholar Name"}

            </h2>

            <p className="mt-8 leading-8 text-gray-600">

              {profileText.shortBio ||
                profileText.description ||
                "Biography will appear here after saving profile information from the admin panel."}

            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2">

              <div className="rounded-2xl border p-6">

                <h3 className="font-bold">
                  Education
                </h3>

                <p className="mt-2 text-gray-500">

                  {profile?.education?.length ||
                    0} Records

                </p>

              </div>

              <div className="rounded-2xl border p-6">

                <h3 className="font-bold">
                  Teachers
                </h3>

                <p className="mt-2 text-gray-500">

                  {profile?.teachers?.length || 0} Records

                </p>

              </div>

            </div>

            <Link
              href="/about"
              className="mt-10 inline-flex rounded-xl bg-teal-700 px-8 py-4 font-semibold text-white transition hover:bg-teal-800"
            >
              Read Full Biography
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}
