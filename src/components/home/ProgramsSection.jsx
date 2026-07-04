import Link from "next/link";


export default async function ProgramsSection({programs}) {

  return (
    <section className="bg-white py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 flex items-center justify-between">

          <div>

            <span className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              Upcoming Programs
            </span>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              Join Upcoming Events
            </h2>

          </div>

          <Link
            href="/programs"
            className="rounded-xl border border-teal-700 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
          >
            View All
          </Link>

        </div>

        {programs.length === 0 ? (

          <div className="rounded-3xl border bg-gray-50 py-20 text-center">

            <h3 className="text-2xl font-bold">
              No Upcoming Programs
            </h3>

            <p className="mt-4 text-gray-500">
              Upcoming programs will appear
              here automatically.
            </p>

          </div>

        ) : (

          <div className="grid gap-8 lg:grid-cols-3">

            {programs.map((program) => (

              <article
                key={program._id}
                className="overflow-hidden rounded-3xl bg-white shadow transition hover:-translate-y-1 hover:shadow-xl"
              >

                <img
                  src={
                    program.banner ||
                    "/images/program-placeholder.jpg"
                  }
                  alt={
                    program.bangla?.title
                  }
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {program.type}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold line-clamp-2">
                    {program.bangla?.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 text-gray-600">
                    {
                      program.bangla
                        ?.shortDescription
                    }
                  </p>

                  <div className="mt-6 space-y-2 text-sm text-gray-500">

                    <p>
                      📅{" "}
                      {program.programDate
                        ? new Date(
                            program.programDate
                          ).toLocaleDateString()
                        : "-"}
                    </p>

                    <p>
                      📍 {program.city},{" "}
                      {program.country}
                    </p>

                  </div>

                  <Link
                    href={`/programs/${program._id}`}
                    className="mt-8 inline-flex font-semibold text-teal-700 hover:text-teal-900"
                  >
                    View Details →
                  </Link>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}