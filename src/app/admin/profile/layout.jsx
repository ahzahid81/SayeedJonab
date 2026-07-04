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
    <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
      <aside>
        <div className="sticky top-28 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="border-b border-slate-100 p-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
              Scholar
            </p>
            <h2 className="mt-1 text-xl font-black text-slate-950">
              Profile Setup
            </h2>
          </div>

          <div className="mt-3 grid gap-1">
            {profileMenus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                {menu.title}
              </Link>
            ))}
          </div>
        </div>
      </aside>

      <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:p-8">
        {children}
      </section>
    </div>
  );
}
