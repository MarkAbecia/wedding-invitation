import type { Metadata } from "next";
import { Great_Vibes, Cormorant_Garamond } from "next/font/google";
import { wedding } from "@/lib/wedding";
import "./globals.css";

const display = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--script" });
const body = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "600"], variable: "--body" });

export const metadata: Metadata = {
  title: `${wedding.bride} and ${wedding.groom}'s wedding`,
  description: `Join us on ${wedding.dateText}`,
  robots: { index: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
