import Link from "next/link";
import { FaPlayCircle } from "react-icons/fa";

const lectures = [
  {
    id: 1,
    title: "The Beauty of Tawheed",
    date: "01 July 2026",
    image: "/images/lecture1.jpg",
  },
  {
    id: 2,
    title: "How to Strengthen Iman",
    date: "24 June 2026",
    image: "/images/lecture2.jpg",
  },
  {
    id: 3,
    title: "The Importance of Dua",
    date: "17 June 2026",
    image: "/images/lecture3.jpg",
  },
];

export default function LatestLectures() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Latest Lectures
          </h2>

          <p className="text-gray-500 mt-3">
            Recent Islamic Lectures & Bayan
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {lectures.map((lecture) => (
            <div
              key={lecture.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg transition hover:-translate-y-2 hover:shadow-2xl"
            >
              <img
                src={lecture.image}
                alt={lecture.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <p className="text-sm text-green-700">
                  {lecture.date}
                </p>

                <h3 className="mt-2 text-xl font-bold text-gray-800">
                  {lecture.title}
                </h3>

                <Link
                  href="/lectures"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-green-700 hover:text-green-900"
                >
                  <FaPlayCircle />
                  Watch Lecture
                </Link>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}