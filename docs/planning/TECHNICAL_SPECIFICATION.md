# Thamana Solutions — Technical Specification

**Status:** Proposed / not approved  
**Purpose:** Record technical constraints and decisions for the new website without prematurely locking the implementation.

## 1. Architectural principle

Keep the marketing website maintainable, fast, secure, and proportionate to its needs. Do not introduce a backend, database, CMS, or complex infrastructure unless a defined requirement justifies it.

## 2. Hosting and deployment context

Host Africa is the current preferred hosting direction. The deployment approach must be verified against the selected hosting plan and its supported runtime and routing behaviour.

The previous Vercel failures must be treated as a separate infrastructure/integration issue. A new repository alone does not resolve account-level limits, duplicated project integrations, or incorrect deployment configuration.

## 3. Stack under consideration

A lightweight React and TypeScript setup with Vite is one candidate. Styling, routing, animation, content management, and form handling remain open decisions until requirements and hosting constraints are confirmed.

Do not add dependencies solely because they are familiar or fashionable.

## 4. Engineering requirements

- Strict and repeatable build process.
- Clear separation of components, content, assets, and configuration.
- Environment variables for secrets and environment-specific settings.
- No secrets committed to source control.
- Accessible semantic HTML.
- Route-level metadata and indexability strategy.
- Image optimisation and sensible font loading.
- Error handling for interactive features and forms.
- Dependency and security maintenance.
- Documented local development and deployment steps.

## 5. Quality gates

Before production:

- Install from a clean lockfile.
- Run type checks and linting where configured.
- Run production build.
- Test all routes, links, forms, and responsive breakpoints.
- Verify metadata, sitemap, robots rules, and canonical URLs.
- Check accessibility and performance.
- Test deployment and direct route refresh on the actual host.
- Confirm rollback and recovery procedure.

## 6. Decisions to make later

| Decision | Status |
|---|---|
| Framework and version | Open |
| Styling system | Open |
| Routing / rendering strategy | Open |
| Form delivery | Open |
| CMS requirement | Open |
| Analytics and privacy | Open |
| Hosting plan and deployment method | Host Africa preferred; verify |
| Domain and DNS configuration | Open |
| CI checks | Open |
| Backup and rollback | Open |
