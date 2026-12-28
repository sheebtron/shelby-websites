import { JetBrains_Mono, League_Spartan, Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  adjustFontFallback: false,
});

const spartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-spartan",
  adjustFontFallback: false,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  adjustFontFallback: false,
});

export const fontVariables = [jakarta, spartan, jetbrains].map((font) => font.variable).join(" ");
