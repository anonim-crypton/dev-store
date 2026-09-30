import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist } from "next/font/google";
import { LocaleProvider, ThemeProvider } from "./providers";
import "./globals.css";

const brandFont = Geist({
  variable: "--font-brand-geist",
  subsets: ["latin"],
});

const generalSans = localFont({
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/general-sans-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/general-sans-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/general-sans-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
});

export const metadata: Metadata = {
  title: "Devstore — kerakli vositalar, bir joyda",
  description:
    "Dasturlash tillari, foydali dasturlar va operatsion tizimlarni kashf eting.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uz"
      className={`${generalSans.variable} ${brandFont.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <LocaleProvider>{children}</LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
