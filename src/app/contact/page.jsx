import { Mail, MapPin, Phone } from "lucide-react";

import { getHomepageData } from "@/lib/homepage";

export const metadata = {
  title: "Contact",
};

export default async function ContactPage() {
  const { profile, settings } = await getHomepageData();
  const language =
    profile?.settings?.defaultLanguage || "bangla";
  const email = profile?.email || settings?.email || "";
  const phone = profile?.phone || settings?.phone || "";
  const address =
    profile?.officeAddress ||
    profile?.address ||
    settings?.address?.[language] ||
    "";

  return (
    <main className="bg-slate-50 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-sm font-bold uppercase tracking-[0.25em] text-emerald-700">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-black text-slate-950">
          Get In Touch
        </h1>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <ContactCard
            icon={<Phone size={22} />}
            title="Phone"
            value={phone || "-"}
          />
          <ContactCard
            icon={<Mail size={22} />}
            title="Email"
            value={email || "-"}
          />
          <ContactCard
            icon={<MapPin size={22} />}
            title="Address"
            value={address || "-"}
          />
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          {profile?.googleMap ? (
            <iframe
              src={profile.googleMap}
              width="100%"
              height="420"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-80 items-center justify-center text-slate-500">
              Google Map will appear here after saving it from
              admin.
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

function ContactCard({ icon, title, value }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
        {icon}
      </div>
      <h2 className="mt-5 font-black text-slate-950">
        {title}
      </h2>
      <p className="mt-2 text-slate-600">{value}</p>
    </div>
  );
}
