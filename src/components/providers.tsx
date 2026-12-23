"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

// Thema (licht/donker). NextUI en toasts zitten in de admin-layout, want alleen die gebruikt ze.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
    </NextThemesProvider>
  );
}
