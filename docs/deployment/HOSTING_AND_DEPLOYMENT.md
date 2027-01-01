# Hosting and Deployment

## Deployment decision

**Initial target:** HostAfrica-compatible static hosting, subject to confirming the purchased plan, control panel and document root.

Astro generates static HTML, CSS, JavaScript, fonts and images. The production web host does not need to run Node.js to serve the marketing site. Node.js is required on the build machine.

HostAfrica plans and control panels can vary. Confirm whether the account uses DirectAdmin, cPanel or another panel, and verify the document root. Do not assume all plans include the same Node.js or SSH features.

## Build environment

- Node.js 22.23.4 or later.
- npm.
- `PUBLIC_SITE_URL`: confirmed canonical HTTPS domain.
- `PUBLIC_CONTACT_FORM_ENDPOINT`: optional, only after a form receiver is configured and tested.

Build with:

```bash
npm install
npm run build
```

Output is `dist/`. The build generates sitemap and robots files. Without a valid HTTPS PUBLIC_SITE_URL, the site is noindex and robots blocks crawling.

## Static deployment

1. Attach the domain to the correct hosting account.
2. Decide canonical www/non-www host and enable SSL.
3. Confirm the document root in the control panel.
4. Build with the production PUBLIC_SITE_URL.
5. Inspect dist locally, including route folders, assets, sitemap and robots.
6. Back up remote files before replacing them.
7. Upload the **contents** of dist to the confirmed document root (often public_html, but verify).
8. Preserve the generated directory structure.
9. Test homepage, nested routes, assets, 404, canonical host and HTTPS redirects.
10. Verify the domain in Search Console and submit sitemap.

Upload only generated dist contents. Never upload source files, .env, node_modules or development artifacts.

## Domain and DNS

Confirm primary domain, canonical www preference, required DNS records, DNS manager, email MX records, SSL and renewal responsibility. Do not change MX records as part of a website deployment unless email migration is planned.

## Contact form architecture

The site is static. Form processing is a separate receiving service such as a maintained n8n webhook or other API. The form is hidden until the public endpoint is configured.

The receiver must validate and normalise fields, reject honeypot submissions, rate-limit, apply spam controls, avoid exposed credentials, send to an approved team destination, provide controlled success/failure behaviour and define retention/deletion. CORS alone is not spam protection for HTML form POSTs.

Do not enable the form until the entire path is tested from browser to successful receipt and failure handling.

## Future growth

If authenticated journeys, live data, CMS APIs, SSR or substantial backend workflows become necessary, deploy those separately. A Node.js service may be hosted independently; the marketing site does not need to become a monolith.

## Rollback and maintenance

Keep the previous production dist archive before each release. Record commit SHA and build date. Keep a known-good release for rollback. Rebuild and redeploy rather than editing generated files on the host. Review dependencies, backups, domain renewal, DNS, SSL and access ownership regularly.
