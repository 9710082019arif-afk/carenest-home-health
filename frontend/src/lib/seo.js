// Central SEO metadata helpers for CareNest Home Health.
import { COMPANY, SERVICES, LOCATIONS } from "@/data/content";

export const SITE_URL = COMPANY.website.replace(/\/$/, "");
export const DEFAULT_OG_IMAGE = `${SITE_URL}/brand-kit/social/hero-banner.jpg`;
export const DEFAULT_OG_IMAGE_ALT = "CareNest Home Health — patient, elder and nursing care at home in Pune and PCMC";
export const TWITTER_HANDLE = "@carenesthomehealth";
export const SITE_NAME = COMPANY.name;
export const DEFAULT_ROBOTS = "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1";

/** Cities that should be indexed. All others get noindex,follow. */
export const PRIMARY_CITY_SLUGS = ["pune", "pimpri-chinchwad"];

export const isPrimaryCity = (slug) => PRIMARY_CITY_SLUGS.includes(slug);

const truncate = (str, max = 155) => {
  if (!str) return "";
  const clean = str.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
};

export const absoluteUrl = (path = "/") => {
  if (!path || path === "/") return `${SITE_URL}/`;
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

export const absoluteImage = (src) => {
  if (!src) return DEFAULT_OG_IMAGE;
  if (src.startsWith("http")) return src;
  return `${SITE_URL}${src.startsWith("/") ? src : `/${src}`}`;
};

/** Build a full SEO payload for SEOHead. */
export const buildPageSeo = ({
  title,
  description,
  path = "/",
  image,
  imageAlt,
  type = "website",
  noindex = false,
  keywords,
}) => {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} · ${SITE_NAME}`;
  const desc = truncate(description, 160);
  const url = absoluteUrl(path);
  const ogImage = absoluteImage(image);
  return {
    title: fullTitle,
    description: desc,
    canonical: url,
    keywords: keywords || undefined,
    robots: noindex ? "noindex,follow" : DEFAULT_ROBOTS,
    og: {
      type,
      siteName: SITE_NAME,
      title: fullTitle,
      description: desc,
      url,
      image: ogImage,
      imageAlt: imageAlt || DEFAULT_OG_IMAGE_ALT,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      image: ogImage,
      imageAlt: imageAlt || DEFAULT_OG_IMAGE_ALT,
      site: TWITTER_HANDLE,
    },
  };
};

export const PAGE_SEO = {
  home: buildPageSeo({
    title: "24 Hour Home Care in Pune & PCMC · CareNest Home Health",
    description:
      "24 Hour Home Care in Pune and PCMC with Patient Care, Elder Care and Nursing Care at home. Call or WhatsApp CareNest for a free consult.",
    path: "/",
    keywords: "24 hour home care Pune, 24 hour home care PCMC, patient care at home Pune, elder care at home Pune, nursing care at home Pune, CareNest Home Health",
  }),
  about: buildPageSeo({
    title: "About CareNest – Home Nursing Care in Pune",
    description:
      "Founded by Riya Shaikh, CareNest brings Patient Care at Home, Elder Care at Home and Nursing Care at Home to families in Pune and PCMC — with dignity and clear coordination.",
    path: "/about",
  }),
  services: buildPageSeo({
    title: "Home Healthcare Services in Pune",
    description:
      "Nursing Care, Patient Care and Elder Care at home in Pune and PCMC, including 24 Hour Home Care. Call or WhatsApp CareNest for a free consult.",
    path: "/services",
    keywords: "patient care at home, elder care at home, nursing care at home, 24 hour home care, CareNest services Pune",
  }),
  locations: buildPageSeo({
    title: "CareNest Locations — Pune Primary",
    description:
      "Pune and Pimpri-Chinchwad (PCMC) are CareNest’s primary service areas. Browse city pages for Patient Care, Elder Care and Nursing Care enquiries.",
    path: "/locations",
    keywords: "home healthcare Pune, home nursing Pune, elder care Pune, PCMC home care",
  }),
  contact: buildPageSeo({
    title: "Contact CareNest – Home Care in Pune",
    description:
      "Call, WhatsApp or message CareNest for Patient Care at Home, Elder Care at Home and Nursing Care at Home in Pune and PCMC.",
    path: "/contact",
  }),
  faq: buildPageSeo({
    title: "Home Healthcare FAQ",
    description:
      "Answers about CareNest nursing, patient care, elder care, 24 Hour Home Care and how care starts in Pune and PCMC.",
    path: "/faq",
  }),
  privacy: buildPageSeo({
    title: "Privacy Policy",
    description: "How CareNest Home Health collects, uses and protects your personal and care-related information.",
    path: "/privacy-policy",
  }),
  terms: buildPageSeo({
    title: "Terms & Conditions",
    description: "Terms governing CareNest Home Health services, payments, limitations and governing law in India.",
    path: "/terms",
  }),
  refund: buildPageSeo({
    title: "Refund Policy",
    description: "CareNest Home Health refund rules for deposits and deployments.",
    path: "/refund-policy",
  }),
  cancellation: buildPageSeo({
    title: "Cancellation Policy",
    description: "How to cancel a CareNest booking and timing rules for shift cancellations.",
    path: "/cancellation-policy",
  }),
  notFound: (() => {
    const base = buildPageSeo({
      title: "Page Not Found",
      description: "This CareNest page does not exist. Return home or browse our home healthcare services.",
      path: "/404",
      noindex: true,
    });
    return { ...base, canonical: undefined, og: { ...base.og, url: undefined } };
  })(),
  admin: buildPageSeo({
    title: "Admin",
    description: "CareNest admin area.",
    path: "/admin",
    noindex: true,
  }),
};

export const serviceSeo = (svc) =>
  buildPageSeo({
    title: `${svc.name} in Pune`,
    description: `${svc.name} in Pune and PCMC by CareNest. ${svc.tagline} Call or WhatsApp for a free consult.`,
    path: `/services/${svc.slug}`,
    keywords: `${svc.name}, ${svc.name} Pune, 24 hour home care Pune, CareNest`,
    imageAlt: `${svc.name} by CareNest Home Health in Pune`,
  });

export const locationSeo = (loc) =>
  buildPageSeo({
    title: `Home Healthcare in ${loc.name}`,
    description: `CareNest Patient Care, Elder Care and Nursing Care at home in ${loc.name}. Call or WhatsApp CareNest for a free consult.`,
    path: `/locations/${loc.slug}`,
    keywords: `home healthcare ${loc.name}, patient care at home ${loc.name}, elder care at home ${loc.name}`,
    imageAlt: `Home healthcare services in ${loc.name} by CareNest`,
    noindex: !isPrimaryCity(loc.slug),
  });

export const cityServiceSeo = (svc, loc) =>
  buildPageSeo({
    title: `${svc.name} in ${loc.name}`,
    description: `${svc.name} at home in ${loc.name}. ${svc.tagline} Call or WhatsApp CareNest for a free consult.`,
    path: `/locations/${loc.slug}/${svc.slug}`,
    keywords: `${svc.name} ${loc.name}, ${svc.name} at home ${loc.name}`,
    imageAlt: `${svc.name} at home in ${loc.name} — CareNest Home Health`,
    noindex: !isPrimaryCity(loc.slug),
  });

export const LEGAL_SEO = {
  "privacy-policy": PAGE_SEO.privacy,
  terms: PAGE_SEO.terms,
  "refund-policy": PAGE_SEO.refund,
  "cancellation-policy": PAGE_SEO.cancellation,
};

/** Indexable paths for sitemap (primaries only; non-primary cities omitted). */
export const getAllPublicPaths = () => {
  const staticPaths = [
    { path: "/", priority: "1.0", changefreq: "weekly" },
    { path: "/about", priority: "0.8", changefreq: "monthly" },
    { path: "/services", priority: "0.9", changefreq: "weekly" },
    { path: "/locations", priority: "0.7", changefreq: "monthly" },
    { path: "/contact", priority: "0.8", changefreq: "monthly" },
    { path: "/faq", priority: "0.6", changefreq: "monthly" },
    { path: "/blog", priority: "0.7", changefreq: "weekly" },
    { path: "/blog/nursing-care-at-home-in-pune", priority: "0.6", changefreq: "monthly" },
    { path: "/blog/cost-of-home-healthcare-in-pune", priority: "0.6", changefreq: "monthly" },
    { path: "/blog/bedridden-patient-care-at-home", priority: "0.6", changefreq: "monthly" },
    { path: "/blog/care-after-hospital-discharge-pune", priority: "0.6", changefreq: "monthly" },
    { path: "/privacy-policy", priority: "0.3", changefreq: "yearly" },
    { path: "/terms", priority: "0.3", changefreq: "yearly" },
    { path: "/refund-policy", priority: "0.3", changefreq: "yearly" },
    { path: "/cancellation-policy", priority: "0.3", changefreq: "yearly" },
  ];
  const servicePaths = SERVICES.map((s) => ({
    path: `/services/${s.slug}`,
    priority: "0.9",
    changefreq: "weekly",
  }));
  const primaryLocations = LOCATIONS.filter((l) => isPrimaryCity(l.slug));
  const locationPaths = primaryLocations.map((l) => ({
    path: `/locations/${l.slug}`,
    priority: l.slug === "pune" ? "0.9" : "0.7",
    changefreq: "monthly",
  }));
  const cityServicePaths = primaryLocations.flatMap((l) =>
    SERVICES.map((s) => ({
      path: `/locations/${l.slug}/${s.slug}`,
      priority: l.slug === "pune" ? "0.8" : "0.6",
      changefreq: "monthly",
    }))
  );
  return [...staticPaths, ...servicePaths, ...locationPaths, ...cityServicePaths];
};
