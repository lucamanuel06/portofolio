import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers";
import { PageScrollbar } from "@/components/site/page-scrollbar";
import { SiteHeader } from "@/components/site/header";
import { EMAIL, socials } from "@/lib/links";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lucamanuel.dev"),
  title: { default: "Luca Manuel, front-end developer", template: "%s | Luca Manuel" },
  description:
    "Portfolio of Luca Manuel, a front-end developer from the Netherlands working with React, Next.js and TypeScript.",
};

export const viewport: Viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body>
        <Providers>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <div className="flex min-h-dvh flex-col">
            <SiteHeader />
            <div id="content" tabIndex={-1} className="flex-1 outline-none">
              {children}
            </div>
            <footer className="mt-24 border-t">
              <div className="shell flex flex-wrap items-center justify-between gap-x-8 py-4 text-sm text-muted-foreground">
                <a href={`mailto:${EMAIL}`} className="flex min-h-11 items-center hover:text-foreground">
                  {EMAIL}
                </a>
                <ul className="flex flex-wrap gap-x-5">
                  {socials.map(({ label, href }) => (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center hover:text-foreground">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </footer>
          </div>
          <PageScrollbar />
        </Providers>
      </body>
    </html>
  );
}
