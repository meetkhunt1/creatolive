import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import TopBar from "@/components/layout/TopBar";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollTop from "@/components/layout/ScrollTop";
import MetaPixel from "@/components/layout/MetaPixel";
import JsonLd from "@/components/JsonLd";
import {
  DEFAULT_DESCRIPTION,
  OG_IMAGE,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
} from "@/lib/seo";
import "./globals.css";

// Self-hosted from app/fonts — no request leaves the site for a font file.
// General Sans (Fontshare, ITF Free Font License) carries body and headings,
// Instrument Serif Italic the accent words, JetBrains Mono the small labels.
const generalSans = localFont({
  src: [
    { path: "./fonts/GeneralSans-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/GeneralSans-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/GeneralSans-Semibold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/GeneralSans-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-general-sans",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

const instrumentSerif = localFont({
  src: [{ path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" }],
  variable: "--font-instrument-serif",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "serif"],
});

const jetbrainsMono = localFont({
  src: [{ path: "./fonts/JetBrainsMono-Variable.woff2", weight: "400 600", style: "normal" }],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
  fallback: ["ui-monospace", "SF Mono", "Menlo", "Consolas", "monospace"],
});

/** Browser chrome (mobile address bar) matches the page background. */
export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Growth Agency: Websites, Meta Ads & SEO | Creatolive",
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Digital Marketing",
  keywords: [
    "digital marketing agency in Rajkot",
    "digital marketing agency Rajkot",
    "website development Rajkot",
    "Meta Ads agency Rajkot",
    "SEO services Rajkot",
    "digital marketing agency",
    "web development company",
    "website development",
    "Shopify development",
    "WordPress development",
    "Flutter app development",
    "SEO services",
    "Meta Ads agency",
    "Facebook ads",
    "Instagram ads",
    "Rajkot",
    "Gujarat",
    "India",
  ],
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    url: "/",
    title: "Digital Growth Agency: Websites, Meta Ads & SEO | Creatolive",
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Growth Agency: Websites, Meta Ads & SEO | Creatolive",
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Font variables sit on <html> because the tokens in :root reference them.
  return (
    <html
      lang="en-IN"
      className={`${generalSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {/* Lifted out of the flow so the page background runs behind it —
            see `.page-top` in app/styles/header.css. */}
        <div className="page-top">
          <TopBar />
          <SiteHeader />
        </div>
        <main id="main">{children}</main>
        <SiteFooter />
        <ScrollTop />
        <MetaPixel />
        <JsonLd data={organizationJsonLd()} />
      </body>
    </html>
  );
}
