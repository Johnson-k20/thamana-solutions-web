export interface Product {
  slug: string; name: string; strapline: string; summary: string; audience: string;
  maturity: string; maturityNote: string; description: string;
  seoTitle: string; seoDescription: string;
}

export const products: Product[] = [
  {
    slug: "unfettered", name: "Unfettered", strapline: "A home for creativity, ideas and cultural memory.",
    summary: "A product family exploring two distinct experiences: a digital literary salon and a living archive of contemporary Kenyan memory.",
    audience: "Writers, readers, artists, researchers, contributors and communities, depending on the experience.",
    maturity: "Prototype / concept validation",
    maturityNote: "Two prototypes inform the direction. Neither experience is presented as a released platform.",
    description: "Unfettered is one family with two distinct experiences. Unfettered Creative centres on creative and intellectual work. Unfettered Kenya centres on cultural artifacts and the memory of everyday Kenyan life. They may share selected infrastructure in future, but their content models, rights, provenance and governance remain distinct.",
    seoTitle: "Unfettered — Creativity, Ideas & Kenyan Cultural Memory",
    seoDescription: "Discover Unfettered, a Thamana product family exploring a literary salon and a living archive of contemporary Kenyan cultural memory."
  },
  {
    slug: "uelewa", name: "Uelewa", strapline: "Knowledge for Better Living.",
    summary: "A community-centred practical learning concept built around real-life lessons, scenarios and shared understanding.",
    audience: "Individuals and communities seeking practical knowledge for everyday decisions.",
    maturity: "Prototype",
    maturityNote: "A working interface prototype exists; full production backend and service operation are not verified.",
    description: "Uelewa explores practical learning through a loop of problem, lesson, scenario, decision, explanation, discussion and action. Its initial direction is financial and civic literacy, supported by small learning Circles rather than engagement-driven social feeds.",
    seoTitle: "Uelewa — Practical Knowledge & Community Learning",
    seoDescription: "Learn about Uelewa, Thamana's community-centred practical knowledge and learning initiative."
  },
  {
    slug: "echoes", name: "Echoes", strapline: "Your memories. Your story. Your legacy.",
    summary: "A voice-first personal memory and reflection platform in early development.",
    audience: "Individuals who want to capture, organise and revisit personal experiences and reflections.",
    maturity: "Early development",
    maturityNote: "Foundation and refactoring work is underway; Echoes is not a released product.",
    description: "Echoes explores a private space for preserving meaningful moments, spoken reflections and personal history. Privacy, consent, export, deletion and long-term stewardship are foundational requirements for the product.",
    seoTitle: "Echoes — Voice-First Personal Memory Platform",
    seoDescription: "Explore Echoes, a Thamana initiative for capturing and revisiting personal memories and reflections."
  },
  {
    slug: "mkulima", name: "Mkulima", strapline: "Connecting agriculture to opportunity.",
    summary: "An agricultural concept exploring better connections between smallholder farmers and prospective buyers.",
    audience: "Smallholder farmers, prospective buyers and agribusiness participants.",
    maturity: "Concept / exploration",
    maturityNote: "The product direction requires field validation; it is not a launched marketplace.",
    description: "Mkulima explores ways to connect farmers with buyers and useful agricultural opportunities. One proposed differentiator is data-informed estimates of expected harvest availability and alerts for prospective buyers. Estimates must communicate uncertainty and are not guarantees of harvest or sales.",
    seoTitle: "Mkulima — Smallholder Agriculture & Market Connections",
    seoDescription: "Learn about Mkulima, Thamana's concept for improving connections between smallholder farmers and agricultural buyers."
  },
  {
    slug: "thamana-pos", name: "Thamana POS", strapline: "Simplifying everyday business operations.",
    summary: "A lightweight, offline-first point-of-sale product being developed for small and medium-sized businesses.",
    audience: "SMEs, with initial target workflows and segments still to be confirmed.",
    maturity: "In development",
    maturityNote: "The product is incomplete and is not available for production business operations.",
    description: "Thamana POS is intended to support everyday point-of-sale workflows with an offline-first approach. Transaction integrity, synchronisation, backup, recovery, device security and operational testing must be established before any production release.",
    seoTitle: "Thamana POS — Offline-First Point of Sale in Development",
    seoDescription: "Follow Thamana POS, a lightweight offline-first point-of-sale product currently in development."
  }
];

export const unfetteredExperiences = [
  {
    slug: "creative", name: "Unfettered Creative", tagline: "Where Inspiration Finds a Home.",
    maturity: "Prototype / concept validation",
    audience: "Writers, readers, artists, researchers and curious minds.",
    description: "A digital literary salon and home for creative and intellectual work: literature, art, ideas, interpretation, discussion and personal notebooks. Its central object is the work itself, with context and enduring relationships between works, authors, themes and conversations.",
    seoTitle: "Unfettered Creative — A Digital Literary Salon",
    seoDescription: "Explore Unfettered Creative, a prototype concept for literature, art, ideas, interpretation and personal notebooks."
  },
  {
    slug: "kenya", name: "Unfettered Kenya", tagline: "The Digital Memory of a People.",
    maturity: "Prototype / concept validation",
    audience: "Cultural contributors, communities, researchers and people interested in Kenyan life and memory.",
    description: "A living archive concept for contemporary Kenyan cultural memory and everyday life. Its central object is the cultural artifact: photographs, oral accounts, family stories, notebooks, posters, language, letters and other traces of lived experience. Public contributions require provenance, rights checks, appropriate consent and human review.",
    seoTitle: "Unfettered Kenya — A Living Archive of Kenyan Memory",
    seoDescription: "Explore Unfettered Kenya, a prototype concept preserving contemporary Kenyan cultural memory and everyday life."
  }
] as const;
