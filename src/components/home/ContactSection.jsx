import Link from "next/link";

export default async function ContactSection({
  profile,
  settings,
}) {
  const language =
    profile?.settings?.defaultLanguage || "bangla";
  const address =
    profile?.officeAddress ||
    profile?.address ||
    settings?.address?.[language] ||
    "";
  const email = profile?.email || settings?.email || "";
  const phone = profile?.phone || settings?.phone || "";
  const whatsapp =
    profile?.whatsapp || settings?.whatsapp || "";

  return (
    <section className="bg-gray-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left */}

          <div>

            <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
              Contact
            </span>

            <h2 className="mt-4 text-4xl font-bold">
              Get In Touch
            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-300">
              If you would like to invite the
              Shaykh for a lecture, khutbah,
              seminar or Islamic program,
              please contact us through the
              following channels.
            </p>

            <div className="mt-10 space-y-5">

              <div>
                <p className="text-sm text-gray-400">
                  Phone
                </p>

                <p className="text-lg font-semibold">
                  {phone || "-"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400">
                  Email
                </p>

                <p className="text-lg font-semibold">
                  {email || "-"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400">
                  Address
                </p>

                <p className="text-lg font-semibold">
                  {address || "-"}
                </p>
              </div>

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              {whatsapp && (
                <Link
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  className="rounded-xl bg-green-600 px-6 py-3 font-semibold transition hover:bg-green-700"
                >
                  WhatsApp
                </Link>
              )}

              {email && (
                <Link
                  href={`mailto:${email}`}
                  className="rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-gray-900"
                >
                  Email
                </Link>
              )}

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="overflow-hidden rounded-3xl border border-white/10">

              {profile?.googleMap ? (
                <iframe
                  src={profile.googleMap}
                  width="100%"
                  height="450"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-[450px] items-center justify-center bg-gray-800 text-gray-400">
                  Google Map will appear here.
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
