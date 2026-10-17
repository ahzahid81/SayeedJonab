import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  FileText,
  LayoutDashboard,
  Settings,
  UserRound,
} from "lucide-react";

import AdminLogout from "@/components/admin/AdminLogout";

export const metadata = {
  title: "Admin Dashboard",
};

const menus = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Profile",
    href: "/admin/profile",
    icon: UserRound,
  },
  {
    name: "Content",
    href: "/admin/content",
    icon: BookOpen,
  },
  {
    name: "Programs",
    href: "/admin/programs",
    icon: CalendarDays,
  },
  {
    name: "Website Settings",
    href: "/admin/settings",
    icon: Settings,
  },
  {
    name: "Admins",
    href: "/admin/admins",
    icon: UserRound,
  },
];

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside className="hidden w-72 border-r border-white/10 bg-emerald-950 text-white lg:block">
          <div className="border-b border-white/10 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-emerald-950 shadow-lg shadow-black/20">
                <FileText size={22} />
              </div>
              <div>
                <h2 className="text-lg font-black">
                  Scholar CMS
                </h2>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-emerald-200/70">
                  Admin Panel
                </p>
              </div>
            </div>
          </div>

          <nav className="p-4">
            {menus.map((menu) => {
              const Icon = menu.icon;

              return (
                <Link
                  key={menu.href}
                  href={menu.href}
                  className="mb-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-emerald-50/80 transition hover:bg-white/10 hover:text-white"
                >
                  <Icon size={18} />
                  {menu.name}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 px-5 py-4 shadow-sm backdrop-blur lg:px-8">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-700">
                  Control Center
                </p>
                <h1 className="mt-1 text-2xl font-black text-slate-950">
                  Admin Dashboard
                </h1>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href="/"
                  className="rounded-full border border-emerald-900/10 bg-emerald-50 px-5 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-emerald-100"
                >
                  View Website
                </Link>

                <AdminLogout />
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-7xl p-5 lg:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
