import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display, Karla } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });
const sans = Karla({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { default: "Image Gallery", template: "%s | Image Gallery" },
  description: "Gallery powered by an image API with caching and dynamic routes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>
        <header className="mx-auto flex max-w-6xl items-baseline justify-between px-5 py-6">
          <Link href="/" className="font-display text-3xl">
            Gallery
          </Link>
          <p className="text-sm text-parchment">Refreshed every hour</p>
        </header>
        {children}
        <footer className="mx-auto max-w-6xl px-5 py-10 text-sm text-parchment">
          Photos from{" "}
          <a href="https://picsum.photos" className="underline" target="_blank" rel="noreferrer">
            Lorem Picsum
          </a>
          .
        </footer>
      </body>
    </html>
  );
}