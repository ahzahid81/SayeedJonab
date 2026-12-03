import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import Profile from "@/models/Profile";
import Program from "@/models/Program";
import WebsiteSettings from "@/models/WebsiteSettings";

export async function getHomepageData() {
  try {
    await connectDB();

    // Start of today (UTC), so a program happening today stays on the
    // homepage for the whole day instead of disappearing at midnight.
    const now = new Date();
    now.setUTCHours(0, 0, 0, 0);

    const [profile, contents, upcomingPrograms, settings] =
      await Promise.all([
        Profile.findOne({
          isPublished: true,
          "settings.showOnHomepage": { $ne: false },
        }).lean(),

        Content.find({
          status: "published",
        })
          .sort({
            publishDate: -1,
            createdAt: -1,
          })
          .limit(10)
          .lean(),

        Program.find({
          status: "published",
          programDate: {
            $gte: now,
          },
        })
          .sort({
            featured: -1,
            programDate: 1,
          })
          .lean(),

        WebsiteSettings.findOne().lean(),
      ]);

    // Only upcoming programs are shown on the homepage,
    // ordered by date (timeline). Past programs are hidden.
    const programs = upcomingPrograms;

    return {
      profile: profile ? JSON.parse(JSON.stringify(profile)) : null,
      contents: JSON.parse(JSON.stringify(contents)),
      programs: JSON.parse(JSON.stringify(programs)),
      settings: settings
        ? JSON.parse(JSON.stringify(settings))
        : null,
    };
  } catch (error) {
    console.error("Homepage Data Error:", error);

    return {
      profile: null,
      contents: [],
      programs: [],
      settings: null,
    };
  }
}

export async function getSiteSettings() {
  try {
    await connectDB();

    const settings = await WebsiteSettings.findOne().lean();

    return settings
      ? JSON.parse(JSON.stringify(settings))
      : null;
  } catch (error) {
    console.error("Site Settings Error:", error);

    return null;
  }
}

export async function getSiteProfile() {
  try {
    await connectDB();

    const profile = await Profile.findOne({
      isPublished: true,
      "settings.showOnHomepage": { $ne: false },
    })
      .select("bangla english arabic profileImage coverImage")
      .lean();

    return profile
      ? JSON.parse(JSON.stringify(profile))
      : null;
  } catch (error) {
    console.error("Site Profile Error:", error);

    return null;
  }
}
