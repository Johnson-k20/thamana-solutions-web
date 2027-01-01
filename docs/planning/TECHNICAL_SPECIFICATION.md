# Thamana Solutions — Technical Specification

**Status:** Initial architecture decision recorded; deployment and operational settings still require confirmation.  
**Purpose:** Define the website's implementation boundaries, rendering strategy, hosting requirements and quality gates.

## 1. Architecture decision

The company marketing website uses **Astro 7 + TypeScript with static site generation**.

Public pages are rendered to HTML during the build. The production site is served as static files. Browser JavaScript is added only for interactions that justify it.

This is preferable to a client-rendered React SPA for this content-led company site because:
- Search engines and visitors receive complete page HTML.
- Each route can have unique titles, descriptions, canonical URLs and social metadata.
- The site has low runtime and hosting requirements.
- It can be deployed to conventional static/shared hosting.
- It avoids maintaining a server and database without a real need.

The decision does not constrain future standalone full-stack applications or APIs. Those remain separate systems and can use a different architecture where their requirements justify it.

## 2. Hosting and deployment

**Initial preferred provider:** HostAfrica, with the exact purchased plan and deployment method to be confirmed.

The current site builds into `dist/`. Node.js is needed on the build machine; the static production host does not need to run the Astro application.

The deployment process must verify the account's control panel, document root, Git/SSH/file-transfer support, SSL and DNS configuration. Do not assume all HostAfrica plans have identical features.

Previous Vercel issues are separate infrastructure/integration concerns. A new repository does not itself resolve account-level limits or deployment configuration.

## 3. Stack and project structure

- Astro 7.
- TypeScript in strict mode.
- Native Astro components and HTML for the marketing pages.
- CSS design tokens and responsive styles.
- Structured content in `src/data/`.
- Shared UI in `src/components/`.
- Public routes in `src/pages/`.
- Static output in `dist/`.
- Build-time sitemap and robots generation.

Do not add React, a database, CMS, authentication or a backend until a defined requirement justifies the additional system.

## 4. Runtime boundaries

The website is a marketing and enquiry surface, not the application host for Unfettered, Uelewa, Echoes, Mkulima or Thamana POS.

Contact submissions require a separate secure receiver (for example, a maintained n8n workflow/API). The browser must not contain secrets. The receiver must validate inputs, mitigate spam, define retention and return truthful success/failure behaviour.

If future requirements include authenticated user journeys, live data, CMS APIs or server-side rendering, deploy those services separately and integrate them through documented HTTPS interfaces.

## 5. SEO and accessibility requirements

- Static HTML for every public route.
- Unique title, meta description and H1 per route.
- Canonical URLs on the confirmed production origin.
- Open Graph and social-sharing metadata.
- Sitemap and robots rules generated from actual built routes.
- Staging and unconfigured builds marked noindex.
- Semantic HTML, keyboard navigation, visible focus and reduced-motion support.
- Optimised images and controlled font loading.
- No invented structured-data facts, locations, reviews or service coverage.

## 6. Quality gates

Before release:
- Install dependencies and commit a reproducible lockfile.
- Run automated production build verification.
- Test every route, link, form state and responsive breakpoint.
- Inspect metadata, canonical URLs, sitemap and robots rules.
- Check accessibility, performance and browser console errors.
- Test direct route refresh and 404 handling on the actual host.
- Confirm SSL, canonical host, backups and rollback procedure.
- Verify all public claims, service boundaries, contact channels and product statuses.

## 7. Decision register

| Decision | Current position |
|---|---|
| Framework | Astro 7 |
| Language | TypeScript |
| Rendering | Static generation |
| Styling | CSS tokens and shared global styles |
| Routing | File-based Astro routes |
| Contact form | Disabled until receiver is configured and tested |
| CMS | Not required for initial release |
| Analytics | Not configured; privacy decision pending |
| Hosting provider | HostAfrica preferred; exact plan to confirm |
| Deployment | Upload static `dist/` or use verified static deployment workflow |
| Domain/DNS | Pending confirmation |
| CI | Build verification to be configured |
| Backup/rollback | Release archive and host backup procedure to be confirmed |
