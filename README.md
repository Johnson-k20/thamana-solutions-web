# Thamana Solutions — Website

The independent company website for Thamana Solutions.

## Current direction

**Visual direction:** Refined Technical Minimalism / Editorial Technical.  
**Implementation branch:** `feat/refined-technical-minimalism`.

The website has two distinct pillars:

1. **Services** — scoped technology work businesses can engage Thamana to deliver.
2. **Products** — original software initiatives Thamana is independently developing.

The commercial proposition leads the homepage. Products have a separate portfolio and routes. Product maturity is stated honestly; concepts and prototypes are not presented as released products.

The founder-supplied Thamana brand identity presentation is the visual source of truth. The previous website and unfinished HTML prototype are references only. Read [the website design direction](docs/planning/DESIGN_DIRECTION.md) before making visual changes.

## Technology

- Astro 7 and TypeScript.
- Static site generation: public routes are pre-rendered into HTML.
- Minimal browser JavaScript; no frontend framework for static content.
- No application server or database required to serve the marketing website.
- Build output: `dist/`.

Static output supports SEO, performance, operational simplicity and conventional web hosting. Separate product applications, APIs and databases remain independent systems.

## Local development

Requirements: Node.js 22.23.4 or later and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Set `PUBLIC_SITE_URL` to the confirmed canonical production HTTPS origin before a production build. Without it, pages are marked noindex and the generated robots file blocks crawling.

```bash
npm run build
npm run preview
```

## Repository map

```text
src/
  components/       Shared interface components and SEO metadata
  config/           Brand, site and navigation configuration
  data/             Structured service, product, sector and team content
  layouts/          Shared document/page shell
  pages/            Public routes; route files map to URLs
  styles/           Design tokens and global styles
public/
  brand/            Approved logo and brand assets
  images/           Optimised public images
scripts/             Build-time sitemap and robots generation
docs/
  architecture/      Code and route architecture
  deployment/        Hosting and release procedures
  seo/               Search strategy and technical SEO
  planning/          Company, service, product and design source-of-truth documents
.github/workflows/   Automated build verification
```

## Public route map

- `/` — Home
- `/services/` — Services overview
- `/services/digital-experiences/`
- `/services/business-automation/`
- `/services/software-systems-integration/`
- `/services/technical-support-consultation/`
- `/sectors/` — Sector overview
- `/sectors/retail-wholesale-distribution/`
- `/sectors/agriculture-agribusiness/`
- `/sectors/professional-business-services/`
- `/products/` — Original product portfolio
- `/products/unfettered/`
- `/products/unfettered/creative/`
- `/products/unfettered/kenya/`
- `/products/uelewa/`
- `/products/echoes/`
- `/products/mkulima/`
- `/products/thamana-pos/`
- `/about/`
- `/contact/`

## Hosting and launch gates

The intended initial deployment is a static build on a compatible HostAfrica plan. Upload the contents of `dist/` to the configured document root; confirm the exact path in the hosting control panel. Node.js is needed to build the site, not to serve generated static files.

Before launch:
- Confirm the production domain and set `PUBLIC_SITE_URL`.
- Obtain approved original logo, favicon and social-sharing assets.
- Confirm public contact details and service geography.
- Configure and test the contact-form receiver before enabling submissions.
- Verify the featured website demonstration's URL, source assets, ownership and public-display permissions.
- Review product maturity labels and public claims with their owners.
- Complete the release checklist in `docs/deployment/RELEASE_CHECKLIST.md`.

## Scope boundary

This repository contains the Thamana company marketing website. It is not the runtime or backend for Thamana's independent products. Product applications, databases and APIs remain separately deployable systems.
