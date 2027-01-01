export const siteConfig = {
  name: "Thamana Solutions",
  tagline: "Intelligent Solutions. Lasting Impact.",
  description: "Practical digital solutions, workflow automation, software development and technical support for growing businesses.",
  url: import.meta.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services/" },
    { label: "Sectors", href: "/sectors/" },
    { label: "Products", href: "/products/" },
    { label: "About", href: "/about/" },
    { label: "Contact", href: "/contact/" },
  ],
} as const;

export const isProductionIndexable = /^https:\/\//i.test(siteConfig.url);
