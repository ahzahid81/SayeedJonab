import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import AppProvider from "@/providers/AppProvider";

import { getSiteSettings } from "@/lib/homepage";
import { getSiteUrl } from "@/lib/site";

import {
  inter,
  hind,
  cairo,
} from "@/lib/fonts";

const FALLBACK_NAME = "Sayeed Bin Nuruzzaman Al Madani";

const SITE_DESCRIPTION =
  "Official website of Sayeed Bin Nuruzzaman Al Madani. Khutbahs, lectures, dars, programs and Islamic resources.";

export async function generateMetadata() {
  const settings = await getSiteSettings();

  const siteName =
    settings?.websiteName?.english ||
    settings?.websiteName?.bangla ||
    FALLBACK_NAME;

  const icon = settings?.favicon || settings?.logo || "";

  return {
    metadataBase: new URL(getSiteUrl()),
    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },
    description: SITE_DESCRIPTION,
    keywords: [
      "Sayeed Bin Nuruzzaman Al Madani",
      "Islamic Scholar",
      "Khutbah",
      "Lecture",
      "Dars",
      "Islamic Programs",
    ],
    icons: icon
      ? {
          icon: [{ url: icon }],
          shortcut: [{ url: icon }],
          apple: [{ url: icon }],
        }
      : undefined,
    twitter: {
      card: "summary_large_image",
      title: siteName,
      description: SITE_DESCRIPTION,
      images: settings?.logo ? [settings.logo] : undefined,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title: siteName,
      description: SITE_DESCRIPTION,
      images: settings?.logo
        ? [{ url: settings.logo }]
        : undefined,
    },
  };
}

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
