# vyompant.github.io

Personal portfolio of Vyom Pant, built with Next.js (static export), TypeScript, Tailwind CSS, Motion and Lucide icons. It's a fully static site: no backend, no paid APIs, no environment secrets.

Live at **https://vyompant.github.io** once GitHub Pages is enabled (see [Deployment](#deployment)).

## Local development

Requirements: Node.js 20.9+ (22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # static site written to ./out
npx serve out      # preview the production build
```

## Editing content

Everything you'd want to change lives in **`src/content/site.ts`**:

| What | Where in `site.ts` |
| --- | --- |
| Name, title, headline, intro, availability status | `site` |
| Email, GitHub, LinkedIn | `site.social` |
| About text and the small facts list | `about`, `aboutFacts` |
| Jobs and education | `experience`, `education` |
| Projects | `projects` |
| Skills | `skills` |
| Engineering interests | `interests` |
| Articles | `articles` |
| Top navigation | `nav` |

Links left as `""` are treated as "not set yet" and are hidden rather than rendered as broken links. **LinkedIn is currently empty**: paste your profile URL into `site.social.linkedin` and it appears in the hero and contact sections.

### Adding a project

Append an object to `projects`:

```ts
{
  slug: "my-project",
  title: "My Project",
  status: "In progress",                // "Side project" | "In progress" | "Work in progress" | "Exploration" | "Experiments"
  summary: "One or two sentences.",
  tech: ["Kotlin", "Kafka"],
  links: { repo: "https://github.com/…", demo: "", docs: "" },
  media: { kind: "image", src: "/projects/my-project.png", alt: "Screenshot of …" }, // optional
}
```

Put screenshots or architecture diagrams in `public/projects/`. Cards with `featured: true` are large and solid. All others get a dashed card, so early-stage work is visibly marked as such. The Jarvis repository link is the single `JARVIS_REPO_URL` constant just above `projects`.

### Publishing an article

Change its `status` to `"Published"` and add an `href`. Drafts and planned articles are shown without links.

### Résumé

The download buttons point to **`public/resume.pdf`**. To update it, replace that file with your latest PDF (keep the name, or change `site.resume`). Set `site.resume` to `""` to hide the buttons.

> The current `resume.pdf` was generated from a photo of your résumé (phone number removed), so its text isn't selectable. Replace it with an exported PDF when you can.

### Theme and design tokens

Colours live as CSS variables at the top of `src/app/globals.css` (dark by default, `html.light` for light). The hero trace and the myKart diagram are in `src/components/RequestTrace.tsx` and `src/components/MyKartDiagram.tsx`.

## Deployment

### GitHub Pages (configured)

`.github/workflows/deploy.yml` builds the site and publishes `./out` on every push to `main`.

One-time setup:

1. **Settings → General → Danger zone → Change visibility → Public.** (Pages on private repos requires a paid plan.)
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. **Actions → Deploy to GitHub Pages → Run workflow** (or push any commit).

The site is served at `https://vyompant.github.io`. A custom 404 page is included as `404.html`.

**Serving from a sub-path** (e.g. if you rename the repo to `portfolio`, giving `https://vyompant.github.io/portfolio`): set `NEXT_PUBLIC_BASE_PATH: "/portfolio"` in the workflow and update `site.url` in `site.ts` to the full URL.

**Custom domain:** add a `public/CNAME` file containing the domain, configure DNS as described in GitHub's Pages docs, and update `site.url`.

### Vercel (alternative)

Import the repository at vercel.com/new. Vercel detects Next.js automatically; no environment variables are needed. Update `site.url` to the Vercel URL so Open Graph tags are correct.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | No | URL prefix when the site isn't served from the domain root. |

## Project structure

```
src/
  app/            layout, page, 404, icon, OG image (og.png), robots, sitemap
  components/     one component per section, plus header, footer, theme toggle
  content/site.ts all editable content
  lib/paths.ts    base-path helper for public assets
public/           resume.pdf, project images
```
