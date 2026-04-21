import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Automator — PDF u XML za srpsko računovodstvo",
    template: "%s | Automator",
  },
  description:
    "Automatizirajte konverziju PDF faktura i bankovskih izvoda u XML za srpske računovodstvene i ERP sisteme. Uštedite sate ručnog unosa svaki dan.",
  keywords: ["XML konverzija", "PDF fakture", "srpsko računovodstvo", "ERP automatizacija", "UBL XML", "eFaktura"],
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Automator",
    title: "Automator — PDF u XML za srpsko računovodstvo",
    description: "Automatizujte konverziju PDF faktura u XML za srpske ERP sisteme.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-ink-0 text-[#E7E9EE]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
