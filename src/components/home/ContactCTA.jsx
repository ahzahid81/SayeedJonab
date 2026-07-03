import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="bg-green-800 py-20 text-white">
      <div className="mx-auto max-w-5xl px-6 text-center">

        <h2 className="text-4xl font-bold">
          Stay Connected
        </h2>

        <p className="mt-6 text-lg leading-8 text-green-100">
          Follow the latest Khutbah, Islamic Lectures, Dawah Activities,
          Conferences and Upcoming Programs.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">

          <Link
            href="/contact"
            className="rounded-xl bg-white px-7 py-3 font-semibold text-green-800 transition hover:bg-gray-100"
          >
            Contact
          </Link>

          <Link
            href="/programs"
            className="rounded-xl border border-white px-7 py-3 font-semibold transition hover:bg-white hover:text-green-800"
          >
            Upcoming Programs
          </Link>

        </div>

      </div>
    </section>
  );
}