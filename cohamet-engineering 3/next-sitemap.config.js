const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cohametengineering.co.za";

// Gallery images for the image sitemap (keep in sync with lib/siteConfig.ts -> gallery)
const galleryImages = [
  { path: "/images/gallery/cohamet-machined-bushings.jpg", title: "Precision Bushings at the Lathe", caption: "CNC-machined steel bushings beside a lathe at Cohamet Engineering, Roodepoort" },
  { path: "/images/gallery/cohamet-zinc-plated-threaded-studs.jpg", title: "Zinc-Plated Threaded Studs", caption: "Yellow zinc-plated threaded studs precision-machined by Cohamet Engineering" },
  { path: "/images/gallery/cohamet-brass-threaded-bolts.jpg", title: "Brass Threaded Bolts", caption: "Brass threaded bolts machined to precise tolerances" },
  { path: "/images/gallery/cohamet-zinc-plated-hex-shoulder-studs.jpg", title: "Zinc-Plated Hex Shoulder Studs", caption: "Zinc-plated hex shoulder studs with threaded ends" },
  { path: "/images/gallery/cohamet-brass-ball-end-fasteners.jpg", title: "Brass Ball-End Fasteners", caption: "Brass ball-end fasteners with rounded heads and machined threads" },
  { path: "/images/gallery/cohamet-machined-shouldered-pins.jpg", title: "Machined Shouldered Pins", caption: "A production batch of CNC-machined steel shouldered pins" },
  { path: "/images/gallery/cohamet-machined-hex-fittings.jpg", title: "Machined Hex Fittings", caption: "Machined hex fittings with threaded bores" },
];

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/supplier-evaluation", "/customer-feedback", "/icon.png"],
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/" }],
  },
  transform: async (config, path) => {
    const entry = {
      loc: path,
      changefreq: config.changefreq,
      priority: path === "/" ? 1.0 : config.priority,
      lastmod: new Date().toISOString(),
      alternateRefs: config.alternateRefs ?? [],
    };
    if (path === "/gallery") {
      entry.images = galleryImages.map((img) => ({
        loc: new URL(`${siteUrl}${img.path}`),
        title: img.title,
        caption: img.caption,
      }));
    }
    return entry;
  },
};
