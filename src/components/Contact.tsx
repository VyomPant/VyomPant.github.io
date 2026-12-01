"use client";

import { Check, Copy, Download } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";
import { asset, isSet } from "@/lib/paths";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Contact() {
  const { email, github, linkedin } = site.social;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  const others = [
    isSet(linkedin) && { label: "LinkedIn", href: linkedin, icon: <LinkedInIcon className="size-4" /> },
    isSet(github) && { label: "GitHub", href: github, icon: <GitHubIcon className="size-4" /> },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode }[];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-72 right-[-10rem] size-[46rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-36">
        <h2 id="contact-title" className="display max-w-[16ch] text-[clamp(2.25rem,5.6vw,4.25rem)]">
          Have an interesting engineering problem to solve? Let’s connect.
        </h2>

        {isSet(email) && (
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <a href={`mailto:${email}`} className="link-underline text-[clamp(1.25rem,3vw,1.75rem)] tracking-tight">
              {email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line px-3 text-sm text-muted transition-colors hover:border-line-strong hover:text-text"
            >
              {copied ? <Check className="size-4 text-sage" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>
        )}

        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-muted">
          {others.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-text"
              >
                {l.icon}
                {l.label}
              </a>
            </li>
          ))}
          {isSet(site.resume) && (
            <li>
              <a
                href={asset(site.resume)}
                download="Vyom-Pant-Resume.pdf"
                className="inline-flex items-center gap-2 transition-colors hover:text-text"
              >
                <Download className="size-4" aria-hidden />
                Résumé (PDF)
              </a>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
