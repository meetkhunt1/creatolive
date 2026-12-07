import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import MetaPixel from "@/components/layout/MetaPixel";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Marketing & Web Development Agency | Creatolive",
  description:
    "Creatolive is a result-oriented digital marketing agency. We help ambitious brands scale with web and app development, SEO, Google/Meta ads, social media and branding.",
};

/**
 * Root layout: only what every page shares, the <html> shell, fonts and the
 * Meta Pixel. The site chrome (header, footer, global styles) lives in
 * app/(site)/layout.tsx; standalone ad landing pages live in app/(landing)/
 * and bring their own styles, so the two never mix.
 */
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // Font variables sit on <html> because the tokens in :root reference them.
  return (
    <html lang="en-US" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
