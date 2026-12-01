import { skills } from "@/content/site";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical expertise"
      note="Tools I use day to day, grouped by where they sit in a system."
    >
      <div className="divide-y divide-line border-y border-line">
        {skills.map((group) => {
          const Icon = group.icon;
          return (
            <div key={group.name} className="grid gap-4 py-6 md:grid-cols-[15rem_1fr] md:gap-8">
              <h3 className="flex items-center gap-2.5 text-[0.95rem] font-medium">
                <Icon className="size-4 text-accent" aria-hidden />
                {group.name}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line px-3 py-1 text-sm text-muted transition-colors hover:border-line-strong hover:text-text"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
