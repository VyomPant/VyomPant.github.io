import { ArrowUpRight, BookOpen } from "lucide-react";
import Image from "next/image";
import { projects, type Project } from "@/content/site";
import { asset, isSet } from "@/lib/paths";
import { GitHubIcon } from "./BrandIcons";
import { JarvisFlow } from "./JarvisFlow";
import { MyKartDiagram } from "./MyKartDiagram";
import { Section } from "./Section";

function StatusBadge({ status }: { status: Project["status"] }) {
  const finished = status === "Side project" || status === "In progress";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs ${
        finished ? "border-line text-muted" : "border-dashed border-line-strong text-faint"
      }`}
    >
      <span className={`size-1.5 rounded-full ${finished ? "bg-steel" : "bg-accent/70"}`} aria-hidden />
      {status}
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { repo, demo, docs } = project.links;
  const items = [
    isSet(repo) && { href: repo, label: "Source", icon: <GitHubIcon className="size-4" /> },
    isSet(demo) && { href: demo, label: "Live demo", icon: <ArrowUpRight className="size-4" aria-hidden /> },
    isSet(docs) && { href: docs, label: "Docs", icon: <BookOpen className="size-4" aria-hidden /> },
  ].filter(Boolean) as { href: string; label: string; icon: React.ReactNode }[];

  if (items.length === 0) {
    return <p className="text-sm text-faint">Code will be linked here once it’s public.</p>;
  }
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {items.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title}: ${l.label}`}
            className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent"
          >
            {l.icon}
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Media({ project }: { project: Project }) {
  if (!project.media) return null;
  if (project.media.kind === "diagram") {
    return project.media.id === "jarvis-flow" ? <JarvisFlow /> : <MyKartDiagram />;
  }
  return (
    <Image
      src={asset(project.media.src)}
      alt={project.media.alt}
      width={1200}
      height={750}
      className="h-auto w-full rounded-lg"
    />
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-xl border border-line bg-surface">
      <div className="grid gap-x-10 gap-y-6 p-6 sm:p-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="display text-4xl">{project.title}</h3>
            <StatusBadge status={project.status} />
          </div>
          {project.lead && <p className="font-medium">{project.lead}</p>}
          <p className="leading-relaxed">{project.summary}</p>
        </div>
        <div className="flex flex-col gap-6">
          {project.details && (
            <ul className="space-y-2 text-[0.95rem] leading-relaxed text-muted">
              {project.details.map((d) => (
                <li
                  key={d}
                  className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-line-strong"
                >
                  {d}
                </li>
              ))}
            </ul>
          )}
          <Tech items={project.tech} />
          <div className="mt-auto pt-2">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
      {project.media && (
        <div className="border-t border-line bg-bg/40 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mx-auto max-w-[640px]">
            <Media project={project} />
          </div>
        </div>
      )}
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col gap-5 rounded-xl border border-dashed border-line-strong p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-medium tracking-tight">{project.title}</h3>
        <StatusBadge status={project.status} />
      </div>
      <p className="leading-relaxed text-muted">{project.summary}</p>
      {project.media && <Media project={project} />}
      <Tech items={project.tech} />
      <div className="mt-auto pt-1">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      title="Projects"
      note="Things I build outside work. Dashed cards are early-stage explorations, not finished products."
    >
      <div className="space-y-5">
        {featured.map((p) => (
          <FeaturedProject key={p.slug} project={p} />
        ))}
        {rest.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
