"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CommandMenu } from "@/components/site/command-menu";
import { pages } from "@/lib/links";

export function SiteHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="shell flex h-14 items-center gap-2 md:gap-6">
        <Link href="/" className="hidden font-mono text-sm font-medium md:block" translate="no">
          lucamanuel.dev
        </Link>
        <nav aria-label="Main" className="-ml-1 flex flex-1 text-sm min-[360px]:-ml-2 md:ml-0">
          {pages.map(({ href, label }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className="flex h-11 items-center rounded-md px-1 text-muted-foreground min-[360px]:px-2 transition-colors hover:text-foreground aria-[current=page]:font-medium aria-[current=page]:text-foreground sm:px-3"
              >
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-1">
          <CommandMenu />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Switch between light and dark theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <Sun aria-hidden className="hidden dark:block" />
            <Moon aria-hidden className="dark:hidden" />
          </Button>
        </div>
      </div>
    </header>
  );
}
