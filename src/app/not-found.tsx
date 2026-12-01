import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-5 py-24 sm:px-8">
      <p className="font-mono text-sm text-faint">
        GET <span className="text-muted">this page</span> <span className="text-accent">404</span>
      </p>
      <h1 className="display mt-6 text-[clamp(2.5rem,7vw,4.5rem)]">No route matched this request.</h1>
      <p className="mt-6 max-w-[48ch] leading-relaxed text-muted">
        The page may have moved, or the link might have a typo. Everything on this site lives on the home page.
      </p>
      <div className="mt-10">
        <Link
          href="/"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-text px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
        >
          <ArrowLeft className="size-4" aria-hidden />
          Back to {site.name}
        </Link>
      </div>
    </main>
  );
}
