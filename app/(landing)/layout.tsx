/**
 * Layout for standalone ad landing pages: no site header or footer and no
 * global site stylesheet. Each page imports its own CSS, scoped under `.lp`.
 *
 * The landing pages use Inter, which is self-hosted from /public/landing/meta-ads/fonts
 * (see the @font-face rules in meta-ads/landing.css) rather than loaded through
 * next/font/google: Google started serving the CI build a font URL that
 * next/font can't parse, which broke the deploy.
 */
export default function LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
