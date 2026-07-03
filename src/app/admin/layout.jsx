import Link from "next/link";

export const metadata = {
  title: "Admin Dashboard",
};

const menus = [
  {
    name: "Dashboard",
    href: "/admin",
  },
  {
    name: "Biography",
    href: "/admin/biography",
  },
  {
    name: "Khutbah",
    href: "/admin/khutbah",
  },
  {
    name: "Lecture",
    href: "/admin/lecture",
  },
  {
    name: "Programs",
    href: "/admin/program",
  },
  {
    name: "Gallery",
    href: "/admin/gallery",
  },
  {
    name: "Settings",
    href: "/admin/settings",
  },
];

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="flex">

        {/* Sidebar */}

        <aside className="w-72 bg-green-900 text-white min-h-screen">

          <div className="p-6 border-b border-green-700">

            <h2 className="text-2xl font-bold">
              Islamic Scholar CMS
            </h2>

          </div>

          <nav className="p-5">

            {menus.map((menu) => (

              <Link
                key={menu.href}
                href={menu.href}
                className="block rounded-lg px-4 py-3 mb-2 hover:bg-green-700 transition"
              >
                {menu.name}
              </Link>

            ))}

          </nav>

        </aside>

        {/* Content */}

        <main className="flex-1">

          <header className="bg-white shadow px-8 py-5">

            <h1 className="text-2xl font-bold">
              Admin Dashboard
            </h1>

          </header>

          <div className="p-8">

            {children}

          </div>

        </main>

      </div>

    </div>
  );
}