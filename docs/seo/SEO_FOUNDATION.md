# SEO Foundation

## Search strategy

Prioritise high-intent searches related to services Thamana can actually scope and the sectors it has selected. Build relevance through useful service and sector pages, not keyword variations or thin pages.

Topic groups:
- Company: Thamana Solutions; technology solutions for growing businesses.
- Services: business website development; e-commerce websites; workflow automation; custom web applications; backend/API integration; computer diagnostics and software maintenance.
- Sectors: retail/wholesale/distribution; agriculture/agribusiness; professional/business services.
- Products: Unfettered Creative; Unfettered Kenya; Uelewa; Echoes; Mkulima; Thamana POS.

Use Kenya as geographic context where accurate. Do not claim nationwide on-site coverage, a Nairobi office or a service area until confirmed.

## Page-level requirements

Every indexable route needs a unique title, useful meta description, one clear H1, semantic heading hierarchy, canonical URL, social metadata, descriptive internal links and useful image alt text.

Metadata is declared with the route and rendered through the shared SEO component.

## Technical SEO

The build generates `sitemap.xml` and `robots.txt` from built HTML routes. Set `PUBLIC_SITE_URL` to the final HTTPS canonical origin before a production build. Without it, pages are noindex and robots disallows crawling; this is a preview safety default.

At the domain/hosting layer configure one canonical host, HTTPS redirect, trailing-slash consistency, legacy redirects and noindex for staging. Submit sitemap only after production is live and verified.

## Structured data

Add JSON-LD only when facts are confirmed:
- Organisation: verified name, URL, approved logo and official contact details.
- Service: only genuinely offered services.
- Article: only when an editorial publishing system exists.
- Do not use commercial Product/Offer schema for unreleased concepts.

Never invent address, phone, reviews, ratings, prices, opening hours or service area.

## Content quality and internal links

Homepage links to Services, Sectors and Products as separate destinations. Service pages link to relevant sectors and Contact. Sector pages link to services without implying specialist vertical products. Product pages link to the portfolio and related experiences. Keep the two Unfettered experiences distinct.

## Local SEO readiness

Before creating a Google Business Profile or LocalBusiness schema, confirm eligibility, actual service geography, public contact details, address visibility preference and ownership of the profile. Do not fabricate an office or publish a residential address by default.

## Measurement

After launch, verify the domain in Google Search Console, submit the production sitemap, monitor indexing/crawl errors/search queries and review qualified enquiries under an approved analytics/privacy policy. SEO is an ongoing feedback loop.
