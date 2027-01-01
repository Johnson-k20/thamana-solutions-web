# Website Release Checklist

## Before build
- [ ] Service and product claims reviewed by owners.
- [ ] Product maturity labels current.
- [ ] Official logo, favicon and approved assets supplied.
- [ ] Public contact channels and service geography confirmed.
- [ ] Canonical domain and www/non-www preference decided.
- [ ] PUBLIC_SITE_URL configured as production HTTPS origin.
- [ ] Contact endpoint configured only if receiving workflow is ready.
- [ ] Privacy notice and analytics decisions approved.

## Build and technical checks
- [ ] Install dependencies from committed lockfile.
- [ ] Run production build.
- [ ] Confirm no broken imports or blocking warnings.
- [ ] Every route has unique title, description and H1.
- [ ] Canonical URLs use chosen host.
- [ ] Sitemap contains intended public routes only.
- [ ] robots.txt allows production crawling.
- [ ] Staging/preview environments are noindex.
- [ ] Test internal links and 404.
- [ ] Test keyboard navigation, focus and reduced motion.
- [ ] Test mobile, tablet and desktop.
- [ ] Optimise images and inspect performance.

## Contact form
- [ ] Server-side validation and spam controls active.
- [ ] Honeypot checked by receiver.
- [ ] Test valid and invalid submissions.
- [ ] Test spam rejection and receiver outage.
- [ ] Confirm recipient and data-retention policy.
- [ ] No secrets embedded in client code.

## Hosting and release
- [ ] Confirm HostAfrica plan, control panel and document root.
- [ ] Confirm DNS without disrupting email MX records.
- [ ] Confirm SSL and canonical HTTPS redirect.
- [ ] Back up current production files.
- [ ] Upload only contents of dist.
- [ ] Test direct navigation and refresh on all nested routes.
- [ ] Verify sitemap and robots over HTTPS.
- [ ] Verify domain in Search Console and submit sitemap.
- [ ] Record commit SHA, release date and rollback artifact.

## After launch
- [ ] Monitor uptime and form delivery.
- [ ] Review Search Console indexing and crawl issues.
- [ ] Review analytics under approved privacy policy.
- [ ] Schedule dependency, content and backup reviews.
