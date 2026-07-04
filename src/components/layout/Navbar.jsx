"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";

import Container from "@/components/common/Container";

const menus = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About",
    href: "/about",
  },
  {
    name: "Khutbah",
    href: "/khutbah",
  },
  {
    name: "Lectures",
    href: "/lectures",
  },
  {
    name: "Dars",
    href: "/dars",
  },
  {
    name: "Programs",
    href: "/programs",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        {/* Logo */}

        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 text-lg font-bold text-white">
            S
          </div>

          <div className="hidden sm:block">
            <h2 className="text-lg font-bold text-green-700">
              Sayeed Al Madani
            </h2>

            <p className="text-xs text-gray-500">
              Official Website
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}

        <nav className="hidden items-center gap-7 lg:flex">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className={`text-sm font-medium transition ${
                pathname === menu.href
                  ? "text-green-700"
                  : "text-gray-700 hover:text-green-700"
              }`}
            >
              {menu.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-2">
            <Globe
              size={18}
              className="text-gray-600"
            />

            <select className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none transition focus:border-green-700">
              <option>English</option>
              <option>বাংলা</option>
              <option>العربية</option>
            </select>
          </div>
        </div>

        {/* Mobile Button */}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="rounded-lg p-2 transition hover:bg-gray-100 lg:hidden"
        >
          {isOpen ? (
            <X size={28} />
          ) : (
            <Menu size={28} />
          )}
        </button>
      </Container>

      {/* Mobile Menu */}

      {isOpen && (
        <div className="border-t bg-white lg:hidden">
          <Container className="py-5">
            <div className="flex flex-col space-y-4">
              {menus.map((menu) => (
                <Link
                  key={menu.href}
                  href={menu.href}
                  onClick={() =>
                    setIsOpen(false)
                  }
                  className={`rounded-lg px-2 py-2 transition ${
                    pathname === menu.href
                      ? "bg-green-50 font-semibold text-green-700"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {menu.name}
                </Link>
              ))}

              <div className="mt-2 border-t pt-4">
                <div className="flex items-center gap-2">
                  <Globe
                    size={18}
                    className="text-gray-600"
                  />

                  <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-green-700">
                    <option>English</option>
                    <option>বাংলা</option>
                    <option>العربية</option>
                  </select>
                </div>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}