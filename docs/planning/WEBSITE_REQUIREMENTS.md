# Thamana Solutions — Website Requirements

**Status:** Working requirements aligned to the current company, portfolio and design direction.  
**Purpose:** Define business goals, audience journeys, content and functional acceptance.

## 1. Primary purpose

Present Thamana as a technology partner that helps small and medium-sized businesses improve efficiency, customer experience and service delivery through practical digital solutions. Also introduce Thamana's original software initiatives without confusing them with client services.

The website has two clear pillars:
1. **Services:** client-facing work Thamana can scope and deliver.
2. **Products:** independently originated software with distinct audiences, purposes and maturity.

## 2. Audience and message hierarchy

Primary audience: SME owners and decision-makers.

Initial focus sectors:
1. Retail, wholesale and distribution.
2. Agriculture and agribusiness.
3. Professional and business services.

Hospitality and food services remain a later focused expansion area.

Message hierarchy:
- Practical business improvement.
- Current services and scope boundaries.
- Responsible engagement and delivery.
- Sector relevance.
- Original products and their current stage.

Services lead the commercial homepage. Products have a clear, separate navigation and portfolio experience.

## 3. Information architecture

- Home — business proposition, problem context, services, sectors, engagement approach, original products, team and contact CTA.
- Services — four service families, with deliverables, constraints and enquiry paths.
- Products — Thamana-originated software with clear purpose and maturity.
- About — company purpose, relationship between the two pillars and team.
- Contact — project, service, product and general enquiries.
- Work/demonstrations — do not create an empty standalone section. Website concept demonstrations belong under Services → Digital Experiences. Client work must be permissioned and evidenced.

## 4. Team requirements

The team section is required on the homepage and About page. Confirmed public names and roles:
- Emmanuel Obiero Makori — Chief Executive Officer.
- Abdimalik Abdinoor — Sales Lead / Director.
- Johnson Kuria — Product Manager.

Do not publish biographies, qualifications, portraits or other personal claims until supplied and approved. An open typographic list is the preferred initial treatment; individual profile cards are not required.

## 5. Contact and conversion requirements

The homepage must include a clear contact conversion section. The `/contact/` page must explain:
- Business project/service enquiries.
- Product-related questions or interest.
- General business communication.

An accessible enquiry form may collect name, email, organisation (optional), enquiry category and message, using validation and meaningful failure states. Keep the receiving endpoint disabled until a secure receiver is configured and tested end to end. Do not silently discard submissions.

Do not invent a public email, phone number, WhatsApp link, physical address, service area or response-time promise. Confirm the official channels, receiver ownership, data-handling process and privacy notice before publication.

## 6. Website example / digital experiences

The website example shown in the founder-supplied Thamana brand identity presentation is to be classified under **Services → Digital Experiences** as a concept demonstration or selected work. Confirm the exact URL, originating files, asset rights and permission to display before making it a public portfolio entry. Do not describe it as a client project unless that is accurate and supported. Do not classify it as a product unless it is confirmed to be a separately owned product.

## 7. Visual design requirements

The approved working direction is **Refined Technical Minimalism / Editorial Technical**. See [DESIGN_DIRECTION.md](DESIGN_DIRECTION.md).

- Preserve the brand board's exact palette and official logo lockup.
- Use spacious, typography-led, responsive compositions.
- Prefer open rows, editorial columns and fine separators over repeated cards.
- Use selective atmospheric gradients and restrained geometric visual language.
- Do not make the rotating cube the new site's defining hero object.
- Avoid unsupported statistics, generic decorative panels and fabricated imagery.
- Provide visible keyboard focus, semantic structure, WCAG 2.2 AA contrast and reduced-motion support.

## 8. Functional requirements

- Responsive navigation and layouts across mobile, tablet and desktop.
- Correct page routes and meaningful not-found handling.
- Separate service and product journeys.
- Accessible contact form once the receiver is live.
- Per-page metadata, canonical URLs, Open Graph/social metadata, sitemap and robots directives.
- Performance-conscious visual assets and minimal browser JavaScript.
- Analytics only after an agreed privacy approach.
- Clear handling of unavailable pages and form failures.

## 9. Acceptance criteria

The website is not ready for production until:
- The brand and positioning are consistent with the source-of-truth presentation.
- Services and products are visibly distinct.
- All product statuses and public claims are verified.
- Team names/roles are correct and any extra profile details approved.
- Contact routes work and the receiver is tested.
- All navigation and CTAs work.
- Mobile, tablet and desktop layouts are reviewed.
- Accessibility, SEO and performance are checked.
- Build and route behaviour are tested on the actual hosting platform.
- Hosting, privacy, maintenance and rollback responsibilities are documented.
