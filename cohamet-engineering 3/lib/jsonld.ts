import { siteConfig } from "./siteConfig";

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    image: `${siteConfig.url}/images/og-default.png`,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.emailSA,
    foundingDate: String(siteConfig.established),
    address: {
      "@type": "PostalAddress",
      streetAddress: "No 4 Robert Road",
      addressLocality: "Robertville, Roodepoort",
      addressRegion: "Gauteng",
      addressCountry: "ZA",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "07:30",
        closes: "16:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Friday",
        opens: "07:30",
        closes: "13:30",
      },
    ],
    hasCredential: ["ISO 9001:2015", "B-BBEE Level 1"],
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.href}`,
    })),
  };
}

export function servicesProductJsonLd() {
  return siteConfig.services.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: s.title,
    description: s.body,
    brand: { "@type": "Brand", name: siteConfig.name },
  }));
}

export function courseJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "CNC Machining Training Programme",
    description:
      "Comprehensive, hands-on CNC machining training aligned to an ISO curriculum, progressing from operator to advanced programming.",
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
  };
}

export function galleryJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Cohamet Engineering Gallery",
    description:
      "Precision-machined components and workshop facilities at Cohamet Engineering, Roodepoort.",
    url: `${siteConfig.url}/gallery`,
    image: siteConfig.gallery.map((g) => ({
      "@type": "ImageObject",
      contentUrl: `${siteConfig.url}${g.img}`,
      name: g.title,
      caption: g.alt,
    })),
  };
}
