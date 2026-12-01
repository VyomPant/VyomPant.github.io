import { ArrowRight } from "lucide-react";

// How a Jarvis run moves from request to tested diff. Plain text and arrows, same
// visual language as the myKart diagram. Stacks on small screens, wraps on larger ones.
const steps = [
  "ask for a change",
  "read-only planner",
  "you approve the plan hash",
  "sandboxed coder",
  "tests in a no-network container",
  "tested diff + push command (you push)",
];

export function JarvisFlow() {
  return (
    <div>
      <h4 className="mb-4 text-sm font-medium text-muted">How it works</h4>
      <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        {steps.map((step, i) => (
          <li key={step} className="flex flex-col items-center gap-2 sm:flex-row sm:items-center">
            <span
              className={`w-full rounded-lg border bg-surface px-3 py-2 text-center font-mono text-[11px] leading-snug sm:w-auto ${
                i === 2 ? "border-steel text-text" : "border-line-strong text-muted"
              }`}
            >
              {step}
            </span>
            {i < steps.length - 1 && (
              <ArrowRight className="size-3.5 shrink-0 rotate-90 text-faint sm:rotate-0" aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
