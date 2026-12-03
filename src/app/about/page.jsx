import connectDB from "@/lib/mongodb";
import Profile from "@/models/Profile";

import AboutView from "@/components/about/AboutView";

// Refresh this page from the database at most every 60 seconds, so
// changes made in the admin panel appear without a new deployment.
export const revalidate = 60;

export const metadata = {
  title: "Biography",
  description:
    "Biography of Sayeed Bin Nuruzzaman Al Madani.",
};

async function getProfile() {
  try {
    await connectDB();

    const profile = await Profile.findOne({
      isPublished: true,
    }).lean();

    return profile ? JSON.parse(JSON.stringify(profile)) : null;
  } catch (error) {
    console.error("About Profile Error:", error);

    return null;
  }
}

export default async function AboutPage() {
  const profile = await getProfile();

  return <AboutView profile={profile} />;
}
