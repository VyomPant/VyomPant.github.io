import { ArrowUpRight } from "lucide-react";
import { articles, type Article } from "@/content/site";
import { isSet } from "@/lib/paths";
import { Section } from "./Section";

function Status({ status }: { status: Article["status"] }) {
  const published = status === "Published";
  return (
    <span
      className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs ${
        published ? "border-sage/50 text-sage" : "border-dashed border-line-strong text-faint"
      }`}
    >
      {status}
    </span>
  );
}

export function Writing() {
  return (
    <Section
      id="writing"
      title="Writing"
      note="Technical notes I’m working on. Each will be linked here once it’s published."
    >
      <ul className="divide-y divide-line border-y border-line">
        {articles.map((a) => {
          const live = a.status === "Published" && isSet(a.href);
          const title = live ? (
            <a
              href={a.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              {a.title}
              <ArrowUpRight className="size-4" aria-hidden />
            </a>
          ) : (
            a.title
          );
          return (
            <li key={a.title} className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
              <div>
                <h3 className={`text-lg font-medium tracking-tight ${live ? "" : "text-text/90"}`}>{title}</h3>
                <p className="mt-1.5 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">{a.summary}</p>
                <p className="mt-3 text-xs text-faint">{a.tags.join(", ")}</p>
              </div>
              <div className="sm:pt-1">
                <Status status={a.status} />
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
