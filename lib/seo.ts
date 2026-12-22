/**
 * SEO / AEO / GEO helpers — one place for the site URL, per-page metadata and
 * the schema.org JSON-LD that search engines and AI answer engines read.
 */

import type { Metadata } from "next";
import { brand, faq, socials } from "./home-content";
import { serviceCatalog } from "./services-content";

/** Canonical origin. `www.` 301-redirects here (see public/.htaccess). */
export const SITE_URL = "https://creatolive.com";

export const SITE_NAME = brand.name;

export const DEFAULT_DESCRIPTION =
  "Creatolive helps businesses grow digitally. Our in-house team builds websites, runs Meta Ads and SEO, and develops apps that bring more customers.";

/** 1200 × 630 share card in /public. */
export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: "Creatolive — we help businesses grow digitally" };

export function absoluteUrl(path = "/"): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

/**
 * Page-level metadata with canonical URL, Open Graph and Twitter card filled in.
 * Next merges `openGraph` shallowly, so every page needs the full object —
 * this builds it so no page forgets the image or site name.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** Page title without the brand; the root layout's template appends it. */
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url: path,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/* ---------- JSON-LD ------------------------------------------ */

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

/** Real profile URLs only — "#" placeholders are left out. */
const sameAs = [
  ...socials.map((s) => s.href).filter((href) => href.startsWith("http")),
  brand.mapsUrl,
];

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": ORG_ID,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl(brand.logo.src),
          width: brand.logo.width,
          height: brand.logo.height,
        },
        image: absoluteUrl(OG_IMAGE.url),
        description: DEFAULT_DESCRIPTION,
        email: brand.email,
        telephone: brand.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: brand.streetAddress,
          addressLocality: brand.locality,
          addressRegion: brand.region,
          postalCode: brand.postalCode,
          addressCountry: "IN",
        },
        hasMap: brand.mapsUrl,
        areaServed: [
          { "@type": "City", name: "Rajkot" },
          { "@type": "State", name: "Gujarat" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Website development",
          "WordPress development",
          "Shopify development",
          "Flutter mobile app development",
          "Search engine optimization",
          "Meta Ads",
          "Facebook advertising",
          "Instagram advertising",
          "Digital marketing",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: brand.phone,
          email: brand.email,
          availableLanguage: ["English"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital marketing and development services",
          itemListElement: serviceCatalog.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.summary,
              url: absoluteUrl(`/services#${service.slug}`),
            },
          })),
        },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl("/"),
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-IN",
      },
    ],
  };
}

/** Plain-text answer for JSON-LD — tags out, list items on their own lines. */
function htmlToText(html: string): string {
  return html
    .replace(/<li[^>]*>/gi, "\n- ")
    .replace(/<\/(p|ol|ul)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .replace(/\n /g, "\n")
    .trim();
}

/**
 * The Rajkot office as a local business, for the Rajkot landing page. It
 * points back to the organization, so Google treats both as one company.
 */
export function localBusinessJsonLd() {
  const path = "/digital-marketing-agency-rajkot";
  return {
    "@context": "https://schema.org",
    "@type": ["ProfessionalService", "LocalBusiness"],
    "@id": `${absoluteUrl(path)}#localbusiness`,
    name: SITE_NAME,
    description:
      "Digital marketing agency in Rajkot: websites, Meta Ads, SEO and apps that help local businesses grow digitally.",
    url: absoluteUrl(path),
    image: absoluteUrl(OG_IMAGE.url),
    logo: absoluteUrl(brand.logo.src),
    telephone: brand.phone,
    email: brand.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: brand.streetAddress,
      addressLocality: brand.locality,
      addressRegion: brand.region,
      postalCode: brand.postalCode,
      addressCountry: "IN",
    },
    hasMap: brand.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Rajkot" },
      { "@type": "State", name: "Gujarat" },
    ],
    parentOrganization: { "@id": ORG_ID },
    sameAs: [brand.mapsUrl],
  };
}

export function faqJsonLd(items: { question: string; html: string }[] = faq.items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: htmlToText(item.html) },
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const full = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: full.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function servicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Creatolive services",
    itemListElement: serviceCatalog.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        serviceType: service.shortName ?? service.name,
        description: service.detail ? `${service.summary} ${service.detail}` : service.summary,
        url: absoluteUrl(`/services#${service.slug}`),
        provider: { "@id": ORG_ID },
        areaServed: ["Rajkot", "Gujarat", "India"],
      },
    })),
  };
}

export function projectJsonLd(project: {
  slug: string;
  title: string;
  summary: string;
  services: string[];
  industries: string[];
  heroImage?: string;
  thumb: string;
  liveUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${project.title} — case study`,
    headline: project.title,
    description: project.summary,
    url: absoluteUrl(`/project/${project.slug}`),
    image: absoluteUrl(project.heroImage ?? project.thumb),
    creator: { "@id": ORG_ID },
    keywords: [...project.services, ...project.industries].join(", "),
    ...(project.liveUrl ? { about: { "@type": "WebSite", name: project.title, url: project.liveUrl } } : {}),
  };
}
