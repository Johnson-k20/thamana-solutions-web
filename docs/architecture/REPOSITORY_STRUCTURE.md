# Website Repository Architecture

## Architectural decision

The Thamana company website is a static-first, multi-page marketing site built with Astro and TypeScript. Astro pre-renders routes into HTML during the build. Browser JavaScript is added only when a defined interaction requires it.

This supports crawlable page-specific HTML, fast initial rendering, low client-side JavaScript, simple static hosting and clear boundaries between content and infrastructure.

## Top-level boundaries

| Area | Responsibility | Location |
|---|---|---|
| Public routes | Visitor-intent pages and search landing pages | `src/pages/` |
| Shared UI | Header, footer, cards, page introductions and metadata | `src/components/` |
| Page shell | Shared document structure and global assets | `src/layouts/` |
| Brand/site configuration | Identity, canonical origin and navigation | `src/config/` |
| Structured content | Service, product and sector records | `src/data/` |
| Styling | Tokens, layout primitives and responsive rules | `src/styles/` |
| Public assets | Approved logo, icons and optimised images | `public/` |
| Build utilities | Sitemap and robots generation | `scripts/` |
| Deployment/SEO decisions | Hosting, release and search policy | `docs/` |

## Route architecture

Core: `/`, `/services/`, `/sectors/`, `/products/`, `/about/`, `/contact/`.

Service detail:
- `/services/digital-experiences/`
- `/services/business-automation/`
- `/services/software-systems-integration/`
- `/services/technical-support-consultation/`

Sector pages:
- `/sectors/retail-wholesale-distribution/`
- `/sectors/agriculture-agribusiness/`
- `/sectors/professional-business-services/`

Product pages:
- `/products/unfettered/`
- `/products/unfettered/creative/`
- `/products/unfettered/kenya/`
- `/products/uelewa/`
- `/products/echoes/`
- `/products/mkulima/`
- `/products/thamana-pos/`

Use lowercase descriptive slugs and trailing slashes. Each route needs unique metadata, one primary H1 and useful internal links. Sector pages must answer distinct user intent; do not generate near-identical city pages for keyword coverage.

## Rendering and interaction policy

- Prefer native HTML links, forms and controls.
- Do not add React or another client framework for static content.
- Add client JavaScript only for a defined interaction.
- No secrets in browser code. Public endpoints must validate requests on the receiving service.
- Keep the marketing site separate from product applications, databases and authentication systems.
