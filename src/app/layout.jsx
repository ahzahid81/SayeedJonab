import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import AppProvider from "@/providers/AppProvider";

import { getSiteSettings } from "@/lib/homepage";

import {
  inter,
  hind,
  cairo,
} from "@/lib/fonts";

export const metadata = {
  title: "Sayeed Bin Nuruzzaman Al Madani",
  description: "Official Website",
};

export default async function RootLayout({
  children,
}) {
  const settings = await getSiteSettings();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${hind.variable} ${cairo.variable}`}
    >
      <body
        className="bg-white text-gray-800"
        suppressHydrationWarning
      >
        <AppProvider>
          <Navbar settings={settings} />

          <main>{children}</main>

          <Footer settings={settings} />
        </AppProvider>
      </body>
    </html>
  );
}