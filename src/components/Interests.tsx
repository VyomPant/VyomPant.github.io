import { interests } from "@/content/site";
import { Section } from "./Section";

export function Interests() {
  return (
    <Section id="interests" title="Engineering interests" note="Topics I keep coming back to, at work and outside it.">
      <ul className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {interests.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.title} className="border-t border-line pt-5">
              <Icon className="size-5 text-faint" strokeWidth={1.5} aria-hidden />
              <h3 className="mt-4 font-medium tracking-tight">{item.title}</h3>
              <p className="mt-2 max-w-[44ch] text-[0.95rem] leading-relaxed text-muted">{item.note}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
