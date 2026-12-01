import { about, aboutFacts } from "@/content/site";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" title="About" note="Backend engineer, mostly in fintech.">
      <div className="grid gap-12 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-14">
        <div className="max-w-[64ch] space-y-5 text-[1.0625rem] leading-[1.75] text-muted [&>p:first-child]:text-text">
          {about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 self-start border-t border-line pt-6 md:grid-cols-1 md:border-l md:border-t-0 md:pl-8 md:pt-1">
          {aboutFacts.map((f) => (
            <div key={f.label}>
              <dt className="text-xs text-faint">{f.label}</dt>
              <dd className="mt-1 text-sm">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
