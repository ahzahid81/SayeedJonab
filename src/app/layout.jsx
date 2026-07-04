import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSiteSettings } from "@/lib/homepage";

export const metadata = {
  title: "Sayeed Bin Nuruzzaman Al Madani",
  description: "Official Website",
};

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings();

  return (
    <html lang="en">
      <body className="bg-white text-gray-800">
        <Navbar settings={settings} />
        {children}
        <Footer settings={settings} />
      </body>
    </html>
  );
}
