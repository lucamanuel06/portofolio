import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell pt-12 lg:pt-16">
      <p className="font-mono text-muted-foreground">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">Dammmnnn</h1>
      <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
        Did you really think you were on the right page, or was I just dumb enough not to create it?
      </p>
      <Button asChild className="mt-8"><Link href="/">Go to the home page</Link></Button>
    </main>
  );
}
