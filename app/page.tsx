import Hero from "@/components/home/Hero";
import Showcase from "@/components/home/Showcase";
import ProofBand from "@/components/home/ProofBand";
import Endorsements from "@/components/home/Endorsements";
import Packages from "@/components/home/Packages";
import AdFatigue from "@/components/home/AdFatigue";
import GrowthFlow from "@/components/home/GrowthFlow";
import ClosingCta from "@/components/home/ClosingCta";
import Formula from "@/components/home/Formula";
import Platforms from "@/components/home/Platforms";
import Clients from "@/components/home/Clients";
import TileSection from "@/components/home/TileSection";
import Projects from "@/components/home/Projects";
import Focus from "@/components/home/Focus";
import Simplify from "@/components/home/Simplify";
import ServiceList from "@/components/home/ServiceList";
import AboutTeam from "@/components/home/AboutTeam";
import Testimonials from "@/components/home/Testimonials";
import BlogCarousel from "@/components/home/BlogCarousel";
import Marquee from "@/components/home/Marquee";
import Faq from "@/components/home/Faq";
import JsonLd from "@/components/JsonLd";
import { coreValues, services } from "@/lib/home-content";
import { faqJsonLd } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      {/* FAQ structured data goes with the FAQ section; both are off the
          home page now (Google wants FAQ markup to match visible content). */}
      {/* <JsonLd data={faqJsonLd()} /> */}
      <Hero />

      {/* Client logos + video card. Placeholder content, see `showcase` in
          lib/home-content.ts. */}
      <Showcase />
      <ProofBand />

      {/* Our Services — kept high so visitors see what we do early. All four
          live services fit in a 2 x 2 grid, which is why the fuller
          ServiceList section further down stays off; it would repeat them. */}
      <TileSection
        tagline={services.tagline}
        title={services.title}
        description={services.description}
        items={services.items}
        columns={2}
        align="left"
        primaryCta={services.primaryCta}
        secondaryCta={services.secondaryCta}
        className="section--full"
      />

      {/* Instant quote: website + social media packages. */}
      <Packages />
      <Endorsements />
      {/* "Why your ad results dip every 3 weeks" — replaced by the growth flow. */}
      {/* <AdFatigue /> */}
      <GrowthFlow />
      <Formula />

      {/* "Experts in leading web platforms" — taken off the page. */}
      {/* <Platforms /> */}

      {/* Client logo marquee — the marks are template filler, not Creatolive
          clients. Restore once there are real logos to show. */}
      {/* <Clients /> */}


      {/* Featured projects — taken off the home page for now; the work
          lives on /portfolio. */}
      {/* <Projects /> */}
      {/* "Focused on Performance-Driven Marketing" — taken off the home page. */}
      {/* <Focus /> */}

      {/* "Our Core Values" — taken off the home page. */}
      {/* <TileSection
        title={coreValues.title}
        description={coreValues.description}
        items={coreValues.items}
        surface="deep"
      /> */}

      {/* "We Simplify for the Client" — taken off the home page. */}
      {/* <Simplify /> */}

      {/* Duplicates the services grid above while the catalog is four
          entries. Restore once there are more. */}
      {/* <ServiceList /> */}
      {/* "Meet the Team" — taken off the home page. */}
      {/* <AboutTeam /> */}

      {/* "Client Testimonials" — hidden; the quotes are still placeholder filler. */}
      {/* <Testimonials /> */}
      {/* Blog carousel — placeholder posts and thumbnails, and /blog is not
          built yet. Restore when the blog is live. */}
      {/* <BlogCarousel /> */}
      {/* Scrolling services marquee — taken off the home page. */}
      {/* <Marquee /> */}
      {/* FAQ — taken off the home page (still on /services and /contact). */}
      {/* <Faq /> */}

      {/* Closing call to action, last band before the footer. */}
      <ClosingCta />
    </>
  );
}
