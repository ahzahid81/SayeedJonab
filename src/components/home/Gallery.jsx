import Link from "next/link";

const images = [
  "/images/gallery1.jpg",
  "/images/gallery2.jpg",
  "/images/gallery3.jpg",
  "/images/gallery4.jpg",
  "/images/gallery5.jpg",
  "/images/gallery6.jpg",
];

export default function Gallery() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Photo Gallery
          </h2>

          <p className="mt-3 text-gray-500">
            Moments from Khutbah, Dawah Programs and Islamic Events
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl shadow-md"
            >
              <img
                src={image}
                alt={`Gallery ${index + 1}`}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/gallery"
            className="inline-block rounded-xl bg-green-700 px-8 py-3 font-semibold text-white transition hover:bg-green-800"
          >
            View Full Gallery
          </Link>
        </div>

      </div>
    </section>
  );
}