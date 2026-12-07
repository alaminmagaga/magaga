# Alamin Musa Magaga — personal research portfolio

Source for the personal website of **Alamin Musa Magaga**, ML Engineer, Applied AI Researcher and Civic Technologist.

The 2026 redesign replaces the 2023 Bootstrap/jQuery template. It keeps the same hosting (Netlify) and the same contact-form service (Netlify Forms). The site is now generated from content files, so each fact is written once and reused everywhere.

- **Framework:** [Astro 7](https://astro.build), static output. Each page is plain HTML and CSS. About 2.5 KB of JavaScript in total covers the menus, filters, lightbox and form.
- **Content:** Markdown (research, projects, blog) and JSON (profile, experience, skills, talks, teaching, awards, resources)
- **Hosting:** Netlify (static files + one serverless function for the contact form)
- **Fonts:** Plus Jakarta Sans (headings) and Inter (body), self-hosted via Fontsource
- **Icons:** Lucide (outline icons), Simple Icons (technology and platform logos), inlined at build time
- **Illustrations:** original hand-drawn SVGs in `src/illustrations/` and `src/lib/visuals.ts`

---

## Run it locally

Requires **Node.js 22.12 or newer**.

```bash
npm install
npm run dev        # http://localhost:4321 with live reload (draft posts are shown)
npm run build      # production build into dist/
npm run preview    # serve the production build
npm test           # unit tests for the contact-form function
npm run check:links  # after a build: verifies every internal link and asset
```

## Deploy (Netlify)

`netlify.toml` already holds the settings: build command `npm run build`, publish directory `dist`, functions in `netlify/functions`, Node 22.

1. Push this branch and merge it into the branch Netlify deploys from. If you are creating a new Netlify site, connect the repository and Netlify picks up `netlify.toml` automatically.
2. **If the old site used a custom publish directory** (the 2023 site lived in the `magaga/` folder), open *Site configuration → Build & deploy* and clear any publish-directory override. `netlify.toml` sets `dist`.
3. **Forms:** under *Forms*, keep form detection enabled. The `contact` form is detected from the built HTML. Add an email notification under *Forms → Form notifications* so messages reach your inbox.
4. **Domain:** canonical URLs, the sitemap and social previews use Netlify's automatic `URL` variable. To force a different domain, set `SITE_URL` (for example `https://www.example.com`) under *Environment variables*.
5. Old URLs (`/project.html`, `/biomass.html`, `/gender.html`, `/event.html`) redirect permanently to their new pages.

No API keys or secrets are required.

### Contact form: how it works

`src/pages/contact/index.astro` → `netlify/functions/contact/contact.mjs` → Netlify Forms.

- **Browser:** field validation with clear error messages, a hidden honeypot field and a start timestamp.
- **Server (function):** re-validates every field, strips HTML and control characters, rejects link-stuffed messages, silently drops honeypot and too-fast submissions, rate-limits each IP to 5 messages per 10 minutes, then relays the clean message to Netlify Forms.
- **Without JavaScript**, the form still posts straight to Netlify Forms, which applies its own spam filtering.

The rate limiter is held in memory, so it applies per running function instance. Netlify's form spam filter is the second line of defence.

---

## Project structure

```
├── astro.config.mjs        site URL, sitemap, Markdown (maths, heading ids), code highlighting
├── netlify.toml            build, functions, redirects, security headers
├── netlify/functions/contact/
│   ├── contact.mjs         contact-form endpoint
│   └── validate.mjs        validation, sanitisation, rate limiter (unit tested)
├── public/                 favicon, Open Graph image, CV folder
├── scripts/check-links.mjs internal link checker
├── tests/
│   ├── contact.test.mjs    unit tests (npm test)
│   └── e2e/                browser tests: functional.py, a11y.py (optional, Python + Playwright)
└── src/
    ├── content.config.ts   schemas for research, projects, blog
    ├── content/
    │   ├── research/*.md   one file per study  → /research/<file-name>/
    │   ├── projects/*.md   one file per project → /projects/<file-name>/
    │   └── blog/*.md       one file per article → /blog/<file-name>/
    ├── data/               site.json, home.json, experience.json, skills.json,
    │                       speaking.json, teaching.json, awards.json, resources.json
    ├── assets/photos/      photographs (optimised to AVIF/WebP at build time)
    ├── assets/legacy/      screenshots of earlier projects
    ├── illustrations/      hero, about and contact SVG scenes
    ├── components/         Header, Footer, cards, timeline, process, gallery, filters…
    ├── layouts/BaseLayout.astro   <head>, SEO, structured data, header/footer
    ├── lib/                icons, content helpers, photos, GitHub fetch, vignettes
    ├── pages/              routes (see below)
    └── styles/global.css   design tokens and shared styles
```

### Routes

| Route | Content |
| --- | --- |
| `/` | Hero, highlights, about, research areas, skills, selected research, findings, projects, experience, process, speaking, teaching, recognition |
| `/about` | Full biography, roles, values, process |
| `/research`, `/research/[slug]` | Filterable, searchable portfolio and detail pages |
| `/projects`, `/projects/[slug]` | Filterable projects (current and earlier work) and detail pages |
| `/experience` | Grouped timeline: current, previous, teaching, earlier |
| `/skills` | Core tools and expertise by area |
| `/speaking` | Engagements by year and photo gallery |
| `/teaching` | Programmes, community training and galleries |
| `/awards` | Grants, affiliations, ambassador roles |
| `/blog`, `/blog/[slug]` | Research Notes & Insights (search, categories, table of contents, maths, code) |
| `/resources` | GitHub repositories (fetched at build time, with fallback), briefs, profiles |
| `/contact` | Contact form; `/contact/thanks` after a no-JavaScript submission |
| `/404` | Custom not-found page |
| `/sitemap-index.xml`, `/robots.txt`, `/rss.xml` | Generated automatically |

---

## Updating content

Each piece of information lives in one place. Leaving an optional field out hides it on the site, so you never need to type a placeholder.

### Personal details, links and CV — `src/data/site.json`
- Email, location, titles and social profile URLs. An empty string (`""`) hides that link everywhere. **LinkedIn is empty until you add the URL.**
- **CV:** save the PDF as `public/cv/Alamin-Musa-Magaga-CV.pdf`. Every "Request CV" button then becomes "Download CV" on the next build.

### Research — `src/content/research/<slug>.md`
Copy an existing file and edit the front matter. Main fields:

```yaml
title: "…"
summary: "One or two sentences for cards and search results."
categories: ["Climate", "Machine Learning"]   # filter buttons: Climate, Public Health, Geospatial,
                                              # Machine Learning, Civic Technology, AI Infrastructure
labels: ["GeoAI", "Remote Sensing"]           # shown above the title
tags: ["Python", "XGBoost"]                   # methods and tools
status: "Manuscript under review"             # be exact; never "Published" unless it is
statusKind: "review"                          # review | presented | supported | listed | published | ongoing
featured: true                                # show on the homepage (three at most)
order: 1
visual: "geoai"                               # card illustration until real figures exist
abstract: "…"
motivation: "…"
dataset: "…"
methodology: "…"
keyFindings: ["…"]
numbers: [{ value: "0.765", label: "ROC-AUC" }]
authors: ["A. M. Magaga", "…"]
venue: "Journal name"
figures:                                      # real charts/maps; replace the illustration
  - { src: "../../assets/research/figure.png", alt: "What the figure shows", caption: "…" }
links: { paper: "…", repo: "…", slides: "…", poster: "…", scholar: "…" }
presentations: [{ event: "…", date: "…" }]
citation: "Plain-text citation (shown with a Copy button)"
published: true                               # only when actually published
bibtex: "@article{…}"                         # with published: true → BibTeX copy + .bib download
```

Published entries also get `ScholarlyArticle` structured data.

### Projects — `src/content/projects/<slug>.md`
Fields include `title`, `tagline`, `summary`, `categories` (Civic Tech, Health, Climate & Energy, Agriculture, Mining, Speech & Language), `tags`, `status`, `role`, `organisation`, `featured`, `era` (`current` or `earlier`), `links` (`live`, `repo`), and the detail sections `problem`, `solution`, `users`, `contribution`, `architecture`, `stack`, `process`, `features`, `impact`.

- **Screenshots:** put images in `src/assets/projects/` and set `cover: "../../assets/projects/name.png"` and `coverAlt`. Add more under `screenshots`. Until a cover exists, the card shows an illustrative device mockup labelled "Illustrative mockup" (`mockup.device`: phone, monitor or laptop; `mockup.screen`: chat, dashboard, map, list or voice).

### Experience — `src/data/experience.json`
Each role has `title`, `organisation`, `group` (`current`, `previous`, `teaching`, `earlier`), `icon` (a [Lucide](https://lucide.dev/icons) name), `summary`, optional `start`/`end` and `featured` (homepage). Add dates only when they are confirmed.

### Skills, talks, teaching, awards, resources
- `skills.json`: `icon` is a [Simple Icons](https://simpleicons.org) slug, `lucide:<name>`, or `text:XYZ` for a lettered tile.
- `speaking.json`: add `slides`, `recording` and `photo` (a file name from `src/assets/photos`) when available.
- `teaching.json`: initiatives, community training with photos, and `resources.items` for notebooks and materials (that section appears once it has items).
- `awards.json`: grants, affiliations and ambassador roles.
- `resources.json`: GitHub user, fallback repositories and grouped links.

### Photos
Add JPG/PNG files to `src/assets/photos/` and refer to them by file name without the extension. Astro creates responsive AVIF and WebP versions.

### Blog posts — `src/content/blog/<slug>.md`
Copy `post-template.md`, which demonstrates headings, code, maths, tables and references. Set `draft: false` to publish. Drafts appear in `npm run dev` only, or in a build run with `SHOW_DRAFTS=true`. Categories: Artificial Intelligence, Scientific Research, Climate Informatics, Public Health, Geospatial Intelligence, Civic Technology, Technical Tutorials, Responsible AI.

---

## Design system

Defined in `src/styles/global.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--orange` | `#F97316` | Decoration: underlines, icons, dots, illustrations |
| `--orange-600` | `#EA580C` | Large orange text (name accent, big numbers) |
| `--orange-700` | `#C2410C` | Small orange text and filled buttons |
| `--ink` | `#111111` | Headings and primary text |
| `--text-2` | `#525252` | Body text |
| `--muted` | `#6B6B6B` | Supporting text |
| `--bg-alt` | `#FAF8F5` | Alternate sections and footer |
| `--peach` | `#FFF4E8` | Icon bubbles and card media panels |
| `--border` | `#EAEAEA` | Card borders |

**Why three oranges:** the brand orange `#F97316` has only 2.8:1 contrast on white, below the WCAG AA minimum for text. It is kept for decoration. Text and buttons use deeper shades from the same hue so the site meets AA (white on `#C2410C` is 5.2:1).

The illustrations share one stroke weight (2.6 px), black line art, orange accents, and the same character: short coily hair, glasses, beard and a white T-shirt. To change the skin tone, edit `#8A5A3C` in the SVG files.

## Testing and quality

- `npm test`: 12 unit tests for validation, sanitisation, spam handling, rate limiting and relay.
- `npm run check:links`: every internal link, image and anchor in `dist/`.
- `tests/e2e/functional.py`: 25 browser checks covering filters, search, dropdown keyboard support, active navigation, back-to-top, lightbox, citation copy, contact form (validation, success, server errors), mobile menu, 404 and reduced motion.
- `tests/e2e/a11y.py`: axe-core WCAG 2.2 AA scan of every page at 1440 px and 390 px.

Lighthouse (local production build served with compression, 4 December 2026) scored 100 for performance, accessibility, best practices and SEO on `/`, `/research/`, a research detail page, `/projects/` and `/contact/`, on both mobile and desktop.
