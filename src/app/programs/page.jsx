import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";

import ProgramsList from "@/components/program/ProgramsList";

// Refresh this page from the database at most every 60 seconds, so
// changes made in the admin panel appear without a new deployment.
export const revalidate = 60;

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
