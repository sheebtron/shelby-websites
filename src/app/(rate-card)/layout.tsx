import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./rate-card.css";

export const metadata: Metadata = {
  title: "Sheebaverse | Creator Rate Card",
  description:
    "Creator partnerships, sponsored content and UGC rates for Sheebaverse / Shelby Kat.",
  robots: { index: false, follow: false, noarchive: true },
};

export default function RateCardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
