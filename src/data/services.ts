export interface Service {
  slug: string;
  title: string;
  summary: string;
  intro: string;
  outcomes: string[];
  deliverables: string[];
  boundaries: string[];
  seoTitle: string;
  seoDescription: string;
}

export const services: Service[] = [
  {
    slug: "digital-experiences",
    title: "Digital Experiences",
    summary: "Websites and e-commerce experiences that help people find, understand and engage with a business.",
    intro: "We plan and build responsive websites for individuals and businesses, from focused landing pages to e-commerce experiences. The scope is shaped around the organisation, its customers and the work the website needs to do.",
    outcomes: ["A clearer and more credible online presence.", "A more useful path from discovery to enquiry.", "Product and service information that is easier to navigate."],
    deliverables: ["Personal, portfolio and business websites.", "Landing pages and structured service pages.", "Product catalogues and e-commerce interfaces.", "Cart and checkout implementation within an agreed scope.", "Supported third-party API integrations where access and provider requirements allow."],
    boundaries: ["Payment, fulfilment and accounting integrations depend on provider APIs, account eligibility and access.", "M-Pesa and eTIMS-related integrations must be assessed separately; Thamana does not claim to be a KRA-certified eTIMS provider.", "Search rankings, sales, conversion rates and universal payment compatibility are not guaranteed.", "Hosting, domain, content updates and post-launch support must be agreed per project."],
    seoTitle: "Website & E-commerce Development | Thamana Solutions",
    seoDescription: "Plan and build responsive business websites, portfolios and e-commerce experiences with Thamana Solutions."
  },
  {
    slug: "business-automation",
    title: "Business Automation",
    summary: "Reduce repetitive manual work through clearly scoped workflows and connected tools.",
    intro: "We help identify repeatable tasks that can be made more consistent through workflow automation. The objective is not automation for its own sake; it is to reduce avoidable manual handling and improve how information moves through a business.",
    outcomes: ["Less repetitive copying and routing of information.", "More consistent notifications and hand-offs.", "Structured records from forms and recurring processes."],
    deliverables: ["Form submission capture and routing.", "Basic data collection, consolidation and tallying.", "Notifications and reminders through supported channels.", "Document generation from structured data and approved templates.", "Internal task routing and workflow hand-offs."],
    boundaries: ["The applications involved must expose suitable integrations or APIs.", "Hosting, credentials, sensitive data, exception handling, monitoring and maintenance must be scoped.", "Workflows require testing and a defined owner for failures or provider changes.", "Automation is limited to agreed workflows; unrestricted enterprise process automation is not implied."],
    seoTitle: "Business Workflow Automation | Thamana Solutions",
    seoDescription: "Automate repeatable business workflows, form submissions, notifications and document processes with Thamana Solutions."
  },
  {
    slug: "software-systems-integration",
    title: "Software and Systems Integration",
    summary: "Build standalone applications and backend services, or connect supported systems around a defined need.",
    intro: "Some business requirements call for a purpose-built application or a connection between tools that already exist. We assess the workflow, data, users and operational constraints before recommending an implementation.",
    outcomes: ["A digital workflow shaped around a specific operational need.", "More coherent information exchange between supported systems.", "A technical foundation proportionate to the expected workload."],
    deliverables: ["Standalone full-stack web applications.", "Backend services and application APIs.", "Database-backed application functionality.", "Authentication and access control within an agreed scope.", "Supported third-party integrations and data exchange.", "Testing, documentation and handover as agreed."],
    boundaries: ["Every project requires workload, security, hosting, backup, monitoring and recovery assessment.", "High-traffic, high-availability and enterprise-scale performance are not assumed or guaranteed.", "API access, provider terms and source-data quality can limit integration scope.", "Requirements beyond demonstrated delivery experience must be identified early and may require specialist support."],
    seoTitle: "Custom Software & API Integration | Thamana Solutions",
    seoDescription: "Explore custom full-stack application development, backend services and supported API integrations with Thamana Solutions."
  },
  {
    slug: "technical-support-consultation",
    title: "Technical Support and Consultation",
    summary: "Practical computer diagnostics, software maintenance and technology guidance within a defined scope.",
    intro: "We provide practical support for common desktop and laptop issues, software configuration and troubleshooting. Consultation begins with understanding the problem and identifying an appropriate next step.",
    outcomes: ["A clearer understanding of a computer or software issue.", "Better-maintained operating systems and applications.", "Practical guidance before committing to a technology change."],
    deliverables: ["Desktop and laptop diagnostics.", "Operating system and software installation or configuration.", "Software maintenance and general troubleshooting.", "Basic hardware checks and fault identification.", "Scoped technology and requirements discussions."],
    boundaries: ["Specialist electronics repair, component-level repair and data recovery are not established standard services.", "Supported devices, location, remote/on-site availability, charges and turnaround must be confirmed.", "Data backup, privacy and customer authorisation must be agreed before work begins."],
    seoTitle: "Computer Support & Technical Consultation | Thamana",
    seoDescription: "Computer diagnostics, software maintenance and practical technology consultation from Thamana Solutions."
  }
];
