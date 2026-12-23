"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Check, Copy, FileText, Search, SunMoon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EMAIL, pages, socials } from "@/lib/links";

// Snelmenu: ⌘K of Ctrl+K, of de zoekknop in de kop
export function CommandMenu() {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((value) => !value);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        aria-label="Open command menu"
        className="w-9 px-0 text-muted-foreground lg:w-56 lg:justify-start lg:px-3"
      >
        <Search aria-hidden />
        <span className="hidden flex-1 text-left font-normal lg:inline">Go to…</span>
        <kbd className="hidden rounded border bg-muted px-1.5 font-mono text-xs lg:inline">⌘K</kbd>
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="top-[12vh] max-w-lg translate-y-0 overflow-hidden p-0">
          <DialogTitle className="sr-only">Command menu</DialogTitle>
          <DialogDescription className="sr-only">Go to a page or link, or run an action.</DialogDescription>
          <Command>
            <CommandInput placeholder="Type a page, link or action…" className="h-12 text-base sm:text-sm" />
            <CommandList className="max-h-[60vh] p-1">
              <CommandEmpty>Nothing found. Try “projects” or “email”.</CommandEmpty>
              <CommandGroup heading="Pages">
                {pages.map(({ href, label }) => (
                  <CommandItem key={href} className="py-2.5" onSelect={() => run(() => router.push(href))}>
                    <FileText aria-hidden /> {label}
                  </CommandItem>
                ))}
              </CommandGroup>
              <CommandGroup heading="Actions">
                <CommandItem className="py-2.5" onSelect={copyEmail}>
                  {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
                  {copied ? "Email address copied" : "Copy email address"}
                </CommandItem>
                <CommandItem
                  className="py-2.5"
                  onSelect={() => run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))}
                >
                  <SunMoon aria-hidden /> Switch theme
                </CommandItem>
              </CommandGroup>
              <CommandGroup heading="Links">
                {socials.map(({ label, href }) => (
                  <CommandItem
                    key={label}
                    className="py-2.5"
                    onSelect={() => run(() => window.open(href, "_blank", "noopener,noreferrer"))}
                  >
                    <ArrowUpRight aria-hidden /> {label}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
