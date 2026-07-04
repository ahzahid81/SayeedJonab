import Link from "next/link";

import connectDB from "@/lib/mongodb";
import Content from "@/models/Content";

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
};

export default async function ContentPage() {
  const contents = await getContents();

  return (
    <main className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
          Library
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">
          Khutbah, Lectures & Dars
        </h1>

        {contents.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
            <h2 className="text-xl font-black">
              No published content yet
            </h2>
            <p className="mt-2 text-slate-500">
              Publish content from the admin panel.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {contents.map((item) => (
              <article
                key={item._id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >
                <img
                  src={
                    item.thumbnail ||
                    "/images/scholar.jpg"
                  }
                  alt={item.bangla?.title || item.type}
                  className="h-56 w-full object-cover"
                />
                <div className="p-6">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase text-emerald-800">
                    {item.type}
                  </span>
                  <h2 className="mt-4 text-xl font-black text-slate-950">
                    {item.bangla?.title ||
                      item.english?.title ||
                      "Untitled"}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-slate-600">
                    {item.bangla?.description ||
                      item.english?.description ||
                      ""}
                  </p>
                  {item.youtubeUrl && (
                    <Link
                      href={item.youtubeUrl}
                      target="_blank"
                      className="mt-5 inline-flex font-bold text-emerald-800 hover:text-emerald-950"
                    >
                      Watch Now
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
