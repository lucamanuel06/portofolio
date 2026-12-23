import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="shell pt-12 sm:pt-20">
      <h1 className="title">404, dammmnnn</h1>
      <p className="mt-8 max-w-[40ch] text-xl leading-relaxed">
        Did you really think you were on the right page, or was I just dumb enough not to create it?
      </p>
      <Link href="/" className="btn btn-solid mt-8">Go to the home page</Link>
    </main>
  );
}
