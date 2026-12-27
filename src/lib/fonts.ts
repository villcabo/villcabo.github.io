import { Funnel_Display, Funnel_Sans } from "next/font/google";

const display = Funnel_Display({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Funnel_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const fontClasses = `${display.variable} ${sans.variable}`;
