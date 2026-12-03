import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";

import ContentLibrary from "@/components/content/ContentLibrary";

// Refresh this page from the database at most every 60 seconds, so
// changes made in the admin panel appear without a new deployment.
export const revalidate = 60;

async function getContents() {
  try {
    await connectDB();

    const contents = await Content.find({
      status: "published",
    })
      .sort({
        publishDate: -1,
        createdAt: -1,
      })
      .lean();

    return JSON.parse(JSON.stringify(contents));
  } catch (error) {
    console.error("Content Page Error:", error);

    return [];
  }
}

export const metadata = {
  title: "Content",
  description: "Browse khutbahs, lectures and dars.",
};

export default async function ContentPage() {
  const contents = await getContents();

  return <ContentLibrary contents={contents} />;
}
