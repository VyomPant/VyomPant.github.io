"use client";

import { ChevronDown, GraduationCap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { education, experience, type Role } from "@/content/site";
import { Section } from "./Section";

const VISIBLE = 3;

function RoleEntry({ role, current }: { role: Role; current: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const reduce = useReducedMotion();
  const first = role.highlights.slice(0, VISIBLE);
  const rest = role.highlights.slice(VISIBLE);
  const listId = `more-${role.title}-${role.start}`.replace(/\W+/g, "-");

  return (
    <li className="relative pl-8 sm:pl-10">
      {/* node on the rail */}
      <span
        aria-hidden
        className={`absolute left-0 top-[0.45rem] size-[11px] -translate-x-[5px] rounded-full border-2 ${
          current ? "border-accent bg-accent" : "border-line-strong bg-bg"
        }`}
      />
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h4 className="text-lg font-medium tracking-tight">
          {role.title}
          {role.team && <span className="font-normal text-muted">, {role.team}</span>}
        </h4>
        <p className="shrink-0 text-sm tabular-nums text-faint">
          <time>{role.start}</time> – <time>{role.end}</time>
        </p>
      </div>
      {role.context && <p className="mt-1.5 text-sm text-muted">{role.context}</p>}

      <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-muted">
        {first.map((h) => (
          <li
            key={h}
            className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-line-strong"
          >
            {h}
          </li>
        ))}
      </ul>

      {rest.length > 0 && (
        <>
          <AnimatePresence initial={false}>
            {expanded && (
              <motion.ul
                id={listId}
                initial={reduce ? false : { height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
                className="space-y-2.5 overflow-hidden pt-2.5 text-[0.95rem] leading-relaxed text-muted"
              >
                {rest.map((h) => (
                  <li
                    key={h}
                    className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-line-strong"
                  >
                    {h}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls={listId}
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-faint transition-colors hover:text-text"
          >
            {expanded ? "Show less" : `Show ${rest.length} more`}
            <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} aria-hidden />
          </button>
        </>
      )}
    </li>
  );
}

export function Experience() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <Section id="experience" title="Experience" note="Where I’ve worked, newest first.">
      <div ref={railRef} className="relative">
        {/* rail, filled as you scroll through it */}
        <div aria-hidden className="absolute bottom-2 left-0 top-2 w-px bg-line">
          <motion.div className="h-full w-full origin-top bg-accent/70" style={{ scaleY: progress }} />
        </div>

        <div className="space-y-16">
          {experience.map((company, ci) => (
            <article key={company.name}>
              <header className="relative mb-7 pl-8 sm:pl-10">
                <h3 className="text-sm text-faint">
                  {company.url ? (
                    <a href={company.url} target="_blank" rel="noreferrer" className="link-underline text-text">
                      {company.name}
                    </a>
                  ) : (
                    <span className="text-text">{company.name}</span>
                  )}
                  <span>, {company.location}</span>
                </h3>
              </header>
              <ol className="space-y-12">
                {company.roles.map((role, ri) => (
                  <RoleEntry
                    key={role.title + role.start}
                    role={role}
                    current={ci === 0 && ri === 0 && role.end === "Present"}
                  />
                ))}
              </ol>
            </article>
          ))}

          <div className="relative flex items-start gap-3 pl-8 text-sm sm:pl-10">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-faint" aria-hidden />
            <p className="text-muted">
              <span className="text-text">{education.degree}</span>, {education.school}
              <span className="text-faint">, {education.years}</span>
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
