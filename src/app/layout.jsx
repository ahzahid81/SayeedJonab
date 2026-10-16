import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import AppProvider from "@/providers/AppProvider";

import { getSiteSettings, getSiteProfile } from "@/lib/homepage";

import {
  inter,
  hind,
  cairo,
} from "@/lib/fonts";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL ||
      "http://localhost:3000"
  ),
  title: {
    default: "Sayeed Bin Nuruzzaman Al Madani",
    template: "%s | Sayeed Bin Nuruzzaman Al Madani",
  },
  description:
    "Official website of Sayeed Bin Nuruzzaman Al Madani. Khutbahs, lectures, dars, programs and Islamic resources.",
  keywords: [
    "Sayeed Bin Nuruzzaman Al Madani",
    "Islamic Scholar",
    "Khutbah",
    "Lecture",
    "Dars",
    "Islamic Programs",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Sayeed Bin Nuruzzaman Al Madani",
  },
};

export default async function RootLayout({
  children,
}) {
  const [settings, profile] = await Promise.all([
    getSiteSettings(),
    getSiteProfile(),
  ]);

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${hind.variable} ${cairo.variable}`}
    >
      <head>
        {settings?.favicon && (
          <link
            rel="icon"
            href={settings.favicon}
          />
        )}
      </head>
      <body
        className="bg-white text-gray-800"
        suppressHydrationWarning
      >
        <AppProvider>
          <Navbar settings={settings} />

          <main>{children}</main>

          <Footer settings={settings} profile={profile} />
        </AppProvider>
      </body>
    </html>
  );
}
