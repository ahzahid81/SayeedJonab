import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaYoutube } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-green-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* About */}
          <div>
            <h2 className="text-2xl font-bold mb-4">
              Sayeed Bin Nuruzzaman Al Madani
            </h2>

            <p className="text-green-100 leading-7">
              Official website of Sayeed Bin Nuruzzaman Al Madani.
              <br />
              Khutbah, Lectures, Programs and Dawah Activities.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>

            <div className="flex flex-col gap-3">
              <Link href="/" className="hover:text-green-300">
                Home
              </Link>

              <Link href="/about" className="hover:text-green-300">
                Biography
              </Link>

              <Link href="/khutbah" className="hover:text-green-300">
                Khutbah
              </Link>

              <Link href="/lectures" className="hover:text-green-300">
                Lectures
              </Link>

              <Link href="/gallery" className="hover:text-green-300">
                Gallery
              </Link>

              <Link href="/contact" className="hover:text-green-300">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+966 XXX XXX XXX</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@example.com</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Madinah, Saudi Arabia</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-green-700"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:bg-red-600"
              >
                <FaYoutube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-green-700 pt-6 text-center text-sm text-green-200">
          © {year} Sayeed Bin Nuruzzaman Al Madani. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}