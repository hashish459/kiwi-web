import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";

import { SiteLayout } from "@/components/SiteLayout";

export const metadata: Metadata = {
  title: "Kiwi Hospitality and Management",
  description: "Premium canteen, catering, events, and management services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head />
      <body>
        <LanguageProvider>
          <SiteLayout>
            {children}
          </SiteLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}
