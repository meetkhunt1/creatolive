import TopBar from "@/components/layout/TopBar";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import ScrollTop from "@/components/layout/ScrollTop";
import "@/app/globals.css";

/** Header, footer and global styles shared by every regular site page. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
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
    </>
  );
}
