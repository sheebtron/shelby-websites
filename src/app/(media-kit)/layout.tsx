import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import "./media-kit.css";

export const metadata: Metadata = {
  title: "Sheebaverse / Shelby Kat | Creator Media Kit",
  description:
    "Creator media kit for Shelby Schweitzer, covering gaming, technology, AI and lifestyle.",
};

// Runs before first paint so a saved light theme doesn't flash dark.
const applySavedTheme = `try{if(localStorage.getItem("mediaKitTheme")==="light")document.documentElement.dataset.theme="light"}catch{}`;

export default function MediaKitLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
