import type { Metadata, Viewport } from "next";
import { Anybody, Atkinson_Hyperlegible_Next } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

// Koppen: variabel in breedte, zodat de naam op de homepagina kan meerekken
const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
});

// Lopende tekst
const body = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucamanuel.dev"),
  title: { default: "Luca Manuel, front-end developer", template: "%s | Luca Manuel" },
  description:
    "Portfolio of Luca Manuel, a front-end developer from the Netherlands working with React, Next.js and TypeScript.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f8fd" },
    { media: "(prefers-color-scheme: dark)", color: "#101b31" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:p-3"
          >
            Skip to content
          </a>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <div id="content" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </div>
            <SiteFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
