import { notFound } from "next/navigation";

import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";
import Profile from "@/models/Profile";
import WebsiteSettings from "@/models/WebsiteSettings";

import ProgramDetail from "@/components/program/ProgramDetail";

async function getProgramData(id) {
  try {
    await connectDB();

    const program = await Program.findOne({
      _id: id,
      status: "published",
    }).lean();

    if (!program) return null;

    const [profile, settings] = await Promise.all([
      Profile.findOne({
        isPublished: true,
      })
        .select("bangla whatsapp")
        .lean(),
      WebsiteSettings.findOne().lean(),
    ]);

    return {
      program: JSON.parse(JSON.stringify(program)),
      profile: profile
        ? JSON.parse(JSON.stringify(profile))
        : null,
      settings: settings
        ? JSON.parse(JSON.stringify(settings))
        : null,
    };
  } catch (error) {
    console.error("Program Detail Error:", error);

    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getProgramData(id);

  if (!data) {
    return {
      title: "Not Found",
    };
  }

  const program = data.program;
  const title =
    program.bangla?.title ||
    program.english?.title ||
    program.arabic?.title ||
    "Program";

  return {
    title,
    description:
      program.bangla?.shortDescription ||
      program.english?.shortDescription ||
      program.arabic?.shortDescription ||
      undefined,
    openGraph: {
      title,
      images: program.banner
        ? [{ url: program.banner }]
        : undefined,
    },
  };
}

export default async function ProgramDetailPage({
  params,
}) {
  const { id } = await params;
  const data = await getProgramData(id);

  if (!data) notFound();

  return (
    <ProgramDetail
      program={data.program}
      profile={data.profile}
      settings={data.settings}
    />
  );
}
