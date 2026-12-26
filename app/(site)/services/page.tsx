import type { Metadata } from "next";
import Link from "next/link";
import ServiceShowcase from "@/components/services/ServiceShowcase";
import ServicesProcess from "@/components/services/ServicesProcess";
import Faq from "@/components/home/Faq";
import Clients from "@/components/home/Clients";
import CtaBand from "@/components/portfolio/CtaBand";
import {
  serviceCatalog,
  servicesClosing,
  servicesIntro,
  servicesOverview,
} from "@/lib/services-content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, servicesJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Digital Growth Services: Websites, Meta Ads & SEO",
  description:
    "Websites, Meta Ads, SEO and mobile apps that help businesses grow digitally, planned and run by Creatolive as one growth plan.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <JsonLd data={servicesJsonLd()} />
      <JsonLd data={faqJsonLd()} />
      <section className="svc-hero section--full" aria-labelledby="svc-hero-title">
        <div className="container">
          <div className="svc-hero__head">
            <div>
              <p className="tagline">{servicesOverview.tagline}</p>
              <h1 className="svc-hero__title" id="svc-hero-title">
                Digital Growth Services, Built Around <em>Your Business</em>
              </h1>
            </div>
            <div className="svc-hero__aside">
              <p className="svc-hero__desc">{servicesIntro.description}</p>
              <Link className="btn btn--primary btn--hero" href="/contact">
                Get a Growth Plan
              </Link>
            </div>
          </div>

          <nav className="svc-hero__jump" aria-label="Jump to service">
            {serviceCatalog.map((service, idx) => (
              <a
                className="svc-hero__pill"
                key={service.slug}
                href={`#${service.slug}`}
              >
                <span className="svc-hero__pill-left">
                  <span className="svc-hero__pill-idx">0{idx + 1}</span>
                  <span>{service.shortName ?? service.name}</span>
                </span>
                <span className="svc-hero__pill-arrow" aria-hidden="true">
                  &darr;
                </span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <ServiceShowcase />
      <ServicesProcess />

      {/* Client logo marquee — placeholder marks, see app/page.tsx. */}
      {/* <Clients /> */}
      <Faq variant="plain" className="section--full" />

      <CtaBand
        title={servicesClosing.title}
        subtitle={servicesClosing.description}
        primaryCta={servicesClosing.primaryCta}
        secondaryCta={servicesClosing.secondaryCta}
        className="section--full about-cta"
      />
    </>
  );
}
