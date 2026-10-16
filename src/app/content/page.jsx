import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";

import ContentLibrary from "@/components/content/ContentLibrary";

async function getContents() {
  try {
    await connectDB();

    const contents = await Content.find({
      status: "published",
    })
      .sort({
        featured: -1,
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
  description:
    "Browse khutbahs, lectures, dars, series and interviews.",
};

export default async function ContentPage() {
  const contents = await getContents();

  return <ContentLibrary contents={contents} />;
}
