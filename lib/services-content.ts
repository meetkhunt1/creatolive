/**
 * THE SERVICES CATALOG — single source of truth.
 *
 * Every place a service is named on this site reads from `serviceCatalog`
 * below: the /services page, the home page's three headline tiles, the full
 * service list, the scrolling marquee and the footer. Rename a service here
 * and it changes everywhere at once — nothing else needs touching.
 *
 * `slug` feeds the future /services/<slug> detail pages. Those are not built
 * yet, so nothing links to them (see lib/routes.ts); the slugs are recorded
 * now so the links come alive the moment those pages exist.
 */

export type Service = {
  /** URL segment for the future detail page. */
  slug: string;
  /** Display name — the field to change when the service list is finalised. */
  name: string;
  /** Compact label for the marquee and other tight spaces. Falls back to name. */
  shortName?: string;
  icon: string;
  /** One-line summary used on the services page and the full home list. */
  summary: string;
  /** Longer pitch shown on the services page beneath the summary. */
  detail?: string;
  /** Set on the three services promoted to the home page hero tiles. */
  featured?: boolean;
};

export const serviceCatalog: Service[] = [
  {
    slug: "website-development",
    name: "Website Development",
    shortName: "Web Development",
    icon: "/icons/svc-custom-web.svg",
    summary:
      "Fast WordPress and Shopify websites that turn visitors into enquiries: the base every other growth channel points to.",
    detail:
      "We build on the platform that suits how you actually sell, then hand it over documented and easy for your team to run without us.",
    featured: true,
  },
  {
    slug: "meta-ads",
    name: "Meta Ads",
    icon: "/icons/svc-travel.svg",
    summary:
      "Facebook and Instagram campaigns that put you in front of local buyers and bring steady enquiries, judged on leads, not likes.",
    detail:
      "Creatives are tested and refreshed every month, and every campaign is reported against enquiries and revenue, not reach.",
    featured: true,
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    shortName: "Mobile Apps",
    icon: "/icons/svc-woo-plugin.svg",
    summary:
      "Cross-platform Flutter apps that keep customers coming back, shipped to both stores from one maintainable codebase.",
    detail:
      "One codebase for iOS and Android keeps the build affordable and every later change lands on both platforms at once.",
    featured: true,
  },
  {
    slug: "search-engine-optimization",
    name: "Search Engine Optimization (SEO)",
    shortName: "SEO",
    icon: "/icons/svc-wp-dev.svg",
    summary:
      "Local and national SEO that gets you found on Google when buyers search, and keeps bringing traffic month after month.",
    detail:
      "Technical fixes first, then the content plan — the order that gets pages ranking instead of just published.",
    featured: true,
  },
];

/**
 * PARKED — written and ready, but not offered on the site yet. The plan is to
 * bring these back as the portfolio grows. To launch one, move its entry up
 * into `serviceCatalog` above; every section that lists services picks it up.
 */
export const plannedServices: Service[] = [
  {
    slug: "social-media-marketing",
    name: "Social Media Management",
    shortName: "Social Media",
    icon: "/icons/svc-woo-site.svg",
    summary:
      "Instagram, Facebook and LinkedIn managed end to end — reels, stories and engagement that build a real audience.",
    detail:
      "A posting rhythm you can sustain, with the creative produced in batches so the calendar never runs dry.",
  },
  {
    slug: "google-ads",
    name: "Google Ads",
    icon: "/icons/svc-shopify-theme.svg",
    summary:
      "Search, display and shopping campaigns structured for intent, with conversion tracking wired up properly from day one.",
    detail:
      "Accounts are structured around buying intent, so budget concentrates on the searches that actually convert.",
  },
  {
    slug: "brand-identity",
    name: "Branding & Identity Design",
    shortName: "Brand Identity",
    icon: "/icons/svc-dashboard.svg",
    summary:
      "Logo and visual language, brand guidelines and rebranding strategy — an identity that holds together across every channel.",
    detail:
      "You get the working files and a guideline document, so the brand stays consistent whoever picks it up next.",
  },
  {
    slug: "ecommerce-development",
    name: "Ecommerce Development",
    shortName: "Ecommerce",
    icon: "/icons/svc-ecommerce.svg",
    summary:
      "Storefronts on WooCommerce and Shopify built to convert, with the integrations your operations team actually needs.",
    detail:
      "Stock, shipping and accounting connected up front, so launch day does not create a manual data-entry job.",
  },
];

/** Look a service up by slug. */
export function getService(slug: string) {
  return serviceCatalog.find((service) => service.slug === slug);
}

/** The three services promoted on the home page. */
export const featuredServices = serviceCatalog.filter((service) => service.featured);

/** Compact labels, used by the marquee and tag chips. */
export const serviceLabels = serviceCatalog.map((service) => ({
  label: service.shortName ?? service.name,
  href: `/services/${service.slug}`,
}));

/* ---------- /services page copy ---------------------------- */

export const servicesIntro = {
  title: "Digital Growth Services, Built Around Your Business",
  description:
    "Creatolive helps businesses grow digitally. We go deep on the channels that compound — search, Meta Ads and the website they point to — and run them as one growth plan rather than separate line items.",
};

export const servicesOverview = {
  tagline: "What We Do",
  title: "Four Services, One Goal: Your Growth",
  description:
    "Every service below is run by someone senior in that discipline, and every one is measured by the same thing: how much it grows your business.",
};

/** "How we work" — the delivery process shown on the services page. */
export const servicesProcess = {
  tagline: "How We Work",
  title: "A Clear Path From First Call to Growth",
  description:
    "No open-ended hourly billing and no vanishing project manager. You get a scope, a price and a named person to talk to.",
  steps: [
    {
      title: "Discovery & Growth Plan",
      icon: "/icons/svc-communication.svg",
      text: "We start by understanding your business and where growth should come from. You leave the first call with a written plan and a fixed price, not an estimate that drifts.",
    },
    {
      title: "Build & Launch",
      icon: "/icons/svc-quality.svg",
      text: "Work lands in reviewable stages so you see progress as it happens and can redirect early, while changes are still cheap to make.",
    },
    {
      title: "Grow & Improve",
      icon: "/icons/svc-rapid.svg",
      text: "After launch we track what is working and keep improving it, with a clear growth report every month and quick answers in between.",
    },
  ],
};

export const servicesClosing = {
  title: "Not sure where to start growing?",
  description:
    "Tell us where your business is today and we will tell you honestly which channel will grow it fastest, including when the answer is that you do not need us yet.",
  primaryCta: { label: "Book a Free Call", href: "/contact" },
  secondaryCta: { label: "See Our Work", href: "/portfolio" },
};
