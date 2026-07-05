import { Cairo, Hind_Siliguri, Inter } from "next/font/google";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-en",
  display: "swap",
});

export const hind = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-bn",
  display: "swap",
});

export const cairo = Cairo({
  subsets: ["arabic"],
  variable: "--font-ar",
  display: "swap",
});