import Link from "next/link";

import connectDB from "@/lib/mongodb";
import Program from "@/models/Program";

async function getPrograms() {
  try {
    await connectDB();

    const programs = await Program.find({
      status: "published",
    })
      .sort({
        featured: -1,
        programDate: 1,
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
};

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <main className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
          Events
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">
          Programs
        </h1>

        {programs.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-black">
              No published programs yet
            </h2>
            <p className="mt-2 text-slate-500">
              Publish programs from the admin panel.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programs.map((program) => (
              <article
                key={program._id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={
                    program.banner ||
                    "/images/scholar.jpg"
                  }
                  alt={
                    program.bangla?.title ||
                    program.english?.title ||
                    "Program"
                  }
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <p className="text-sm font-bold text-emerald-800">
                    {new Date(
                      program.programDate
                    ).toLocaleDateString("en", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                  <h2 className="mt-3 text-xl font-black text-slate-950">
                    {program.bangla?.title ||
                      program.english?.title ||
                      "Untitled Program"}
                  </h2>
                  <p className="mt-3 text-slate-600">
                    {[program.venue, program.city, program.country]
                      .filter(Boolean)
                      .join(", ")}
                  </p>
                  {program.registrationUrl && (
                    <Link
                      href={program.registrationUrl}
                      target="_blank"
                      className="mt-5 inline-flex font-bold text-emerald-800 hover:text-emerald-950"
                    >
                      Register
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
