import type { Viewport } from "next";
import SiteShell from "@/components/layout/SiteShell";

/** Browser chrome (mobile address bar) matches the dark site background.
 *  Kept to the site pages; landing pages set their own. */
export const viewport: Viewport = {
  themeColor: "#07080a",
  colorScheme: "dark",
};

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell>{children}</SiteShell>;
}
