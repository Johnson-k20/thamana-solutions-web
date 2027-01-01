# Thamana Solutions — Website Design Direction

**Status:** Approved working visual baseline, 1 January 2027  
**Direction:** Refined Technical Minimalism / Editorial Technical  
**Applies to:** The public Thamana Solutions website and its shared design system.

## 1. Source-of-truth hierarchy

Use the founder-supplied Thamana brand identity presentation as the primary visual reference. Interpret the three earlier references according to their role:

1. **Brand identity presentation:** source of truth for brand expression, colour, logo treatment, atmosphere and overall composition.
2. **Previous Thamana Solutions website (`thamana-solutions3.0`):** structural reference for useful sections such as services, team, contact and project presentation. It is not the visual or content source of truth.
3. **Unfinished HTML prototype:** an early visual experiment. It may inform colour atmosphere, selected technical details and geometric exploration, but it is not a production foundation.

The older website repository remains untouched and separate. Do not copy its unverified claims, client/project assertions, prices, statistics or service catalogue.

## 2. Strategic website structure

The public website has two distinct pillars:

- **Services:** the client-facing work Thamana can scope and deliver for businesses and organisations.
- **Products:** independent Thamana-originated software initiatives with their own audiences, purposes and maturity.

The primary commercial audience is small and medium-sized businesses. Lead the homepage with the Services proposition. Give Products a clear, substantial and separate place; do not present the two pillars as interchangeable.

The website example shown in the founder-supplied Thamana brand identity presentation is a website-development demonstration. Classify it under **Services → Digital Experiences** as a concept demonstration or selected work, subject to verification of its URL, ownership, source assets and public-display permission. Do not place it in the independent Products portfolio unless evidence establishes that it is a separately owned Thamana product. Never label an internal concept as client work.

## 3. Core visual direction

The design should communicate precision, capability, thoughtfulness and forward movement without relying on loud futuristic decoration.

Use an editorial technical approach:

- Generous negative space and deliberate rhythm between sections.
- Large, confident, typography-led headings.
- Clear alignment and asymmetric compositions where they improve hierarchy.
- Open content groups, numbered lists and editorial columns.
- Fine separators and restrained tonal changes instead of enclosing every item in a card.
- Subtle gradients, controlled lighting and geometric linework to add depth.
- Functional boundaries only where they aid an interaction, such as buttons, form fields or a clearly grouped control.

The site should feel composed and confident rather than crowded, boxed-in, ornamental or like a generic technology-agency template.

## 4. Colour system

Use these exact brand tokens:

| Token | HEX | Role |
|---|---|---|
| Obsidian Black | `#0A0A0A` | Primary canvas |
| Graphite | `#1A1A1A` | Secondary sections and tonal depth |
| Soft Platinum | `#E5E7EB` | Primary text and light brand treatment |
| Electric Cyan | `#00C2FF` | Interactive and selective emphasis |

Deep blue may be used as an intermediate gradient stop, not as a replacement primary brand colour. Cyan remains an accent; it should not become a large, saturated page fill.

### Gradient exploration

The approved starting treatment is **selective atmospheric gradient**:

- A restrained radial cyan/blue glow behind the hero's visual.
- Occasional dark graphite-to-obsidian transitions between major sections.
- Small gradient accents in specific visual details or selected heading treatments.

Do not cover entire page sections with bright cyan gradients. Keep most surfaces dark and quiet. Check text contrast against the actual rendered gradient, including responsive crops and interactive states.

## 5. Shape, imagery and geometry

The rotating cube is a hallmark of the earlier website exploration, not the defining signature of the new site. Do not make it the central hero object or repeat it as a motif throughout the site.

The new hero may use a static or subtly animated abstract composition inspired by the angular brand monogram, connected systems and the bridge-to-the-next-step idea. Prefer linework, connected planes, arcs, depth and light over a literal rotating cube. Any motion must be restrained, purposeful, performant and disabled or reduced for users who request reduced motion.

Use actual approved brand assets and real product screenshots where available. Do not fabricate logo artwork, product interfaces, client work or team photography. Clearly label concept illustrations and demonstrations.

## 6. Typography

Use a restrained typographic system:

- **Display:** a distinctive geometric sans-serif with confident scale and controlled line lengths.
- **Body:** a highly legible sans-serif with comfortable line height.
- **Utility labels:** a limited monospace treatment for small technical labels, indices and metadata.

Space Grotesk may be used for display, Manrope or a comparable neutral sans-serif for body copy, and IBM Plex Mono or a comparable monospace for utility labels. These are implementation candidates rather than immutable identity assets. Preserve readable body text; reserve wide tracking and uppercase styling for short brand labels.

## 7. Layout rules: space before containers

Avoid making cards the default component.

Do not use:
- Repetitive bordered service cards.
- Boxed statistics or decorative metric panels.
- A bordered container around every product or sector.
- Rounded rectangles as the organising structure for every section.
- Repetitive grids added merely to fill page space.
- Heavy shadows, excessive blur or neon effects.

Prefer:
- Numbered service rows separated by fine lines.
- Open product entries with room for their own identity.
- Sector columns with whitespace and discreet dividers.
- Team names and roles in open profiles, without invented biography filler.
- Large section headings and short supporting copy.
- Images and diagrams placed naturally in the composition.
- Strong typographic and spatial hierarchy.

Cards are permitted only when independent content or an interaction genuinely benefits from a contained surface. Forms, buttons and input fields may retain functional boundaries. This is a restraint rule, not a ban on every border.

## 8. Homepage expression

Recommended sequence:

1. **Hero:** the SME proposition, brand signature, two clear calls to action and a restrained geometric visual.
2. **Business context:** real operational problems expressed in plain language.
3. **Services:** four open, numbered service rows.
4. **Priority sectors:** retail/wholesale/distribution, agriculture/agribusiness, and professional/business services.
5. **Engagement approach:** Understand → Define → Build → Handover and support, subject to team confirmation.
6. **Original products:** a distinct editorial presentation with truthful maturity labels.
7. **Team:** Emmanuel Obiero Makori (CEO), Abdimalik Abdinoor (Sales Lead/Director), and Johnson Kuria (Product Manager). Use confirmed names and roles only until biographies and photographs are supplied and approved.
8. **Contact:** a clear closing conversion point for project and general enquiries.
9. **Footer:** concise navigation and verified contact channels only.

The homepage should not become a compressed directory of every route. Each section should introduce one idea and guide the visitor to a useful next step.

## 9. Services, work and product presentation

The service families are:

1. Digital Experiences.
2. Business Automation.
3. Software and Systems Integration.
4. Technical Support and Consultation.

A website demonstration belongs under Digital Experiences when it evidences website design/development capability. Distinguish concept demonstrations, internal experiments and client work. Client work requires permission and verifiable context.

The independent product family currently includes Unfettered, Uelewa, Echoes, Mkulima and Thamana POS. Preserve their separate purposes and accurate maturity. Unfettered contains two distinct experiences: Creative/Literary and Unfettered Kenya. Do not turn every entry into a generic SaaS card or imply that prototypes and concepts are released products.

## 10. Motion, accessibility and performance

- Use semantic HTML, visible keyboard focus and meaningful link text.
- Maintain WCAG 2.2 AA contrast targets: 4.5:1 for normal text and 3:1 for large text, with non-text contrast checked where applicable.
- Respect `prefers-reduced-motion`; do not depend on animation to communicate information.
- Avoid layout shifts and reserve image dimensions.
- Keep the site static-first in Astro and add browser JavaScript only for a genuine user interaction.
- Optimise visual assets and test actual mobile rendering, not just desktop screenshots.
- Use Core Web Vitals as performance targets: LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile when field data becomes available.

## 11. Implementation guardrails

Retain the current Astro static-first architecture, structured service/product/sector data, route hierarchy, SEO safeguards and static-hosting approach. This is a visual-system evolution, not a reason to rebuild the technical foundation.

Do not:
- Change or overwrite `thamana-solutions3.0`.
- Publish unsupported metrics, testimonials, client names, certifications or delivery claims.
- Invent team biographies, photos, contact details or response-time promises.
- Enable the contact form until a verified, secure receiving endpoint is configured and tested.
- Add a portfolio entry without establishing whether it is client work, a concept demonstration or a Thamana product.
