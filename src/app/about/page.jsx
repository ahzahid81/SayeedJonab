import Image from "next/image";

export const metadata = {
  title: "Biography | Sayeed Bin Nuruzzaman Al Madani",
};

export default function AboutPage() {
  return (
    <main className="bg-gray-50">

      {/* Hero */}
      <section className="bg-green-800 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <h1 className="text-5xl font-bold">
            Biography
          </h1>

          <p className="mt-5 text-lg text-green-100">
            Learn about the educational journey, dawah activities and
            contributions of Sayeed Bin Nuruzzaman Al Madani.
          </p>
        </div>
      </section>

      {/* Biography */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">

          <div>
            <Image
              src="/images/scholar.jpg"
              alt="Scholar"
              width={600}
              height={700}
              className="rounded-2xl object-cover shadow-xl"
            />
          </div>

          <div>

            <h2 className="text-4xl font-bold">
              Sayeed Bin Nuruzzaman Al Madani
            </h2>

            <p className="mt-6 leading-8 text-gray-700">
              Sayeed Bin Nuruzzaman Al Madani is an Islamic scholar,
              Imam, Khateeb and Da'ee who is actively engaged in
              Islamic education, Friday Khutbah, public lectures,
              conferences and community services.
            </p>

            <p className="mt-6 leading-8 text-gray-700">
              Through this official website, visitors can explore
              khutbahs, lectures, articles, photo gallery,
              upcoming programs and dawah activities.
            </p>

            <div className="mt-10 space-y-4">

              <div className="rounded-xl bg-white p-5 shadow">
                <h3 className="font-bold text-green-700">
                  Education
                </h3>

                <p className="mt-2 text-gray-600">
                  Islamic Studies and Higher Education.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow">
                <h3 className="font-bold text-green-700">
                  Current Responsibilities
                </h3>

                <p className="mt-2 text-gray-600">
                  Imam, Khateeb and Islamic Da'ee.
                </p>
              </div>

              <div className="rounded-xl bg-white p-5 shadow">
                <h3 className="font-bold text-green-700">
                  Special Interests
                </h3>

                <p className="mt-2 text-gray-600">
                  Aqeedah, Tafsir, Hadith, Fiqh and Islamic Dawah.
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}