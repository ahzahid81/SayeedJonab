import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";

import ProgramsList from "@/components/program/ProgramsList";

async function getPrograms() {
  try {
    await connectDB();

    const programs = await Program.find({
      status: "published",
    })
      .sort({
        programDate: -1,
        createdAt: -1,
      })
      .lean();

    return JSON.parse(JSON.stringify(programs));
  } catch (error) {
    console.error("Programs Page Error:", error);

    return [];
  }
}

export const metadata = {
  title: "Programs",
  description:
    "Discover upcoming Islamic programs, conferences and events.",
};

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return <ProgramsList programs={programs} />;
}
