import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Automator — PDF to XML for Serbian Accounting",
    template: "%s | Automator",
  },
  description:
    "Automate PDF invoice and bank statement conversion to XML for Serbian accounting and ERP systems. Save hours of manual data entry every day.",
  keywords: ["XML konverzija", "PDF fakture", "srpsko računovodstvo", "ERP automatizacija", "MEF XML"],
  openGraph: {
    type: "website",
    locale: "sr_RS",
    url: process.env.NEXT_PUBLIC_APP_URL,
    siteName: "Automator",
    title: "Automator — PDF to XML for Serbian Accounting",
    description:
      "Automate PDF invoice and bank statement conversion to XML for Serbian accounting and ERP systems.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr" className="dark scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
