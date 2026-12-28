import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./portfolio.css";

export const metadata: Metadata = {
  title: "Shelby Schweitzer · Marketing, Social, Community & Builder",
  description:
    "Shelby Schweitzer · Marketing, social media and community leader with 10+ years across gaming, AI, VR/AR and entertainment tech.",
};

export default function PortfolioLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
