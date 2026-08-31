# TIX — Tanzania Internet eXchange website

Next.js 14 (App Router) + TypeScript + Tailwind CSS. Fully static content —
no CMS, no database. All editable content lives in plain TypeScript files
under `/content`.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

Build for production:

```bash
npm run build
npm run start
```

## How the site is organized

```
app/                     Routes (one folder per page)
  page.tsx                 Home            /
  about/page.tsx            About            /about
  network/page.tsx          Network/Stats    /network
  content-delivery/page.tsx CDN Partners     /content-delivery
  contact/page.tsx          Become a Peer    /contact
  layout.tsx               Root layout: fonts, Navbar, Footer, JSON-LD
  sitemap.ts / robots.ts   Auto-generated SEO files

components/
  layout/                 Navbar, Footer
  ui/                     Shared primitives: Button, SectionHeading, PeeringForm
  home/ about/ network/ cdn/   Page-specific sections

content/                  ← EDIT CONTENT HERE, not in components
  site.ts                 Nav links, footer links, org info
  stats.ts                Home page stat tiles
  partners.ts             Peers, projects, CDN partners, partner categories
  timeline.ts             History timeline, achievements, network services
  ixps.ts                 IXP locations across Tanzania
  cdn.ts                  CDN benefits copy

lib/seo.ts                Per-page metadata + Organization JSON-LD builder
```

## Updating content

Everything a non-developer would want to change — peer names, stats,
partner logos/names, timeline events, IXP locations — lives in `/content`
as plain arrays/objects. Edit the relevant file, save, and the page
updates. No touching component code required for text/data changes.

Example — adding a new peer:

```ts
// content/partners.ts
export const connectedPeers: Peer[] = [
  { name: "Simbanet" },
  { name: "Your New Peer" }, // add here
  ...
];
```

## SEO

- Each page sets its own `<title>`, description, keywords, canonical URL
  and Open Graph tags via `lib/seo.ts` → `buildMetadata()`.
- `app/sitemap.ts` and `app/robots.ts` are generated automatically —
  add new routes to the `routes` array in `sitemap.ts` if you add pages.
- Organization JSON-LD is injected once in the root layout for rich
  search results.
- Pages are statically generated at build time (no client data fetching
  needed), which is ideal for both SEO and speed.

## Design tokens

Brand colors, gradients and border radius live in `tailwind.config.ts`
under `theme.extend`. Adjust `brand.blue`, `brand.green`, `navy.*` etc.
to match exact Figma values once dev-mode access is available — this
build was matched visually from screenshots.

## Known placeholders (swap when assets are available)

- Tanzania map graphic (Home hero) — simplified SVG silhouette
- IXP network map (Network page) — illustrative SVG, not geographically accurate
- Partner/peer logos — currently text pills; swap for real logo images in
  `/public/images` and update the relevant component to render `<Image>`
- `/public/images/og-cover.jpg` — referenced in SEO metadata, not yet added
- Contact form — UI only, not wired to a backend/email service yet
