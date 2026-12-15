import type { Metadata } from "next";
import Link from "next/link";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";

// Designed for legibility, which is the whole job of a flashcard.
const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
  // Next.js has no fallback metrics for this newer family; skip the size-adjusted fallback.
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: "StudySprint",
  description: "Flashcards with Leitner boxes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${atkinson.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="mx-auto w-full max-w-2xl px-4 pt-6">
          <Link href="/" className="text-lg font-bold tracking-tight text-accent">
            StudySprint
          </Link>
        </header>
        {children}
      </body>
    </html>
  );
}
