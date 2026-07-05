"use client";

import { LanguageProvider } from "@/context/LanguageContext";

export default function AppProvider({
  children,
}) {
  return (
    <LanguageProvider>
      {children}
    </LanguageProvider>
  );
}