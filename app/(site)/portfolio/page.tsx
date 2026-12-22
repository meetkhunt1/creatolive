import type { Metadata } from "next";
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
      <section className="page-intro">
        <div className="container">
          <div className="page-intro__grid">
            <div>
              <h1 className="title page-intro__title">{portfolioIntro.title}</h1>
              <p>{portfolioIntro.description}</p>
            </div>
            <div />
          </div>
        </div>
      </section>

      <ProjectArchive />
      <CtaBand />
    </>
  );
}
