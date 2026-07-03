import Link from "next/link";
import { FaPlayCircle } from "react-icons/fa";

const khutbahs = [
  {
    id: 1,
    title: "Importance of Taqwa",
    date: "28 June 2026",
    image: "/images/khutbah1.jpg",
  },
  {
    id: 2,
    title: "The Blessings of Salah",
    date: "21 June 2026",
    image: "/images/khutbah2.jpg",
  },
  {
    id: 3,
    title: "Good Character in Islam",
    date: "14 June 2026",
    image: "/images/khutbah3.jpg",
  },
];

export default function LatestKhutbah() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">
            Latest Khutbah
          </h2>

          <p className="text-gray-500 mt-4">
            Recent Friday Khutbah Collection
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {khutbahs.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-60 w-full object-cover"
              />

              <div className="p-6">

                <p className="text-green-700 text-sm">
                  {item.date}
                </p>

                <h3 className="text-xl font-semibold mt-2">
                  {item.title}
                </h3>

                <Link
                  href="/khutbah"
                  className="inline-flex items-center gap-2 mt-6 text-green-700 font-semibold"
                >
                  <FaPlayCircle />

                  Watch Khutbah

                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}