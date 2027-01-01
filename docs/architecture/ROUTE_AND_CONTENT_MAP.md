# Route and Content Ownership Map

This map distinguishes public route intent, content source and SEO purpose.

| Route | Visitor intent | Content source | SEO focus |
|---|---|---|---|
| `/` | Understand Thamana and start an enquiry | Homepage copy | Thamana Solutions; technology solutions for growing businesses |
| `/services/` | Compare service families | `src/data/services.ts` | Technology services |
| `/services/digital-experiences/` | Website/e-commerce service | `src/data/services.ts` | Website and e-commerce development |
| `/services/business-automation/` | Workflow automation | `src/data/services.ts` | Business workflow automation |
| `/services/software-systems-integration/` | Custom software and APIs | `src/data/services.ts` | Full-stack software and API integration |
| `/services/technical-support-consultation/` | Computer support and consultation | `src/data/services.ts` | Computer diagnostics and software maintenance |
| `/sectors/` | See sector relevance | `src/data/sectors.ts` | Sector overview |
| `/sectors/retail-wholesale-distribution/` | Retail/wholesale context | `src/data/sectors.ts` | Retail and distribution digital solutions |
| `/sectors/agriculture-agribusiness/` | Agricultural business context | `src/data/sectors.ts` | Agriculture and agribusiness technology |
| `/sectors/professional-business-services/` | Service-business context | `src/data/sectors.ts` | Professional services digital solutions |
| `/products/` | Explore Thamana-originated software | `src/data/products.ts` | Original software portfolio |
| `/products/unfettered/` | Understand Unfettered family | `src/data/products.ts` | Unfettered |
| `/products/unfettered/creative/` | Explore literary salon | `src/data/products.ts` | Unfettered Creative |
| `/products/unfettered/kenya/` | Explore Kenyan cultural archive | `src/data/products.ts` | Unfettered Kenya |
| `/products/uelewa/` | Understand Uelewa | `src/data/products.ts` | Uelewa practical learning |
| `/products/echoes/` | Understand Echoes | `src/data/products.ts` | Echoes personal memory |
| `/products/mkulima/` | Understand Mkulima | `src/data/products.ts` | Mkulima agriculture |
| `/products/thamana-pos/` | Understand POS development | `src/data/products.ts` | Thamana POS |
| `/about/` | Understand company purpose | About page | About Thamana Solutions |
| `/contact/` | Start a conversation | Contact page + configured receiver | Contact Thamana Solutions |

## Rules

- Each route owns one primary search intent.
- Each route needs unique title, description and H1.
- Do not publish multiple near-identical pages targeting keyword variants.
- Sector pages describe business context, not fabricated case studies or sector-specific product claims.
- Product pages state maturity and do not promise use of unreleased software.
- When a slug changes, add a permanent redirect from the old URL.
- Sitemap is generated from built routes, excluding the 404 page.
