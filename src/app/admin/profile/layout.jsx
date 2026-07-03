import Link from "next/link";

const profileMenus = [
  {
    title: "Basic Information",
    href: "/admin/profile/basic",
  },
  {
    title: "Biography",
    href: "/admin/profile/biography",
  },
  {
    title: "Education",
    href: "/admin/profile/education",
  },
  {
    title: "Teachers",
    href: "/admin/profile/teachers",
  },
  {
    title: "Responsibilities",
    href: "/admin/profile/responsibilities",
  },
  {
    title: "Social Links",
    href: "/admin/profile/social",
  },
  {
    title: "Contact",
    href: "/admin/profile/contact",
  },
  {
    title: "SEO",
    href: "/admin/profile/seo",
  },
  {
    title: "Settings",
    href: "/admin/profile/settings",
  },
];

export default function ProfileLayout({ children }) {
  return (
    <div className="grid grid-cols-12 gap-6">

      {/* Left Sidebar */}

      <aside className="col-span-3">

        <div className="rounded-xl bg-white shadow">

          <div className="border-b p-5">

            <h2 className="text-xl font-bold">
              Profile
            </h2>

          </div>

          <div className="p-4">

            {profileMenus.map((menu) => (

              <Link
                key={menu.href}
                href={menu.href}
                className="mb-2 block rounded-lg px-4 py-3 transition hover:bg-green-100 hover:text-green-700"
              >
                {menu.title}
              </Link>

            ))}

          </div>

        </div>

      </aside>

      {/* Right Content */}

      <section className="col-span-9">

        <div className="rounded-xl bg-white shadow">

          {/* Language Tabs */}

          <div className="flex gap-2 border-b p-5">

            <button className="rounded-lg bg-green-700 px-5 py-2 text-white">
              🇧🇩 বাংলা
            </button>

            <button className="rounded-lg border px-5 py-2">
              🇬🇧 English
            </button>

            <button className="rounded-lg border px-5 py-2">
              🇸🇦 العربية
            </button>

          </div>

          <div className="p-8">

            {children}

          </div>

        </div>

      </section>

    </div>
  );
}