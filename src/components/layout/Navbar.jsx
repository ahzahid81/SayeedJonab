"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe } from "lucide-react";

const menus = [
  { name: "Home", href: "/" },
  { name: "Biography", href: "/about" },
  { name: "Khutbah", href: "/khutbah" },
  { name: "Lectures", href: "/lectures" },
  { name: "Programs", href: "/programs" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto h-16 px-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-green-700">
          Sayeed Al Madani
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
          {menus.map((menu) => (
            <Link
              key={menu.href}
              href={menu.href}
              className={`transition font-medium ${
                pathname === menu.href
                  ? "text-green-700"
                  : "text-gray-700 hover:text-green-700"
              }`}
            >
              {menu.name}
            </Link>
          ))}
        </nav>

        {/* Language Selector */}
        <div className="hidden md:flex items-center gap-2">
          <Globe size={18} />
          <select className="border rounded-md px-2 py-1 text-sm outline-none">
            <option>English</option>
            <option>বাংলা</option>
            <option>العربية</option>
          </select>
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col p-5 space-y-4">
            {menus.map((menu) => (
              <Link
                key={menu.href}
                href={menu.href}
                onClick={() => setIsOpen(false)}
                className={`${
                  pathname === menu.href
                    ? "text-green-700 font-semibold"
                    : "text-gray-700"
                }`}
              >
                {menu.name}
              </Link>
            ))}

            <div className="flex items-center gap-2 pt-3 border-t">
              <Globe size={18} />
              <select className="border rounded-md px-2 py-2 w-full">
                <option>English</option>
                <option>বাংলা</option>
                <option>العربية</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}