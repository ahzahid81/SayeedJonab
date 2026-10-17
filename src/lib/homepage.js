import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import Profile from "@/models/Profile";
import Program from "@/models/Program";
import WebsiteSettings from "@/models/WebsiteSettings";

export async function getHomepageData() {
  try {
    await connectDB();

    const now = new Date();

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
            featured: -1,
            publishDate: -1,
            createdAt: -1,
          })
          .limit(6)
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
          .limit(6)
          .lean(),

        WebsiteSettings.findOne().lean(),
      ]);

    // If there are no upcoming programs, fall back to the
    // most recent ones so the homepage is never empty.
    let programs = upcomingPrograms;

    if (programs.length === 0) {
      programs = await Program.find({
        status: "published",
      })
        .sort({
          featured: -1,
          programDate: -1,
          createdAt: -1,
        })
        .limit(6)
        .lean();
    }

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
