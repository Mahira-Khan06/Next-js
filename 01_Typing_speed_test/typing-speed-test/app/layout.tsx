import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Mono } from "next/font/google";
// @ts-expect-error Next.js handles global CSS imports.
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Typing Speed Test",
  description: "Live WPM, accuracy and a timer.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${mono.variable} font-display`}>
        {children}
      </body>
    </html>
  );
}