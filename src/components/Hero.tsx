import { Download, Mail } from "lucide-react";
import { site } from "@/content/site";
import { asset, isSet } from "@/lib/paths";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { RequestTrace } from "./RequestTrace";

export function Hero() {
  const { social } = site;
  const links = [
    isSet(social.github) && { label: "GitHub", href: social.github, icon: <GitHubIcon className="size-4" /> },
    isSet(social.linkedin) && { label: "LinkedIn", href: social.linkedin, icon: <LinkedInIcon className="size-4" /> },
    isSet(social.email) && {
      label: "Email",
      href: `mailto:${social.email}`,
      icon: <Mail className="size-4" aria-hidden />,
    },
  ].filter(Boolean) as { label: string; href: string; icon: React.ReactNode }[];

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* single soft light source, top-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-56 size-[44rem] rounded-full"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-28 sm:px-8 md:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <p className="text-lg font-medium tracking-tight">{site.name}</p>
            {site.availability.show && (
              <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted">
                <span className="relative flex size-1.5" aria-hidden>
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex size-1.5 rounded-full bg-sage" />
                </span>
                {site.availability.label}
              </p>
            )}
          </div>

          <h1 id="hero-title" className="display mt-7 max-w-[15ch] text-[clamp(2.6rem,6.6vw,5rem)]">
            {site.headline}
          </h1>

          <p className="mt-7 max-w-[58ch] text-[1.0625rem] leading-relaxed text-muted">{site.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex h-11 items-center rounded-full bg-text px-5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
            >
              View projects
            </a>
            {isSet(site.resume) && (
              <a
                href={asset(site.resume)}
                download="Vyom-Pant-Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="size-4" aria-hidden />
                Download résumé
              </a>
            )}
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="inline-flex items-center gap-2 transition-colors hover:text-text"
                >
                  {l.icon}
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5 lg:pt-12">
          <RequestTrace />
        </div>
      </div>
    </section>
  );
}
