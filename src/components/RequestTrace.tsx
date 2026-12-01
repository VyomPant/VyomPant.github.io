"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";

type Kind = "edge" | "service" | "store" | "queue";

type Span = {
  service: string;
  op: string;
  start: number; // ms
  duration: number; // ms
  depth: number;
  kind: Kind;
};

// A checkout request through the myKart architecture. Timings are illustrative.
const TOTAL = 180;
const spans: Span[] = [
  { service: "api-gateway", op: "POST /orders", start: 0, duration: 172, depth: 0, kind: "edge" },
  { service: "api-gateway", op: "jwt.verify", start: 3, duration: 6, depth: 1, kind: "edge" },
  { service: "redis", op: "rate_limit", start: 10, duration: 4, depth: 1, kind: "store" },
  { service: "order-service", op: "createOrder", start: 16, duration: 108, depth: 1, kind: "service" },
  { service: "postgres", op: "INSERT + outbox", start: 24, duration: 22, depth: 2, kind: "store" },
  { service: "inventory-service", op: "reserveStock", start: 50, duration: 62, depth: 2, kind: "service" },
  { service: "redis", op: "DECR stock", start: 57, duration: 6, depth: 3, kind: "store" },
  { service: "postgres", op: "UPDATE inventory", start: 68, duration: 34, depth: 3, kind: "store" },
  { service: "kafka", op: "order.confirmed", start: 128, duration: 9, depth: 1, kind: "queue" },
  { service: "payment-service", op: "schedulePayout", start: 141, duration: 28, depth: 1, kind: "service" },
];

const kindColor: Record<Kind, string> = {
  edge: "bg-text/70",
  service: "bg-steel",
  store: "bg-accent",
  queue: "bg-sage",
};

const legend: { kind: Kind; label: string }[] = [
  { kind: "edge", label: "Gateway" },
  { kind: "service", label: "Service" },
  { kind: "store", label: "Datastore" },
  { kind: "queue", label: "Event" },
];

const ticks = [0, 60, 120, 180];

export function RequestTrace() {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState(3);
  const s = spans[selected];

  return (
    <figure className="relative overflow-hidden rounded-xl border border-line bg-surface/70 shadow-[0_1px_0_0_var(--line)_inset] backdrop-blur-sm">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <p className="text-sm font-medium">Checkout request, traced</p>
        <p className="font-mono text-[11px] text-faint">{TOTAL}ms total</p>
      </div>

      {/* time axis */}
      <div className="grid grid-cols-[8.5rem_1fr] gap-3 px-4 pt-3 sm:grid-cols-[10.5rem_1fr] sm:px-5" aria-hidden>
        <span />
        <div className="relative h-4 font-mono text-[10px] text-faint">
          {ticks.map((t) => (
            <span
              key={t}
              className="absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full"
              style={{ left: `${(t / TOTAL) * 100}%` }}
            >
              {t}ms
            </span>
          ))}
        </div>
      </div>

      <ol className="px-2 pb-2 sm:px-3" aria-label="Spans in the request">
        {spans.map((span, i) => {
          const isSel = i === selected;
          return (
            <li key={i}>
              <button
                type="button"
                onMouseEnter={() => setSelected(i)}
                onFocus={() => setSelected(i)}
                onClick={() => setSelected(i)}
                aria-pressed={isSel}
                className={`grid w-full grid-cols-[8.5rem_1fr] items-center gap-3 rounded-md px-2 py-[5px] text-left transition-colors sm:grid-cols-[10.5rem_1fr] ${
                  isSel ? "bg-raised" : "hover:bg-raised/60"
                }`}
              >
                <span
                  className="truncate font-mono text-[11px] leading-5"
                  style={{ paddingLeft: `${span.depth * 0.6}rem` }}
                >
                  <span className={isSel ? "text-text" : "text-muted"}>{span.op}</span>
                </span>
                <span className="relative block h-5">
                  <span
                    className="absolute inset-y-[9px] left-0 right-0 border-t border-dashed border-line"
                    aria-hidden
                  />
                  <motion.span
                    className={`absolute top-1/2 h-2 -translate-y-1/2 rounded-[3px] ${kindColor[span.kind]}`}
                    style={{
                      left: `${(span.start / TOTAL) * 100}%`,
                      width: `${Math.max((span.duration / TOTAL) * 100, 1.2)}%`,
                      transformOrigin: "left center",
                    }}
                    initial={reduce ? false : { scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: isSel ? 1 : 0.82 }}
                    transition={{
                      scaleX: { duration: 0.5, delay: 0.35 + span.start / 260, ease: [0.2, 0.7, 0.2, 1] },
                      opacity: { duration: 0.2 },
                    }}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <figcaption className="border-t border-line px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-mono text-xs" aria-live="polite">
            <span className="text-faint">{s.service}</span>
            <span className="text-faint"> / </span>
            <span className="text-text">{s.op}</span>
            <span className="text-faint"> {s.duration}ms</span>
          </p>
          <ul className="flex gap-3 text-[11px] text-faint">
            {legend.map((l) => (
              <li key={l.kind} className="flex items-center gap-1.5">
                <span className={`size-1.5 rounded-full ${kindColor[l.kind]}`} aria-hidden />
                {l.label}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-faint">
          Illustrative timings for one checkout in myKart. Hover a span to inspect it.
        </p>
      </figcaption>
    </figure>
  );
}
