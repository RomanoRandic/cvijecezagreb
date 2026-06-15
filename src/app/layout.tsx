import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "OPG Pavlović — Cvijeće Zagreb",
  description:
    "Rasadnik balkonskog i vrtnog cvijeća, presadnica i povrća u Zagrebu. Posjetite nas na Racka ulici 6!",
  keywords: ["cvijeće", "rasadnik", "Zagreb", "OPG Pavlović", "sadnice", "balkonsko cvijeće", "vrtno cvijeće"],
  openGraph: {
    title: "OPG Pavlović — Cvijeće Zagreb",
    description: "Vaš omiljeni rasadnik cvijeća i povrća u srcu Zagreba.",
    locale: "hr_HR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#fffdf8]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
