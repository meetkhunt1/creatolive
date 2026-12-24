import type { Metadata } from "next";
import Link from "next/link";
import AboutStory from "@/components/about/AboutStory";
import AboutCredentials from "@/components/about/AboutCredentials";
import AboutProcess from "@/components/about/AboutProcess";
import TeamGrid from "@/components/about/TeamGrid";
import Clients from "@/components/home/Clients";
import CtaBand from "@/components/portfolio/CtaBand";
import { aboutClosing, aboutIntro, aboutStats } from "@/lib/about-content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us — Digital Growth Agency",
  description:
    "Creatolive helps businesses grow digitally with websites, Meta Ads, SEO and apps, from one in-house team based in Rajkot. See who we are and how we work.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <section className="about-ed section--full" aria-labelledby="about-ed-title">
        <div className="container">
          <div className="about-ed__head">
            <p className="tagline about-ed__tag">{aboutIntro.tagline}</p>
            <h1 className="about-ed__title" id="about-ed-title">
              We Help Businesses <em>Grow Digitally</em>
            </h1>
            <p className="about-ed__lead">{aboutIntro.paragraphs[0]}</p>
          </div>

          <div className="about-ed__media">
            <div className="about-ed__reel">
              <img src="/img/work/screen-aavilo.jpg" alt="Aavilo website project" />
              <img src="/img/work/screen-hanson-of-sonoma.jpg" alt="Hanson of Sonoma project" />
              <img src="/img/work/screen-hume-health.jpg" alt="Hume Health project" />
              <img src="/img/work/screen-baby-gains.jpg" alt="Baby Gains project" />
            </div>
          </div>

          <dl className="about-ed__stats" aria-label="Creatolive by the numbers">
            {aboutStats.map((stat) => (
              <div className="about-ed__stat" key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
            <div className="about-ed__stat about-ed__stat--cta">
              <dt>In-house</dt>
              <dd>
                <Link href="/contact">Let&apos;s Chat &rarr;</Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <AboutStory />
      <AboutCredentials />
      <AboutProcess />

      {/* "Our Core Values" — taken off this page; it still runs on the home
          page, where it is not preceded by the process tiles. */}

      {/* "Our Team" — hidden until there are real names and photos. */}
      {/* <TeamGrid /> */}

      {/* Client logo marquee — placeholder marks, see app/page.tsx. */}
      {/* <Clients /> */}

      <CtaBand
        title={aboutClosing.title}
        subtitle={aboutClosing.description}
        primaryCta={aboutClosing.primaryCta}
        secondaryCta={aboutClosing.secondaryCta}
        className="section--full about-cta"
      />
    </>
  );
}
