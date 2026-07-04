import Link from "next/link";

export default async function LatestContentSection({contents}) {

  return (
    <section className="bg-gray-50 py-20">

      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 flex items-center justify-between">

          <div>

            <span className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              Latest Content
            </span>

            <h2 className="mt-3 text-4xl font-bold text-gray-900">
              Khutbah, Lectures & Dars
            </h2>

          </div>

          <Link
            href="/content"
            className="rounded-xl border border-teal-700 px-6 py-3 font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
          >
            View All
          </Link>

        </div>

        {contents.length === 0 ? (

          <div className="rounded-2xl border bg-white py-20 text-center">

            <h3 className="text-xl font-semibold">
              No Content Available
            </h3>

            <p className="mt-3 text-gray-500">
              Published content will appear here.
            </p>

          </div>

        ) : (

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {contents.map((item) => (

              <article
                key={item._id}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >

                <img
                  src={
                    item.thumbnail ||
                    "/images/content-placeholder.jpg"
                  }
                  alt={item.bangla?.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-6">

                  <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase text-teal-700">
                    {item.type}
                  </span>

                  <h3 className="mt-4 line-clamp-2 text-xl font-bold">
                    {item.bangla?.title}
                  </h3>

                  <p className="mt-3 line-clamp-3 text-gray-600">
                    {item.bangla?.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">

                    <span className="text-sm text-gray-500">
                      {item.speaker}
                    </span>

                    <Link
                      href={`/content/${item._id}`}
                      className="font-semibold text-teal-700 hover:text-teal-900"
                    >
                      Read More →
                    </Link>

                  </div>

                </div>

              </article>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}