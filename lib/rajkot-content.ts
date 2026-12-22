/* ============================================================
   RAJKOT LANDING PAGE — /digital-marketing-agency-rajkot
   ------------------------------------------------------------
   The page built to rank for "digital marketing agency in Rajkot"
   while the home page stays generic. Keep this copy specific to
   Rajkot (local buyers, local industries, the office, local FAQ):
   a page that only swaps a city name into home-page copy is the
   kind of thin page Google ignores.

   Icons are file names in public/icons/ui (Phosphor Bold, from the
   owner's icon library).
   ============================================================ */

export const RAJKOT_PATH = "/digital-marketing-agency-rajkot";

export const rajkotIntro = {
  tagline: "Rajkot, Gujarat",
  title: "Digital Marketing Agency in Rajkot",
  paragraphs: [
    "Creatolive is a digital marketing agency in Rajkot that helps local businesses grow digitally. From our office on Punit Nagar Road, we build websites, run Meta Ads and SEO, and develop apps for manufacturers, suppliers and service businesses across Rajkot and Gujarat.",
    "Because we are local, you meet the team that does the work, review your plan in person and get answers the same day.",
  ],
  primaryCta: { label: "Get a Growth Plan", href: "/contact" },
  secondaryCta: { label: "Call +91 7574985477", href: "tel:+917574985477" },
};

export const rajkotIndustries = {
  tagline: "Who We Help",
  title: "Growing Rajkot's Businesses Online",
  description:
    "Rajkot runs on engineering, manufacturing and trade, alongside a fast-growing services sector. Here is what digital growth looks like for each.",
  items: [
    {
      icon: "factory",
      title: "Manufacturers",
      text: "A website with your full product range and capabilities, plus ads that reach buyers and distributors beyond your current network.",
    },
    {
      icon: "gear",
      title: "Engineering & Machinery",
      text: "Product pages with specs and applications that rank on Google, and enquiry forms that let buyers send drawings and requirements.",
    },
    {
      icon: "engine",
      title: "Auto Parts & Components",
      text: "Catalogue-style sites and campaigns aimed at dealers, workshops and OEM buyers across India.",
    },
    {
      icon: "truck",
      title: "Industrial Suppliers & Traders",
      text: "Show up when buyers search for what you supply in Rajkot, and turn those searches into calls and WhatsApp enquiries.",
    },
    {
      icon: "stethoscope",
      title: "Clinics & Healthcare",
      text: "A Google Business Profile with reviews, a trustworthy website and local ads that bring in new patients.",
    },
    {
      icon: "buildings",
      title: "Real Estate & Construction",
      text: "Project pages and lead-focused Meta Ads that bring enquiries from serious buyers in and around Rajkot.",
    },
  ],
};

export const rajkotServices = {
  tagline: "Our Services in Rajkot",
  title: "Digital Marketing Services for Rajkot Businesses",
  items: [
    {
      icon: "browser",
      title: "Website Development in Rajkot",
      text: "Fast websites with your product catalogue, certifications and an enquiry form, so buyers who find you can trust you and contact you in one tap.",
    },
    {
      icon: "megaphone",
      title: "Meta Ads in Rajkot",
      text: "Facebook and Instagram campaigns targeted to Rajkot, Gujarat or all of India, with lead forms and WhatsApp ads that bring enquiries straight to your phone.",
    },
    {
      icon: "magnifying-glass",
      title: "SEO in Rajkot",
      text: "Rank for the searches your buyers make, like \u201cmanufacturer in Rajkot\u201d, with on-page SEO, a properly set up Google Business Profile and local content.",
    },
    {
      icon: "device-mobile",
      title: "App Development in Rajkot",
      text: "Flutter apps for your dealers, distributors and customers, shipped to Android and iOS from one codebase.",
    },
  ],
};

export const rajkotWhyLocal = {
  tagline: "Why a Local Agency",
  title: "Your Growth Team, Right Here in Rajkot",
  items: [
    {
      icon: "handshake",
      title: "Meet us in person",
      text: "Our office is at Shreeji Empire on 80 Feet Road. Drop in, meet the people doing the work and plan your growth face to face.",
    },
    {
      icon: "map-pin",
      title: "We know the local market",
      text: "We work with Rajkot businesses and understand how local buyers search, compare and decide, from industrial buyers to families choosing a clinic.",
    },
    {
      icon: "users-three",
      title: "One in-house team",
      text: "Your website, ads and SEO are handled by the same team under one roof, with no outsourcing and no handoffs between agencies.",
    },
  ],
};

export const rajkotVisit = {
  tagline: "Visit Us",
  title: "Our Rajkot Office",
  text: "Come and see us, or call ahead and we will set aside time to walk through your growth plan.",
  /** Google Maps embed, searched by business name + address. */
  mapEmbed:
    "https://maps.google.com/maps?q=Creatolive%2C%20705%20Shreeji%20Empire%2C%20Punit%20Nagar%20Rd%2C%20Rajkot%2C%20Gujarat%20360004&z=16&output=embed",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=Creatolive%2C%20705%20Shreeji%20Empire%2C%20Punit%20Nagar%20Rd%2C%20Rajkot%2C%20Gujarat%20360004",
};

export const rajkotFaq = {
  title: "Digital Marketing in Rajkot: FAQ",
  items: [
    {
      question: "How much does digital marketing cost in Rajkot?",
      html: "<p>It depends on what you need. A website is a one-time project priced by its pages and features. Meta Ads and SEO run as monthly plans, with your ad budget paid separately. Use the instant quote on our <a href=\"/\">home page</a> or <a href=\"/contact\">book a free call</a> and we will give you a clear, fixed price.</p>",
    },
    {
      question: "Do you only work with businesses in Rajkot?",
      html: "<p>No. We are based in Rajkot and work with many local businesses, but we also build websites and run campaigns for clients across Gujarat, India and abroad.</p>",
    },
    {
      question: "Can I meet your team in person?",
      html: "<p>Yes. Our office is at 705, Shreeji Empire, near Udgam School, 80 Feet Road, Punit Nagar Road, Rajkot. Call <a href=\"tel:+917574985477\">+91 7574985477</a> to book a time.</p>",
    },
    {
      question: "Do you work with industrial and manufacturing businesses?",
      html: "<p>Yes. Many Rajkot businesses are manufacturers, engineering firms and suppliers. We build websites with product catalogues and run lead-focused campaigns aimed at the buyers they want to reach.</p>",
    },
    {
      question: "How long before I see results?",
      html: "<p>Meta Ads can start bringing enquiries within the first weeks of a campaign. SEO takes longer, usually a few months, because rankings build over time. A new website typically takes a few weeks to build, depending on its size.</p>",
    },
  ],
};

export const rajkotClosing = {
  title: "Ready to grow your Rajkot business online?",
  subtitle: "Get a free digital growth plan from a team just down the road.",
  primaryCta: { label: "Get a Growth Plan", href: "/contact" },
  secondaryCta: { label: "See Our Work", href: "/portfolio" },
};
