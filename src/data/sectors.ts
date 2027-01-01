export interface Sector {
  slug: string; title: string; summary: string; challenges: string[];
  relevantServices: string[]; seoTitle: string; seoDescription: string;
}

export const sectors: Sector[] = [
  {
    slug: "retail-wholesale-distribution", title: "Retail, Wholesale and Distribution",
    summary: "Practical digital tools for businesses managing products, customer enquiries, sales information and repeatable operational work.",
    challenges: ["Customers need clearer ways to discover products and request information.", "Product details, orders and enquiries are handled across disconnected channels.", "Routine reporting and information transfer consume staff time.", "The business needs a better online presence without committing to an oversized system."],
    relevantServices: ["Digital Experiences", "Business Automation", "Software and Systems Integration"],
    seoTitle: "Digital Solutions for Retail, Wholesale & Distribution | Thamana",
    seoDescription: "Explore website, workflow automation and integration support for retail, wholesale and distribution businesses."
  },
  {
    slug: "agriculture-agribusiness", title: "Agriculture and Agribusiness",
    summary: "Technology that supports communication, information capture and practical coordination across agricultural businesses and value chains.",
    challenges: ["Farmers, buyers and service providers need clearer ways to exchange information.", "Operational records and requests are collected through fragmented processes.", "Agribusinesses need accessible digital channels to explain services and reach customers.", "Teams need simple workflows that reflect connectivity, device and field constraints."],
    relevantServices: ["Digital Experiences", "Business Automation", "Software and Systems Integration"],
    seoTitle: "Digital Solutions for Agriculture & Agribusiness | Thamana",
    seoDescription: "Explore practical websites, information workflows and supported integrations for agricultural businesses."
  },
  {
    slug: "professional-business-services", title: "Professional and Business Services",
    summary: "Clear digital presence and organised enquiry workflows for service-led organisations.",
    challenges: ["Potential clients need to understand the service, credibility and next step quickly.", "Enquiries and follow-ups are handled manually across multiple channels.", "Appointments, documents and client information need more consistent handling.", "The organisation wants a professional website that can grow with its services."],
    relevantServices: ["Digital Experiences", "Business Automation", "Software and Systems Integration"],
    seoTitle: "Digital Solutions for Professional & Business Services | Thamana",
    seoDescription: "Website development, enquiry automation and system integration for professional and business service providers."
  }
];
