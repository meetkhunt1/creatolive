import type { Metadata } from "next";
import Link from "next/link";
import ProjectArchive from "@/components/portfolio/ProjectArchive";
import CtaBand from "@/components/portfolio/CtaBand";
import { portfolioIntro, projects } from "@/lib/portfolio-content";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio — Website, Shopify & Ecommerce Case Studies",
  description:
    "Work by Creatolive, a Rajkot digital marketing agency helping businesses grow digitally: websites, Shopify stores, landing pages and brand builds.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Portfolio", path: "/portfolio" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Creatolive portfolio",
          url: absoluteUrl("/portfolio"),
          hasPart: projects.map((p) => ({
            "@type": "CreativeWork",
            name: p.title,
            description: p.summary,
            url: absoluteUrl(`/project/${p.slug}`),
          })),
        }}
      />
      <section className="pf-hero section--full" aria-labelledby="pf-hero-title">
        <div className="container">
          <div className="pf-hero__grid">
            <div>
              <p className="tagline">Our Work</p>
              <h1 className="pf-hero__title" id="pf-hero-title">
                Selected <em>Work</em> &amp; Case Studies
              </h1>
            </div>
            <div className="pf-hero__aside">
              <p className="pf-hero__desc">{portfolioIntro.description}</p>
              <div className="pf-hero__actions">
                <Link className="btn btn--primary btn--hero" href="/contact">
                  Start a Project
                </Link>
                <span className="pf-hero__count">
                  {String(projects.length).padStart(2, "0")} PROJECTS
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectArchive />
      <CtaBand className="section--full about-cta" />
    </>
  );
}
