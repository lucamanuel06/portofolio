"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="shell flex items-center justify-between py-3">
      <nav aria-label="Main" className="-ml-2 flex sm:gap-3">
        {links.map(({ href, label }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className="flex min-h-11 items-center px-2 underline-offset-8 decoration-2 hover:underline aria-[current=page]:font-bold aria-[current=page]:underline"
            >
              {label}
            </Link>
          );
        })}
      </nav>
      <button
        type="button"
        aria-label="Switch between light and dark theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        className="-mr-3 grid size-11 place-items-center hover:text-action"
      >
        <Sun aria-hidden className="hidden size-5 dark:block" />
        <Moon aria-hidden className="size-5 dark:hidden" />
      </button>
    </header>
  );
}
