/**
 * ─────────────────────────────────────────────────────────────
 *  All site content lives in this one file.
 *  Edit text, links, roles, projects, skills and articles here;
 *  the components read from it and need no changes.
 *
 *  Links left as "" are treated as "not set yet": the UI hides
 *  them (or shows a quiet "not public yet" note) instead of
 *  rendering a broken link.
 * ─────────────────────────────────────────────────────────────
 */

import type { LucideIcon } from "lucide-react";
import { Boxes, Bot, Cloud, Code2, Database, Layers, Network, Server, Sparkles, Workflow } from "lucide-react";

/* ───────────── Types ───────────── */

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  team?: string;
  start: string; // free text, e.g. "Jul 2024"
  end: string; // "Present" for the current role
  context?: string;
  highlights: string[];
};

export type Company = {
  name: string;
  location: string;
  url?: string;
  roles: Role[]; // newest first
};

export type ProjectStatus = "Side project" | "In progress" | "Work in progress" | "Exploration" | "Experiments";

export type Project = {
  slug: string;
  title: string;
  status: ProjectStatus;
  /** Optional one-line emphasis shown above the summary (featured cards only). */
  lead?: string;
  summary: string;
  details?: string[];
  tech: string[];
  links: {
    repo?: string; // "" = not public yet
    demo?: string;
    docs?: string;
  };
  /** "mykart-architecture" / "jarvis-flow" render the built-in diagrams; or point to an image in /public. */
  media?: { kind: "diagram"; id: "mykart-architecture" | "jarvis-flow" } | { kind: "image"; src: string; alt: string };
  featured?: boolean;
};

export type SkillGroup = { name: string; icon: LucideIcon; items: string[] };

export type Interest = { title: string; icon: LucideIcon; note: string };

export type ArticleStatus = "Draft" | "Planned" | "Published";

export type Article = {
  title: string;
  summary: string;
  status: ArticleStatus;
  href?: string; // only used once status is "Published"
  tags: string[];
};

/* ───────────── Personal info ───────────── */

export const site = {
  name: "Vyom Pant",
  title: "Senior Software Engineer | Backend Engineering | Distributed Systems | AI Engineering",
  shortTitle: "Backend & distributed systems engineer",
  location: "Bangalore, India",
  url: "https://vyompant.github.io",

  headline: "Building scalable systems and intelligent software.",
  intro:
    "I’m a software engineer interested in building reliable distributed systems, scalable backend platforms and AI-powered software. I enjoy solving complex engineering problems and exploring how technology can make software development fundamentally better.",

  /** Small status pill in the hero. Set `show: false` to hide it. */
  availability: {
    show: true,
    label: "Open to new opportunities",
  },

  /** Put your PDF at public/resume.pdf (or change the path). Set "" to hide the button. */
  resume: "/resume.pdf",

  social: {
    email: "vyompant14@gmail.com",
    github: "https://github.com/VyomPant",
    linkedin: "", // TODO: paste your LinkedIn profile URL, e.g. https://www.linkedin.com/in/<handle>
  },
} as const;

/* ───────────── About ───────────── */

export const about: string[] = [
  "I’ve spent about four years at Navi building backend systems for fintech products, first on the core lending platform and now on the ads platform that runs inside the Navi app.",
  "Most of that work has been in the parts of a system people only notice when they go wrong: loan ledgers that have to be exactly right, repayment flows that have to stay fast, and services that keep serving under heavy traffic. I write mostly Java and Kotlin with Spring Boot, lean on reactive programming where it pays off, and care a lot about consistency, observability and clean failure modes.",
  "Alongside product work I’ve been drawn towards the platform side: Kubernetes, Terraform, Helm and the monitoring that tells you what a system is actually doing. Lately I’m spending my own time on AI-native engineering, building with LLMs and coding agents to see how far they can change the way software gets written and reviewed.",
];

export const aboutFacts: { label: string; value: string }[] = [
  { label: "Experience", value: "~4 years, fintech" },
  { label: "Based in", value: "Bangalore, India" },
  { label: "Education", value: "B.Tech, Computer Science" },
  { label: "Works mostly in", value: "Java, Kotlin, Spring" },
];

/* ───────────── Experience ───────────── */

export const experience: Company[] = [
  {
    name: "Navi",
    location: "Bengaluru, India",
    url: "https://navi.com",
    roles: [
      {
        title: "Software Development Engineer II",
        team: "Ads Platform",
        start: "Jul 2024",
        end: "Present",
        context: "AdTech platform inside the Navi app, a large consumer payments app.",
        highlights: [
          "Designed and launched a low-latency click server for real-time click attribution, powering CPC billing at 10M+ clicks a day.",
          "Led performance work on the ad-serving service (200k RPM): 2× throughput, sub-90ms P99 and a 66% cut in compute cost through reactive refactoring, GC tuning, caching and HPA tuning.",
          "Built the ad ranking module for a modular ad-serving platform with pluggable ranking strategies, plus a real-time fallback ranker to absorb ML latency.",
          "Built a Spark + Airflow ETL pipeline over 1TB+ of weekly data to generate targeting features, raising coverage from 43% to 80% of daily active users.",
          "Reduced Redis cost by 65% through a data model redesign, and S3 storage cost by ~57% for clickstream tables.",
          "Added dashboards and alerts for CTR, fill rate and viewability; mentored two junior engineers and ran 10+ technical interviews.",
        ],
      },
      {
        title: "Software Development Engineer I",
        team: "Core Banking Platform",
        start: "Oct 2022",
        end: "Jun 2024",
        context: "Core lending platform for Navi Finserv: loan management and loan account services.",
        highlights: [
          "Scaled the ledger roll-up job to 100M+ transactions a day under strong-consistency, financial-grade correctness constraints.",
          "Cut repayment-flow P99 latency from 600ms to 200ms with leaner entities, query optimisation and outbox-based event publishing.",
          "Built the Balance Transfer system for mid-lifecycle loan migration to co-lending partners, which enabled Navi’s co-lending go-live.",
          "Delivered sub-user mandate registration for co-lenders and loan sell-off workflows covering 200k+ loans.",
          "Introduced RBAC for the loan servicing portal using custom Spring Boot annotations (AOP).",
          "Led a Sev-0 incident on call: found the root cause, contained the blast radius and wrote the RCA.",
        ],
      },
    ],
  },
  {
    name: "HashedIn by Deloitte",
    location: "Bengaluru, India",
    roles: [
      {
        title: "Software Development Engineer Intern",
        start: "Mar 2022",
        end: "Oct 2022",
        highlights: [
          "Built a reusable Selenium UI automation framework (Page Object Model) that cut manual release verification effort by 90%.",
        ],
      },
    ],
  },
];

export const education = {
  school: "Birla Institute of Applied Sciences, Bhimtal",
  degree: "B.Tech, Computer Science and Engineering",
  years: "2018 – 2022",
};

/* ───────────── Projects ───────────── */

/** Set this to the Jarvis GitHub repository URL. While empty, the card shows "Code will be linked here once it's public." */
export const JARVIS_REPO_URL = "";

export const projects: Project[] = [
  {
    slug: "mykart",
    title: "myKart",
    status: "Side project",
    featured: true,
    summary:
      "An event-driven marketplace backend. Sellers list products, buyers place orders, and seller payouts are disbursed automatically once an order is fulfilled.",
    details: [
      "Eight Spring Boot services behind a gateway with stateless JWT validation and Redis rate limiting.",
      "Kafka messaging with saga orchestration, the transactional outbox pattern and idempotent payment processing.",
      "Built almost entirely with Claude Code, using custom agents, hooks and skills as an AI-native workflow.",
      "Next: Jarvis, an orchestrator for the agent workflows used to build it.",
    ],
    tech: ["Java 21", "Kotlin", "Spring Boot", "Kafka", "PostgreSQL", "MongoDB", "Redis", "Docker"],
    links: {
      repo: "https://github.com/VyomPant/myKart",
      demo: "", // TODO: add a live demo URL if you deploy one
      docs: "",
    },
    media: { kind: "diagram", id: "mykart-architecture" },
    // To use a screenshot instead: { kind: "image", src: "/projects/mykart.png", alt: "…" }
  },
  {
    slug: "jarvis",
    title: "Jarvis",
    status: "In progress",
    featured: true,
    lead: "Delegate the ticket, not your keys.",
    summary:
      "AI coding agents are fast, but you can't hand one your repo, your network and push rights. Jarvis runs Claude Code inside a state machine, a sandbox and an approval gate: you describe the change, approve the exact plan, and get back a tested diff. It can't push, merge or touch a credential.",
    details: [
      "A deterministic workflow around a probabilistic agent: persisted state machine and step journal.",
      "Human approval bound to the SHA-256 of the plan; the agent can't push, merge or read credentials.",
      "Tests run in a Docker container with no network; per-run sandbox and path guard on a managed clone.",
    ],
    tech: ["Kotlin", "Spring Boot", "AI agents", "Agent orchestration", "Docker"],
    links: { repo: JARVIS_REPO_URL },
    media: { kind: "diagram", id: "jarvis-flow" },
  },
  {
    slug: "distributed-systems-playground",
    title: "Distributed Systems Playground",
    status: "Experiments",
    summary:
      "A collection of small experiments around distributed systems: messaging, caching, concurrency and system design trade-offs.",
    tech: ["Kafka", "Redis", "Concurrency", "System design"],
    links: { repo: "", docs: "" }, // TODO: add once public
  },
];

/* ───────────── Skills ───────────── */

export const skills: SkillGroup[] = [
  {
    name: "Backend engineering",
    icon: Server,
    items: [
      "Spring Boot",
      "Spring WebFlux",
      "Project Reactor",
      "Kotlin Coroutines",
      "REST APIs",
      "Microservices",
      "Event-driven architecture",
      "Saga orchestration",
      "Transactional outbox",
    ],
  },
  {
    name: "Databases and messaging",
    icon: Database,
    items: ["PostgreSQL", "Redis", "Kafka", "ScyllaDB", "MongoDB", "S3"],
  },
  {
    name: "Cloud and infrastructure",
    icon: Cloud,
    items: ["AWS", "OCI", "Kubernetes", "Docker", "Terraform", "Helm", "Prometheus", "Grafana", "OpenTelemetry"],
  },
  {
    name: "AI and agentic systems",
    icon: Bot,
    items: [
      "LLM APIs",
      "RAG",
      "Vector databases",
      "pgvector",
      "AI agents",
      "MCP",
      "Agent orchestration",
      "Claude Code",
      "AI-assisted development workflows",
    ],
  },
  {
    name: "Programming languages",
    icon: Code2,
    items: ["Java", "Kotlin", "Python", "Go", "SQL"],
  },
];

/* ───────────── Engineering interests ───────────── */

export const interests: Interest[] = [
  {
    title: "Distributed systems and scalability",
    icon: Network,
    note: "What changes when one process becomes many: ordering, retries, partial failure, and the guarantees you can still keep.",
  },
  {
    title: "Database internals and data modelling",
    icon: Layers,
    note: "How storage engines, indexes and data models shape what a system can do cheaply. Most of my biggest wins have started with the data model.",
  },
  {
    title: "System design",
    icon: Boxes,
    note: "Choosing the simplest design that will survive the next order of magnitude, and being honest about the trade-offs it makes.",
  },
  {
    title: "Cloud infrastructure",
    icon: Cloud,
    note: "The platform underneath the services: Kubernetes, infrastructure as code, and observability you can trust at 3am.",
  },
  {
    title: "AI agents and autonomous coding",
    icon: Sparkles,
    note: "How far coding agents can go when they’re given good tools, tight feedback loops and real engineering context.",
  },
  {
    title: "Developer productivity and platforms",
    icon: Workflow,
    note: "Internal tools, paved roads and workflows that make the right thing the easy thing for every engineer on a team.",
  },
];

/* ───────────── Writing ───────────── */

export const articles: Article[] = [
  {
    title: "Designing scalable backend systems",
    summary:
      "Notes on the decisions that matter most when a service has to grow: data model, boundaries, backpressure.",
    status: "Draft",
    tags: ["Backend", "System design"],
  },
  {
    title: "Reactive programming vs Kotlin Coroutines",
    summary:
      "Project Reactor and coroutines side by side: readability, error handling and performance in real services.",
    status: "Draft",
    tags: ["Kotlin", "Concurrency"],
  },
  {
    title: "Building AI-native engineering workflows",
    summary: "What I’ve learned building software with coding agents, custom hooks and skills.",
    status: "Planned",
    tags: ["AI", "Developer productivity"],
  },
  {
    title: "Understanding distributed systems",
    summary: "A practical tour of consistency, consensus and failure, grounded in systems I’ve worked on.",
    status: "Planned",
    tags: ["Distributed systems"],
  },
];

/* ───────────── Navigation ───────────── */

export const nav: Link[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];
