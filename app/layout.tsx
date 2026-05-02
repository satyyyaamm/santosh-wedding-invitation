import type { Metadata } from "next";
import { Cinzel, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Santosh & Samiksha | Wedding Invitation",
  description:
    "Join us in celebrating the wedding of Santosh and Samiksha on 7 May 2026 at Silver Palace Banquets & Lawn, Laxmi Chawk.",
  openGraph: {
    title: "Santosh & Samiksha",
    description: "Wedding celebration — 7 May 2026, Laxmi Chawk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cinzel.variable}`}
    >
      <body className="font-body min-h-screen">{children}</body>
    </html>
  );
}
