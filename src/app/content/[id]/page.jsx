import { notFound } from "next/navigation";

import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";
import Profile from "@/models/Profile";
import WebsiteSettings from "@/models/WebsiteSettings";

import ContentDetail from "@/components/content/ContentDetail";

async function getContentData(id) {
  try {
    await connectDB();

    const content = await Content.findOne({
      _id: id,
      status: "published",
    }).lean();

    if (!content) return null;

    const [profile, settings] = await Promise.all([
      Profile.findOne({
        isPublished: true,
      })
        .select("bangla english arabic")
        .lean(),
      WebsiteSettings.findOne().lean(),
    ]);

    return {
      content: JSON.parse(JSON.stringify(content)),
      profile: profile
        ? JSON.parse(JSON.stringify(profile))
        : null,
      settings: settings
        ? JSON.parse(JSON.stringify(settings))
        : null,
    };
  } catch (error) {
    console.error("Content Detail Error:", error);

    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getContentData(id);

  if (!data) {
    return {
      title: "Not Found",
    };
  }

  const content = data.content;
  const title =
    content.bangla?.title ||
    content.english?.title ||
    content.arabic?.title ||
    "Content";

  return {
    title,
    description:
      content.bangla?.description ||
      content.english?.description ||
      content.arabic?.description ||
      undefined,
    openGraph: {
      title,
      images: content.thumbnail
        ? [{ url: content.thumbnail }]
        : undefined,
    },
  };
}

export default async function ContentDetailPage({
  params,
}) {
  const { id } = await params;
  const data = await getContentData(id);

  if (!data) notFound();

  return (
    <ContentDetail
      content={data.content}
      profile={data.profile}
      settings={data.settings}
    />
  );
}
