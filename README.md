# Pavithra P — Personal Branding & Corporate Portfolio

A static, frontend-only editorial portfolio website for **Pavithra P** — Company Secretary, LLB, Independent Director, Government Certified POSH Trainer, Master Practitioner of Neuro-Linguistic Programming (NLP), and Founder of **Accrescent Managed Services Private Limited**.

## Technology Stack

- **Next.js (App Router)** configured with `output: "export"` for 100% static HTML/CSS/JS output (`out/`)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (subtle scroll reveals & animated impact counters with reduced-motion support)
- **Lucide React**
- **Local Content Source:** `src/data/portfolio-data.ts` and `public/images/` (no backend, database, or environment variables required)

## Key Pages & Features

- `/` — Editorial Homepage with hero portrait, institutional associations, animated reported impact stats, three practice verticals, featured engagements, awards & speaking spotlights, client acknowledgement, insights, and gallery preview
- `/about` & `/profile-sheet` — Full executive biography, credentials, philosophy, interactive career timeline, and printable PDF profile sheet
- `/expertise` & `/expertise/[slug]` — POSH & Workplace Safety, Corporate Training & NLP, and Corporate Governance & Compliance
- `/appointments` — External POSH Committee appointments and Board/Advisory roles
- `/portfolio` & `/portfolio/[slug]` — Filterable & searchable engagement archive with 18 dedicated dossier pages and multi-photo lightboxes
- `/speaking` — Keynotes, panel moderation, summits, and speaker enquiry links
- `/awards` — Verified certificates (redacted for security), Saadhak 2023 Award, and media features
- `/insights` & `/insights/[slug]` — Knowledge hub with compliance briefings, SME funding guide, and non-confidential case studies
- `/gallery` — Responsive masonry photography gallery with category filters and keyboard-navigable lightbox
- `/contact` — Direct WhatsApp and email-app enquiry composer with POSH confidentiality notice

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. No `.env.local` file or database connection is required.

## Static Production Build

```bash
npm run lint
npm run build
```

Running `npm run build` generates the complete static site in `out/`.

To preview the exported `out/` folder locally:

```bash
npx serve out
```

## Optional Environment Variables

No environment variables are required to develop or build the site. If you wish to customize canonical URLs or analytics at build time, you may optionally set:

- `NEXT_PUBLIC_SITE_URL` — Canonical URL for `sitemap.xml`, `robots.txt`, Open Graph, and JSON-LD (defaults to `https://pavithrap.in`)
- `NEXT_PUBLIC_GA_ID` — Google Analytics 4 measurement ID
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console verification token

## Deploying to Vercel

1. Push the repository to GitHub/GitLab.
2. Import the project in **Vercel** using the default **Next.js** framework preset (or serve `out/` directly as a static output).
3. Deploy — zero database or backend configuration is needed.
