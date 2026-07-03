import Link from "next/link";
import { FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

const programs = [
  {
    id: 1,
    title: "Friday Islamic Seminar",
    date: "10 July 2026",
    location: "Sylhet, Bangladesh",
    image: "/images/program1.jpg",
  },
  {
    id: 2,
    title: "Quran & Sunnah Conference",
    date: "18 July 2026",
    location: "Madinah, Saudi Arabia",
    image: "/images/program2.jpg",
  },
  {
    id: 3,
    title: "Youth Dawah Program",
    date: "25 July 2026",
    location: "Dhaka, Bangladesh",
    image: "/images/program3.jpg",
  },
];

export default function Programs() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Upcoming Programs
          </h2>

          <p className="mt-3 text-gray-500">
            Join our upcoming Islamic events and lectures.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => (
            <div
              key={program.id}
              className="overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={program.image}
                alt={program.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4">
                  {program.title}
                </h3>

                <div className="flex items-center gap-2 text-gray-600 mb-3">
                  <FaCalendarAlt className="text-green-700" />
                  {program.date}
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <FaMapMarkerAlt className="text-green-700" />
                  {program.location}
                </div>

                <Link
                  href="/programs"
                  className="inline-block mt-6 rounded-lg bg-green-700 px-5 py-3 text-white transition hover:bg-green-800"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}