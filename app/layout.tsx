import type { Metadata } from "next";
import { Playfair_Display, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Attribution } from "@/components/Attribution";
import { getAllEntries } from "@/lib/dictionary";

// Serif for headwords / display titles. latin-ext covers Kashubian diacritics.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Sans for all UI, body text and labels.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Monospace for IPA phonetic transcriptions.
const mono = Geist_Mono({
  variable: "--font-mono-ipa",
  subsets: ["latin"],
  display: "swap",
});

const wordCount = Math.floor(getAllEntries().length / 100) * 100;

export const metadata: Metadata = {
  title: {
    default: "Słownik Kaszubski — słownik polsko-kaszubski",
    template: "%s — Słownik Kaszubski",
  },
  description: `Słownik polsko-kaszubski. Ponad ${wordCount} słów i wyrażeń w języku kaszubskim (kaszëbsczi).`,
  applicationName: "Słownik Kaszubski",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pl"
      className={`${playfair.variable} ${inter.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <div className="flex flex-1 flex-col">{children}</div>
        <footer className="border-t border-hairline px-5 py-8 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <Attribution />
          </div>
        </footer>
      </body>
    </html>
  );
}
