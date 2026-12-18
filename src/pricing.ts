export const pricingPackages = [
  {
    id: "three-page-site",
    title: "Three-page website",
    qualifier: "Website package",
    description: "A focused online home for your business, service, or personal brand.",
    includes: ["Three pages built around your content", "Mobile-friendly design", "Clear contact and inquiry links"],
    category: "Website",
  },
  {
    id: "larger-site",
    title: "Larger website",
    qualifier: "Website package",
    description: "More room for your services, portfolio, and business story.",
    includes: ["Additional pages and content sections", "Responsive design and navigation", "Page count and features quoted together"],
    category: "Website",
  },
  {
    id: "ecommerce",
    title: "Ecommerce package",
    qualifier: "Store package",
    description: "A complete storefront setup for a clearly scoped product catalogue.",
    includes: ["Storefront and product pages", "Cart, checkout, and payment setup", "Catalogue and store requirements agreed upfront"],
    category: "Website",
  },
  {
    id: "seo",
    title: "SEO sweep & optimization",
    qualifier: "Website optimization package",
    description: "Find the issues holding your existing site back and improve its search foundations.",
    includes: ["Review titles, metadata, and page structure", "Check indexing, links, and mobile usability", "Prioritized fixes within the agreed scope"],
    category: "SEO / website optimization",
  },
  {
    id: "app",
    title: "App creation",
    qualifier: "Focused app package",
    description: "Turn one well-defined idea into an app people can use.",
    includes: ["Interface and core user workflow", "Core functionality built around your brief", "Platform and integrations scoped together"],
    category: "App or software",
  },
  {
    id: "complex-project",
    title: "Complex projects",
    qualifier: "Custom quote",
    description: "For deeper builds with multiple workflows, advanced features, or integrations.",
    includes: ["Discovery and an implementation plan", "Custom functionality and integrations", "Milestones matched to scope"],
    category: "App or software",
  },
] as const;

export const pricingNote = "Scope, timeline and quote are agreed together before work begins. SEO work improves your site’s foundations and does not guarantee rankings.";
