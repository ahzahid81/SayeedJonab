import connectDB from "@/lib/mongodb";
import Profile from "@/models/Profile";

export const metadata = {
  title: "Biography",
};

async function getProfile() {
  try {
    await connectDB();

    const profile = await Profile.findOne({
      isPublished: true,
    }).lean();

    return profile
      ? JSON.parse(JSON.stringify(profile))
      : null;
  } catch (error) {
    console.error("About Profile Error:", error);

    return null;
  }
}

export default async function AboutPage() {
  const profile = await getProfile();
  const language =
    profile?.settings?.defaultLanguage || "bangla";
  const profileText =
    profile?.[language] ||
    profile?.bangla ||
    profile?.english ||
    {};

  return (
    <main className="bg-slate-50">
      <section className="bg-emerald-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-yellow-300">
            Biography
          </p>
          <h1 className="mt-4 text-5xl font-black">
            {profileText.name || "Scholar Biography"}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-emerald-50/80">
            {profileText.shortBio ||
              "Educational journey, dawah activities and contributions will appear from the admin panel."}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <img
              src={
                profile?.profileImage ||
                "/images/scholar.jpg"
              }
              alt={profileText.name || "Scholar"}
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl"
            />
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">
              About The Scholar
            </p>
            <h2 className="mt-3 text-4xl font-black text-slate-950">
              {profileText.name || "Scholar Name"}
            </h2>

            <div className="mt-6 space-y-5 leading-8 text-slate-700">
              <p>
                {profileText.description ||
                  profileText.shortBio ||
                  "Full biography will appear here after saving profile information from the admin panel."}
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {profile?.education?.length > 0 && (
                <InfoList
                  title="Education"
                  items={profile.education.map(
                    (item) =>
                      `${item.degree || ""} ${
                        item.institute
                          ? `- ${item.institute}`
                          : ""
                      }`
                  )}
                />
              )}

              {profile?.teachers?.length > 0 && (
                <InfoList
                  title="Teachers"
                  items={profile.teachers.map(
                    (item) =>
                      `${item.name || ""} ${
                        item.institute
                          ? `- ${item.institute}`
                          : ""
                      }`
                  )}
                />
              )}

              {profile?.responsibilities?.length > 0 && (
                <InfoList
                  title="Responsibilities"
                  items={profile.responsibilities.map(
                    (item) =>
                      `${item.designation || ""} ${
                        item.organization
                          ? `- ${item.organization}`
                          : ""
                      }`
                  )}
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function InfoList({ title, items }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="font-black text-emerald-800">
        {title}
      </h3>
      <div className="mt-4 space-y-3 text-sm text-slate-600">
        {items.map((item, index) => (
          <p key={`${title}-${index}`}>{item}</p>
        ))}
      </div>
    </div>
  );
}
