/* ============================================================
   HOME PAGE CONTENT
   ------------------------------------------------------------
   Every string, link and image on the home page lives here so
   copy changes never require touching a component.

   Anything marked PLACEHOLDER is design-filler that should be
   swapped for real Creatolive material before launch.

   Service names are NOT edited here — they come from the single
   catalog in ./services-content.ts and are reused below.
   ============================================================ */

import { projects as caseStudies } from "./portfolio-content";
import { featuredServices, serviceCatalog, serviceLabels } from "./services-content";

/* ---------- Brand / contact ------------------------------- */

export const brand = {
  name: "Creatolive",
  /** Wordmark image. The artwork is a single near-white colour on transparent,
   *  so the light theme inverts it in CSS rather than loading a second file. */
  logo: {
    src: "/img/creatolive-logo.png",
    /** Descriptive alt text — this is the site's most-crawled image. */
    alt: "Creatolive — web development, mobile app, SEO and Meta Ads studio",
    width: 1536,
    height: 259,
  },
  phone: "+91 7574985477",
  phoneHref: "tel:+917574985477",
  email: "info@creatolive.com",
  emailHref: "mailto:info@creatolive.com",
  /** Shown in the footer and on the Rajkot page. Must match the Google
   *  Business Profile exactly (name, address, phone = "NAP"). */
  address: "705, Shreeji Empire Near Udgam school 80 Feet, Punit Nagar Rd, Rajkot, Gujarat 360004",
  /** The same address split up for structured data (schema.org PostalAddress). */
  streetAddress: "705, Shreeji Empire Near Udgam school 80 Feet, Punit Nagar Rd",
  locality: "Rajkot",
  region: "Gujarat",
  postalCode: "360004",
  /** Google Business Profile (share link from Google). */
  mapsUrl: "https://share.google/fOZxlyW6716fbITfq",
  copyright: `© ${new Date().getFullYear()} Creatolive. All rights reserved.`,
  /** Optional award badge shown beside the footer word-mark. */
  awardBadge: null as { src: string; alt: string; href: string } | null,
};

/* ---------- Announcement bar ------------------------------ */

/** The strip above the header. Set to null to remove the bar entirely; give
 *  it an `href` to make the whole line clickable. */
export const announcement = {
  text: "We help businesses grow digitally: website, Meta Ads and SEO in one growth plan.",
  href: "/services",
} as { text: string; href?: string } | null;

export const socials = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/creato_live/",
    icon: "/img/instagram.svg",
  },
  { label: "Facebook", href: "#", icon: "/img/facebook.svg" },
  { label: "LinkedIn", href: "#", icon: "/img/linkedin.svg" },
];

/* ---------- Navigation ------------------------------------ */

export const primaryNav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", megaMenu: "services" as const },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Blog", href: "/blog", megaMenu: "resources" as const },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const mobileNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const servicesMegaMenu = {
  title: "Digital Growth Services for Your Business",
  description:
    "At Creatolive we build the systems that grow revenue — websites and apps that convert, search visibility that compounds, and paid campaigns measured against real business outcomes.",
  /** From the catalog — see lib/services-content.ts. */
  highlights: featuredServices.map((service) => ({
    title: service.name,
    href: `/services/${service.slug}`,
    icon: service.icon,
  })),
  ctaLabel: "All Services",
  ctaHref: "/services",
};

export const resourcesMegaMenu = {
  heading: "Resources",
  headingHref: "/blog",
  links: [
    {
      label: "Blog",
      description: "Guides, insights and handy resources",
      href: "/blog",
    },
    {
      label: "Case Studies",
      description: "Success stories from our clients",
      href: "/portfolio",
    },
    {
      label: "Contact",
      description: "Get in touch for a growth plan",
      href: "/contact",
    },
    {
      label: "Careers",
      description: "Join our team: work on exciting brands",
      href: "/careers",
    },
  ],
  columns: [
    {
      heading: "Blog",
      headingHref: "/blog",
      // PLACEHOLDER — swap for real posts once the blog is live.
      items: [
        {
          title: "How Much Does a Website Cost in 2026?",
          href: "/blog",
          image: "/img/thumb-placeholder.svg",
        },
        {
          title: "A Practical Guide to Local SEO",
          href: "/blog",
          image: "/img/thumb-placeholder.svg",
        },
        {
          title: "Meta Ads: Structuring Campaigns That Scale",
          href: "/blog",
          image: "/img/thumb-placeholder.svg",
        },
      ],
    },
    {
      heading: "Case Studies",
      headingHref: "/portfolio",
      /** First three live case studies — see lib/portfolio-content.ts. */
      items: caseStudies.slice(0, 3).map((project) => ({
        title: project.title,
        href: `/project/${project.slug}`,
        image: project.thumb,
      })),
    },
  ],
};

/* ---------- Hero ------------------------------------------ */

export const hero = {
  /** Small pill above the headline. Set to null to drop it. Keep the claim to
   *  something the site can stand behind — it is the first thing read. */
  eyebrow: "Your digital growth partner" as string | null,
  title: "We help businesses grow digitally.",
  /** Words inside `title` shown in brand blue. Must match the text exactly;
   *  set to null for an all-white headline. */
  titleHighlight: "grow digitally" as string | null,
  /** Second line of the H1, set in solid brand blue on its own line (the
   *  reference hero's two-tone headline). Set to null to drop it. */
  titleAccent: null as string | null,
  text: "For industrial and service businesses: websites, Meta Ads and SEO that bring more enquiries, from one in-house team.",
  primaryCta: { label: "Get a Growth Plan", href: "/contact" },
  secondaryCta: { label: "Book a Free Call", href: "/contact" },
  /** Review badges are off until there are real ratings to point at. Add an
   *  entry here — e.g. { platform: "google", icon: "/icons/google.svg",
   *  label: "GOOGLE REVIEWS" } — and the hero renders the row again. */
  badges: [] as { platform: "google" | "clutch"; icon: string; label: string }[],
  /* Two drifting columns of work screenshots. PLACEHOLDER imagery. */
  collage: {
    columnA: [
      { src: "/img/screen-shot-2023-12-20-at-17.34.19-310x200.png", alt: "Project preview" },
      { src: "/img/screenshot-2026-03-27-at-1.35.21-pm-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.36.33-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.33.06-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.37.30-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.39.03-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.40.01-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.40.46-310x200.png", alt: "Project preview" },
    ],
    columnB: [
      { src: "/img/screen-shot-2023-12-20-at-17.41.39-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.24.37-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.42.35-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.43.57-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.44.55-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.45.39-310x200.png", alt: "Project preview" },
      { src: "/img/screen-shot-2023-12-20-at-17.46.37-310x200.png", alt: "Project preview" },
    ],
  },
};

/* ---------- Platform logos -------------------------------- */

export const platforms = {
  title: "Experts in leading web platforms",
  logos: [
    { src: "/img/wordpress-logo.wine_.svg", alt: "WordPress" },
    { src: "/img/woo-repo.svg", alt: "WooCommerce" },
    { src: "/img/shopifypartners_primary.svg", alt: "Shopify Partners" },
  ],
};

/* ---------- Our work thumbnails ----------------------------- */
/* 9:16 tiles (360 x 640) of our own work, cropped from meetkhunt.com project
   images into public/img/work. Shared by the hero wall, the package fans and
   wall, and the closing band. Mixed order: a photo, then a site page. */

const workTile = (name: string) => `/img/work/${name}.jpg`;

const WORK = [
  "aavilo-card", "aavilo-pdp-green", "airbond-card", "screen-hanson-of-sonoma",
  "anix-card", "baby-gains-2", "annex-card", "hume-advertorial-sleep",
  "baby-gains-1", "kitchen-corner-1", "baby-gains-card", "screen-aavilo",
  "cc-hume-band-cover", "hanson-1", "cc-pelsbarn-cover", "hume-calculator-bmi",
  "cc-plateful-cover", "baby-gains-before-after", "hanson-card", "kitchen-corner-fullpage",
  "hume-cover", "screen-baby-gains", "jadu-card", "hanson-2",
  "johnson-card", "aavilo-pdp-purple", "kim-lloyd-card", "hume-advertorial-tired",
  "kitchen-corner-card", "kitchen-corner-2", "luma-cover", "screen-hume-health",
  "microdot-card", "baby-gains-3", "mumma-mall-card", "hanson-before-after",
  "rizzo-card", "hume-calculator-bp", "riversol-card", "kitchen-corner-3",
  "wacky-jackys-card", "replo-card", "baby-gains-mobile", "hanson-3",
].map(workTile);

/* ---------- Hero backdrop ---------------------------------- */
/* The moving wall behind the hero: work thumbnails on a tilted 3D plane that
   rolls slowly, under a fog fade, plus a few blurred "ambient" images for
   colour. Set `tiles` to [] to turn the wall off. */

export const heroBackdrop = {
  tiles: WORK,
  ambient: ["aavilo-card", "kitchen-corner-card", "hanson-card", "jadu-card"].map(workTile),
};

/* ---------- Proof band (stats) ----------------------------- */
/* Slanted blue band of headline numbers, third section on the home page.
   `to` + `prefix` / `suffix` / `decimals` drive the count-up; the rendered
   text (`prefix + to + suffix`) is what crawlers and no-JS visitors see.
   Figures match the About page — keep both in step and only publish numbers
   you can back up. */

export type ProofStat = {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  caption: string;
};

export const proof = {
  stats: [
    {
      to: 100,
      suffix: "+",
      label: "Projects Delivered",
      caption: "Websites and campaigns that helped businesses grow online",
    },
    {
      to: 2,
      suffix: "+",
      label: "Years in Business",
      caption: "Helping businesses grow online, every single day",
    },
    {
      to: 5,
      suffix: "+",
      label: "In-House Specialists",
      caption: "Senior people doing the work, nothing subcontracted",
    },
    {
      to: 4,
      label: "Growth Services",
      caption: "Website, Meta Ads, SEO and apps run as one growth plan",
    },
  ] as ProofStat[],
  caption:
    "Every figure comes from our own project records, across work for clients in India and abroad.",
};

/* ---------- Packages / instant quote ------------------------ */
/* Ported from the design reference's "Our Packages" block, cut to our two
   offers. Each card has a stepper: `value` is the starting amount, `step`
   how much one click adds, `max` the cap, `unit` / `unitOne` the label.
   The order bar totals the selection, and "Get Instant Quote" opens
   /contact?quote=website:5,smm:12 — the form ticks the matching service and
   pre-fills the message. No prices are shown; the quote carries them.
   `fan` images fan out above the number (portrait crops). The SMM fan uses
   the reference's local-only placeholder tiles (git-ignored); images that
   fail to load are dropped, so on the live site that fan simply shrinks
   until our own social posts are added. */

export type QuotePackage = {
  id: string;
  /** What the contact form's "I Need Help With" pill is called. */
  service: string;
  title: string;
  value: number;
  step: number;
  max: number;
  unit: string;
  unitOne: string;
  /** Fan tiles per unit (default 1), so short counts still fill the fan. */
  fanPerUnit?: number;
  forText: string;
  includes: string[];
  recommended?: boolean;
  fan: string[];
};

const screenshot = (name: string) => `/img/${name}-310x200.png`;

export const packages = {
  title: "Our Packages",
  titleAccent: "Get an Instant Quote",
  intro:
    "Choose where to start growing: a website, Meta Ads, or both. Set the size you need and we'll send a growth plan with your quote.",
  items: [
    {
      id: "meta",
      service: "Meta Ads",
      title: "Meta Ads: Lead Generation",
      value: 3,
      step: 1,
      max: 12,
      unit: "Months",
      unitOne: "Month",
      fanPerUnit: 4,
      forText:
        "Businesses that want to grow with a steady flow of new enquiries from Facebook and Instagram.",
      includes: [
        "Campaign setup and local targeting",
        "Lead form and WhatsApp ads",
        "Fresh ad creatives every month",
        "Monthly lead report",
      ],
      fan: [
        "aavilo-card", "kitchen-corner-card", "hume-cover", "jadu-card",
        "baby-gains-card", "cc-pelsbarn-cover", "luma-cover", "rizzo-card",
        "cc-plateful-cover", "kim-lloyd-card", "microdot-card", "mumma-mall-card",
      ].map(workTile),
    },
    {
      id: "website",
      service: "New Website",
      title: "Website: Launch-Ready Build",
      value: 5,
      step: 1,
      max: 40,
      unit: "Pages",
      unitOne: "Page",
      forText:
        "Businesses that need a fast website that turns visitors into enquiries, on WordPress or Shopify.",
      includes: [
        "Custom design for your brand",
        "Mobile-first, fast-loading build",
        "On-page SEO setup",
        "Launch support and handover",
      ],
      recommended: true,
      fan: [
        "screen-aavilo", "screen-hanson-of-sonoma", "screen-baby-gains", "screen-hume-health",
        "aavilo-pdp-green", "kitchen-corner-fullpage", "hume-advertorial-sleep", "hanson-before-after",
        "baby-gains-before-after", "replo-card", "aavilo-pdp-purple", "hume-calculator-bmi",
      ].map(workTile),
    },
  ] as QuotePackage[],
  assurance: "Free, no-obligation growth plan and quote.",
  note: "Pricing comes with your quote.",
  noteLink: { label: "See all services", href: "/services" },
  cta: "Get Instant Quote",
  /** Background wall of thumbnails behind the cards (dimmed). */
  wall: WORK,
};

/* ---------- Formula (big mosaic number) --------------------- */
/* Layout ported from the reference "#formula": two-column header, then a
   giant number filled with a mosaic of our own work (public/img/work-mosaic.jpg,
   built from the portfolio cards and site screenshots) that pans slowly,
   then three numbered steps. `figure` should match a stat you can back up;
   100+ is the projects figure on the About page. */

export const formula = {
  title: "Every growth plan starts with 100+ projects of experience.",
  intro:
    "Every website we have launched and every campaign we have run shows us what actually grows a business online, and what gets ignored.",
  body: "So your growth plan starts from what has already worked, shaped around your business and your customers. That gives you a better chance to grow from day one.",
  figure: "100+",
  caption: "projects behind every growth plan we write",
  steps: [
    {
      title: "Start from what worked.",
      text: "Patterns pulled from sites and campaigns that delivered, not from ones that just looked good.",
    },
    {
      title: "Shape it around your business.",
      text: "Website, ads and content built around your customers, your market and your goals.",
    },
    {
      title: "Grow, then keep improving.",
      text: "Every launch starts from something proven, then we keep improving it month by month.",
    },
  ],
};

/* ---------- Closing call to action -------------------------- */
/* Last band before the footer, ported from the reference "#book-call":
   blue sunburst, headline with a serif accent, a fan of ten work tiles
   around a dashed "Your next project" card, then one CTA. The fan uses our
   own project images, so it ships as-is. `titleAccent` is set in blue
   serif italic, between `titleBefore` and `titleAfter`. */

export const closingCta = {
  titleBefore: "Ready to",
  titleAccent: "grow",
  titleAfter: "your business online?",
  fanCard: "Your growth starts here",
  fan: [
    "aavilo-card", "screen-hanson-of-sonoma", "baby-gains-card", "screen-aavilo",
    "kitchen-corner-card", "hume-cover", "screen-baby-gains", "jadu-card",
    "screen-hume-health", "hanson-card",
  ].map(workTile),
  lead: "Tell us where your business is today and we'll map out your digital growth plan, with a clear quote.",
  cta: { label: "Get a Growth Plan", href: "/contact" },
  note: "No sales pressure. Just a clear plan to grow.",
};

/* ---------- How digital marketing works (growth flow) -------- */
/* Four stages on the timeline layout ported from the reference: a card per
   stage (icon + channel chips), a curve that climbs steadily to the result
   column, an enquiry notification at the peak, then the stage copy.
   Icons are file names in public/icons/ui (Phosphor Bold, owner's library). */

export type FlowChip = { icon: string; label: string };
export type FlowStage = { icon: string; chips: FlowChip[]; key: string; text: string };

export const growthFlow = {
  title: "How we grow your business online.",
  intro:
    "Four steps, run together by one team. Each one feeds the next:",
  stages: [
    {
      icon: "magnifying-glass",
      chips: [
        { icon: "google-logo", label: "Google Search" },
        { icon: "map-pin", label: "Google Maps" },
        { icon: "star", label: "Reviews" },
      ],
      key: "1. Get found",
      text: "Buyers search for what you sell. SEO and a strong Google Business Profile put you at the top when they do.",
    },
    {
      icon: "megaphone",
      chips: [
        { icon: "facebook-logo", label: "Facebook" },
        { icon: "instagram-logo", label: "Instagram" },
        { icon: "map-pin", label: "Local targeting" },
      ],
      key: "2. Get seen",
      text: "Meta Ads show your products and services to the right people, by city, industry and interest, before they even search.",
    },
    {
      icon: "browser",
      chips: [
        { icon: "desktop", label: "Fast website" },
        { icon: "browsers", label: "Your work" },
        { icon: "shield-check", label: "Proof" },
      ],
      key: "3. Win trust",
      text: "Your website shows your products, past work, clients and certifications, so visitors feel safe getting in touch.",
    },
    {
      icon: "chat-circle-dots",
      chips: [
        { icon: "phone-call", label: "Calls" },
        { icon: "whatsapp-logo", label: "WhatsApp" },
        { icon: "envelope-simple", label: "Forms" },
      ],
      key: "4. Get enquiries",
      text: "Calls, WhatsApp messages and form leads land with you, and every month we report how you are growing and what to do next.",
    },
  ] as FlowStage[],
  toast: {
    channel: "#enquiries",
    time: "Mon 10:14",
    text: "New WhatsApp enquiry: “Please share your rates.”",
  },
};

/* ---------- Ad fatigue timeline ----------------------------- */
/* "Why your results dip every 3 weeks": four columns (thumbnails above,
   copy below) joined by a cost curve that climbs in week 3, with a team
   chat notification at the peak. Layout ported from the design reference;
   the copy is our own. Thumbnails are the reference's local-only placeholder
   tiles (git-ignored) — swap in our own ad creatives. Column 2 repeats one
   image on purpose (the same few ads taking all the spend); column 3 greys
   it out (those ads wearing out); column 4 is empty (waiting on new ones). */

const fatigueTile = workTile;

export const adFatigue = {
  title: "Why your ad results dip every 3 weeks.",
  intro:
    "If you run paid social for your brand, you have probably watched this pattern play out:",
  fresh: ["jadu-card", "rizzo-card", "luma-cover"].map(fatigueTile),
  winner: fatigueTile("hume-cover"),
  steps: [
    {
      key: "Week 1:",
      text: "Fresh creatives go live. Clicks are cheap, engagement is high and your cost per lead settles.",
    },
    {
      key: "Week 2:",
      text: "A few top ads soak up most of the budget. Frequency climbs and click-through starts to slide.",
    },
    {
      key: "Week 3:",
      text: "Your winners wear out. Cost per lead jumps and results start to slip.",
    },
    {
      key: "The Usual Fix:",
      text: "Scramble for new creatives, wait weeks on a freelancer, spend more, and lose the momentum you had built.",
    },
  ],
  toast: {
    channel: "#marketing",
    time: "Mon 9:02",
    text: "Cost per lead is up again on our best ad.",
  },
};

/* ---------- Endorsements (client quotes) -------------------- */
/* Layout ported from the design reference: three cards with a 4:5 work
   image on top, then two wider quote-only cards with an avatar.
   Clients are our real portfolio clients; the QUOTES, NAMES AND ROLES ARE
   EMPTY SLOTS. Fill them with words the client has actually said and agreed
   to publish. While `publish` is false the section renders on the dev server
   only and is left out of the production build, so a placeholder can never
   go live.
   `media` is a work image (or `video` for a muted loop); the card links to
   the case study. `logo` (with `ratio` = width / height) is optional; the
   brand name is shown as a wordmark until one is added. */

export type Endorsement = {
  brand: string;
  logo?: { src: string; ratio: number; height: number };
  quote: string;
  name: string;
  role: string;
  avatar?: string;
  media?: { image: string; video?: string; href: string; label: string };
};

export const endorsements = {
  publish: false,
  items: [
    {
      brand: "Aavilo",
      quote: "[Aavilo quote: one or two sentences, in the client's words]",
      name: "[Client name]",
      role: "[Role], Aavilo",
      media: { image: "/img/portfolio/aavilo-card.webp", href: "/project/aavilo", label: "See the Aavilo case study" },
    },
    {
      brand: "Baby Gains",
      quote: "[Baby Gains quote: one or two sentences, in the client's words]",
      name: "[Client name]",
      role: "[Role], Baby Gains",
      media: { image: "/img/portfolio/baby-gains-card.webp", href: "/project/baby-gains", label: "See the Baby Gains case study" },
    },
    {
      brand: "Hanson of Sonoma",
      quote: "[Hanson of Sonoma quote: one or two sentences, in the client's words]",
      name: "[Client name]",
      role: "[Role], Hanson of Sonoma",
      media: { image: "/img/portfolio/hanson-card.webp", href: "/project/hanson-of-sonoma", label: "See the Hanson of Sonoma case study" },
    },
    {
      brand: "Kitchen Corner",
      quote: "[Kitchen Corner quote: a longer testimonial fits here, two to four sentences on what working with us was like and what changed]",
      name: "[Client name]",
      role: "[Role], Kitchen Corner",
    },
    {
      brand: "[Client brand]",
      quote: "[Second long quote: another client in their own words, two to four sentences]",
      name: "[Client name]",
      role: "[Role], [Company]",
    },
  ] as Endorsement[],
};

/* ---------- Showcase: client logos + film ------------------ */
/* Second section on the home page, after the hero: a grey logo grid above a
   video card (teaser loops silently, "Click to watch" plays the full film).
   Logos are the clients from our company profile ("Our Portfolio" page),
   cut out as single-colour shapes in public/img/logos and painted through a
   CSS mask: grey, white on hover (the reference's treatment), so dark and
   coloured logos all read on the dark page. The film is off until we have
   our own.
   `ratio` is the logo's width / height, `height` its display height in px. */

export type ShowcaseLogo = { name: string; src: string; ratio: number; height: number };

export const showcase = {
  logosLabel: "Businesses we have worked with",
  logos: [
    { name: "Chocotown", src: "/img/logos/chocotown.png", ratio: 2.24, height: 37 },
    { name: "SGFX", src: "/img/logos/sgfx.png", ratio: 2.93, height: 32 },
    { name: "Market Live", src: "/img/logos/market-live.png", ratio: 2.81, height: 33 },
    { name: "Anix Industries", src: "/img/logos/anix-industries.png", ratio: 2.39, height: 35 },
    { name: "Kitchen Corner", src: "/img/logos/kitchen-corner.png", ratio: 2.70, height: 33 },
    { name: "Velfit", src: "/img/logos/velfit.png", ratio: 1.67, height: 42 },
    { name: "Maruti Steel", src: "/img/logos/maruti-steel.png", ratio: 1.38, height: 47 },
    { name: "Aavilo", src: "/img/logos/aavilo.png", ratio: 3.44, height: 30 },
    { name: "Baby Gains", src: "/img/logos/baby-gains.png", ratio: 0.95, height: 56 },
    { name: "Hanson of Sonoma", src: "/img/logos/hanson-of-sonoma.png", ratio: 3.04, height: 31 },
    { name: "Athletic Annex", src: "/img/logos/athletic-annex.png", ratio: 5.19, height: 26 },
    { name: "Riversol", src: "/img/logos/riversol.png", ratio: 4.59, height: 26 },
    { name: "Jadu", src: "/img/logos/jadu.png", ratio: 1.92, height: 40 },
    { name: "Buckle Me Baby", src: "/img/logos/buckle-me-baby.png", ratio: 3.24, height: 30 },
  ] as ShowcaseLogo[],
  /** Set to null to drop the video card and keep only the logos.
   *  Off until we have our own showreel — restore the block below then:
   *  { teaser: "/video/…-teaser.mp4", full: "/video/….mp4", poster: "/video/….jpg",
   *    label: "Click to watch", ariaLabel: "Play the Creatolive showreel with sound" } */
  film: null as {
    teaser: string;
    full: string;
    poster: string;
    label: string;
    ariaLabel: string;
  } | null,
};

/* ---------- Client logo marquee --------------------------- */
/* PLACEHOLDER logos — replace with your own client marks. */

export const clients = {
  title: "Trusted by growing brands",
  logos: [
    "/img/de-jour-jeans-logo.png",
    "/img/happy-travels-logo.png",
    "/img/cheap-az-logo.png",
    "/img/hey-bambu-logo.png",
    "/img/lifelong-literacy-logo.png",
    "/img/swillhouse-logo.png",
    "/img/sunsolis-legal-logo.png",
    "/img/moca-logo.png",
    "/img/powerhouse-supplements-logo.png",
    "/img/little-l-logo.png",
    "/img/lazarus-logo.png",
    "/img/road-safety-education-logo.png",
    "/img/tgc-logo.png",
    "/img/local-sauce-tours-logo.png",
    "/img/ko-homes-logo.png",
    "/img/yellow-ribbon-logo.png",
    "/img/jasecross-logo.png",
    "/img/matrak-logo.png",
    "/img/mycon-logo.png",
    "/img/the-kind-coffee-logo.png",
    "/img/piano-talent-logo.png",
    "/img/mascot-logo.png",
    "/img/the-best-of-moi-logo.png",
    "/img/international-cargo-express-logo.png",
    "/img/local-travel-planner-logo.png",
  ].map((src) => ({ src, alt: "Client logo" })),
};

/* ---------- Services (3 headline tiles) ------------------- */

export const services = {
  tagline: "Digital Growth Services",
  title: "Everything You Need to Grow Online",
  description:
    "Four services, one goal: growing your business online. We plan and run them together, so every channel brings you more customers.",
  /** The three catalog entries flagged `featured` — names come from there. */
  items: featuredServices.map((service) => ({
    title: service.name,
    icon: service.icon,
    text: service.summary,
  })),
  primaryCta: { label: "Contact Us", href: "/contact" },
  secondaryCta: { label: "Learn More", href: "/about" },
};

/* ---------- Featured projects ----------------------------- */

export const projects = {
  /** The live case studies, straight from lib/portfolio-content.ts — each card
   *  links through to its own /project/<slug> page. */
  items: caseStudies.map((project) => {
    const detail = project.sections[project.sections.length - 1];
    return {
      title: project.title,
      href: `/project/${project.slug}`,
      image: project.thumb,
      tags: project.services.slice(0, 3),
      excerpt: [project.summary, detail?.paragraphs?.[0]].filter(Boolean).join(" "),
    };
  }),
  cta: { label: "View All Projects", href: "/portfolio" },
};

/* ---------- Focus statement ------------------------------- */

export const focus = {
  tagline: "Ideal for businesses seeking growth specialists",
  title: "Focused on Performance-Driven Marketing and Development",
  paragraphs: [
    "Creatolive specialises in growth work, with a dedicated focus on delivering marketing and development that moves real business numbers.",
    "We're not a generalist studio. We don't dilute our focus across every service under the sun and hope something sticks.",
    "Instead, we go deep on the channels that compound — search, paid media and the website or app they point at. That lets us be experts in our craft and deliver the best results for our clients.",
  ],
  cta: { label: "Learn More", href: "/services" },
};

/* ---------- Core values ----------------------------------- */

export const coreValues = {
  title: "Our Core Values",
  description:
    "Our mission is to be one of the most trusted growth partners in the market. We want to help business owners everywhere reach their full potential online.",
  items: [
    {
      title: "1) Simplify for the Client",
      icon: "/icons/svc-simplify.svg",
      text: "Marketing and tech can be complex, but our constant goal is to simplify it for our clients.",
    },
    {
      title: "2) Top Quality Execution",
      icon: "/icons/svc-quality.svg",
      text: "Our team is made up of specialists with deep experience, so the quality of our work stays in the top tier.",
    },
    {
      title: "3) Team Welfare",
      icon: "/icons/svc-team.svg",
      text: "We always strive to make our workplace enjoyable and to give our team real fulfilment in the work they do.",
    },
  ],
};

/* ---------- Simplify ------------------------------------- */

export const simplify = {
  tagline: "Simplifying",
  title: "We Simplify for the Client",
  description:
    "At Creatolive we believe in simplifying the process for our clients. We do that three ways: dashboards you can actually use, direct and clear communication, and fast response times.",
  items: [
    {
      title: "User-Friendly Dashboards",
      icon: "/icons/svc-dashboard.svg",
      text: "We build custom dashboards that are easy to navigate and edit, so you can manage your site and campaigns with confidence.",
    },
    {
      title: "Direct and Clear Communication",
      icon: "/icons/svc-communication.svg",
      text: "We prioritise open, transparent communication so you're always informed and involved throughout the project.",
    },
    {
      title: "Rapid Response",
      icon: "/icons/svc-rapid.svg",
      text: "We know timely support matters, so we keep response times short and turnarounds quick on requests and questions.",
    },
  ],
  cta: { label: "Learn More", href: "/services" },
};

/* ---------- Full service list ---------------------------- */

export const serviceList = {
  tagline: "Our Services",
  title: "List of Our Marketing, Web and App Services",
  description:
    "Creatolive delivers custom web development, mobile apps, search and paid media. Our team builds advanced automations and features around your business, creating an online presence tailored to how you actually sell.",
  /** Straight from the catalog — see lib/services-content.ts. */
  items: serviceCatalog.map((service) => ({
    title: service.name,
    href: `/services/${service.slug}`,
    icon: service.icon,
    text: service.summary,
  })),
};

/* ---------- Who we are ----------------------------------- */

export const about = {
  tagline: "Who We Are",
  title: "Meet the Team at Creatolive",
  html:
    "<p>We're committed to being one of the most dependable growth partners our clients work with. Delivering exceptional results takes senior specialists rather than generalists, which is why our team sits at the heart of everything we do. Learn more about the people behind our work on our <a href=\"/about\">About page</a>.</p>",
  /** Set a real team photo here (850 x 450) and the section lays itself out
   *  as copy + image again; null keeps it as a single copy column. */
  image: null as string | null,
  primaryCta: { label: "About Us", href: "/about" },
  secondaryCta: { label: "Our Services", href: "/services" },
};

/* ---------- Testimonials --------------------------------- */
/* PLACEHOLDER — every entry below is filler so the layout can
   be reviewed. Replace with real, attributable client quotes
   (and their photos) before this page goes live.            */

const AVATAR = "/img/avatar-placeholder.svg";

export const testimonials = {
  tagline: "Client Testimonials",
  title: "What Our Clients Say",
  description:
    "Browse our client testimonials to see the results we've delivered and the feedback we've had on our work.",
  items: [
    {
      id: "t1",
      name: "Client name",
      role: "Director",
      company: "Company name",
      companyHref: "#",
      avatar: AVATAR,
      quote:
        "Add the client's testimonial here. Around three to five sentences works best — the card clamps to four lines and opens the full quote in a modal, so there is room for detail about the brief, the way the project ran and the result it produced.",
    },
    {
      id: "t2",
      name: "Client name",
      role: "Marketing Manager",
      company: "Company name",
      companyHref: "#",
      avatar: AVATAR,
      quote:
        "Add the client's testimonial here. Around three to five sentences works best — the card clamps to four lines and opens the full quote in a modal, so there is room for detail about the brief, the way the project ran and the result it produced.",
    },
    {
      id: "t3",
      name: "Client name",
      role: "Founder",
      company: "Company name",
      companyHref: "#",
      avatar: AVATAR,
      quote:
        "Add the client's testimonial here. Around three to five sentences works best — the card clamps to four lines and opens the full quote in a modal, so there is room for detail about the brief, the way the project ran and the result it produced.",
    },
    {
      id: "t4",
      name: "Client name",
      role: "Head of Growth",
      company: "Company name",
      companyHref: "#",
      avatar: AVATAR,
      quote:
        "Add the client's testimonial here. Around three to five sentences works best — the card clamps to four lines and opens the full quote in a modal, so there is room for detail about the brief, the way the project ran and the result it produced.",
    },
    {
      id: "t5",
      name: "Client name",
      role: "Operations Lead",
      company: "Company name",
      companyHref: "#",
      avatar: AVATAR,
      quote:
        "Add the client's testimonial here. Around three to five sentences works best — the card clamps to four lines and opens the full quote in a modal, so there is room for detail about the brief, the way the project ran and the result it produced.",
    },
    {
      id: "t6",
      name: "Client name",
      role: "Creative Director",
      company: "Company name",
      companyHref: "#",
      avatar: AVATAR,
      quote:
        "Add the client's testimonial here. Around three to five sentences works best — the card clamps to four lines and opens the full quote in a modal, so there is room for detail about the brief, the way the project ran and the result it produced.",
    },
  ],
  cta: { label: "More Stories", href: "/testimonials" },
};

/* ---------- Blog carousel -------------------------------- */
/* PLACEHOLDER posts until the blog is populated. */

export const blog = {
  tagline: "From the Blog",
  title: "Guides, Insights and Handy Resources",
  items: [
    {
      title: "How Much Does a Website Cost in 2026?",
      href: "/blog",
      image: "/img/14-accounting-firm-website-new-536x350.jpeg",
      excerpt:
        "Website pricing varies wildly. Here's what actually drives the number, and where a custom build pays for itself…",
      date: "May 3, 2026",
      readTime: "16 Min Read",
    },
    {
      title: "A Practical Guide to Local SEO",
      href: "/blog",
      image: "/img/embed-linkedin-posts4-536x350.jpg",
      excerpt:
        "If you sell in a city or a service area, local SEO is the highest-leverage channel you have. Start here…",
      date: "January 31, 2026",
      readTime: "7 Min Read",
    },
    {
      title: "Meta Ads: Structuring Campaigns That Scale",
      href: "/blog",
      image: "/img/chargeback-1.4-536x350.jpg",
      excerpt:
        "Most Meta accounts stall because of structure, not creative. Here's the account layout we use…",
      date: "October 18, 2025",
      readTime: "8 Min Read",
    },
    {
      title: "Choosing Between WordPress and Shopify",
      href: "/blog",
      image: "/img/4-why-you-should-avoid-wordpress-536x350.jpg",
      excerpt:
        "Both platforms are excellent — at different jobs. A straight comparison for content, catalogue and checkout…",
      date: "September 18, 2025",
      readTime: "7 Min Read",
    },
    {
      title: "Building a Brand System That Survives Growth",
      href: "/blog",
      image: "/img/sep-02.1-536x350.png",
      excerpt:
        "A logo is not a brand. Here's how we document a visual language so output stays consistent as a team scales…",
      date: "September 17, 2025",
      readTime: "6 Min Read",
    },
  ],
  cta: { label: "Read the Blog", href: "/blog" },
};

/* ---------- Marquee -------------------------------------- */

/** Short catalog labels, scrolling — see lib/services-content.ts. */
export const marqueeItems = serviceLabels;

/* ---------- FAQ ------------------------------------------ */

export const faq = {
  title: "FAQ",
  items: [
    {
      question: "What sets Creatolive apart from other agencies?",
      html: `<p>Three things distinguish us from most agencies:</p>
        <ol>
          <li><strong>Specialists, not generalists:</strong> our team is made up of senior practitioners in the specific channels we sell, so the quality of the work stays in the top tier.</li>
          <li><strong>A defined process:</strong> we've built a set of processes and project guarantees, refined over years of client work, that set a standard you won't find elsewhere.</li>
          <li><strong>Strictly in-house:</strong> we don't rely on third-party outsourcing. An in-house team means focused attention and consistent quality on every project.</li>
        </ol>`,
    },
    {
      question: "Can you show examples of work you've delivered?",
      html: `<p>Absolutely — head to our <a href="/portfolio">portfolio page</a> to see the range of projects we've delivered, from ecommerce builds to full brand systems.</p>
        <p>If you have a question about any particular project, feel free to <a href="/contact">get in touch</a>.</p>`,
    },
    {
      question: "How much does a project cost?",
      html: `<p>Pricing depends on three things:</p>
        <ol>
          <li><strong>Scope:</strong> the number of templates, integrations and custom features involved.</li>
          <li><strong>Complexity:</strong> bespoke functionality and third-party systems take longer than standard builds.</li>
          <li><strong>Ongoing support:</strong> whether you want a monthly retainer for maintenance, content and campaign management.</li>
        </ol>
        <p>We work to clear, package-based pricing rather than open-ended hourly billing. <a href="/contact">Book a consult</a> and we'll scope your project and quote it properly.</p>`,
    },
    {
      question: "How long does a project take?",
      html: `<p>Most website projects run between 4 and 12 weeks. The timeline is driven by:</p>
        <ol>
          <li><strong>Project complexity:</strong> more templates and integrations mean more build time.</li>
          <li><strong>Content delivery:</strong> how quickly we receive copy, images and brand assets.</li>
          <li><strong>Feedback cycles:</strong> how fast we can move through review rounds together.</li>
        </ol>`,
    },
    {
      question: "What kind of support and maintenance do you offer?",
      html: `<p>We offer support packages tailored to the project:</p>
        <ol>
          <li><strong>Monthly maintenance:</strong> platform and plugin updates, backups, uptime and health monitoring.</li>
          <li><strong>Advanced support retainers:</strong> ongoing feature work and new pages alongside a roadmap for upcoming projects.</li>
          <li><strong>Campaign management:</strong> continuous SEO, social and paid-media work with monthly reporting.</li>
        </ol>`,
    },
  ],
};

/* ---------- Footer -------------------------------------- */

export const footer = {
  columns: [
    {
      heading: "Company",
      twoUp: true,
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Portfolio", href: "/portfolio" },
        { label: "Contact", href: "/contact" },
        { label: "Rajkot Office", href: "/digital-marketing-agency-rajkot" },
        { label: "Blog", href: "/blog" },
        { label: "Careers", href: "/careers" },
        { label: "Reviews", href: "/testimonials" },
        { label: "Packages", href: "/packages" },
      ],
    },
    {
      heading: "Services",
      twoUp: false,
      /** Detail pages are unbuilt, so each service points at its own tile on
       *  the hub page instead of a `/services/<slug>` 404 — see lib/routes.ts. */
      links: serviceCatalog.map((service) => ({
        label: service.name,
        href: `/services#${service.slug}`,
      })),
    },
    {
      heading: "Industries",
      twoUp: false,
      links: [
        { label: "Service Businesses", href: "/industry/service-businesses" },
        { label: "D2C & Ecommerce", href: "/industry/ecommerce" },
        { label: "Startups & SMEs", href: "/industry/startups" },
        { label: "Creators & Coaches", href: "/industry/creators" },
        { label: "Real Estate", href: "/industry/real-estate" },
        { label: "Education", href: "/industry/education" },
      ],
    },
  ],
  contactHeading: "Contact",
  /** PLACEHOLDER — add your real award / directory badges here. */
  badges: [] as { src: string; alt: string }[],
};
