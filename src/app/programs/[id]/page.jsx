import { notFound } from "next/navigation";

import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";

import ProgramDetail from "@/components/program/ProgramDetail";

async function getProgramData(id) {
  try {
    await connectDB();

    const program = await Program.findOne({
      _id: id,
      status: "published",
    }).lean();

    if (!program) return null;

    return {
      program: JSON.parse(JSON.stringify(program)),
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

  const description =
    (
      program.bangla?.description ||
      program.english?.description ||
      program.arabic?.description ||
      ""
    )
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 160) || undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `/programs/${id}`,
    },
    openGraph: {
      title,
      description,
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
    <ProgramDetail program={data.program} />
  );
}
