import type { Metadata } from "next";
import Faq from "@/components/home/Faq";
import CtaBand from "@/components/portfolio/CtaBand";
import JsonLd from "@/components/JsonLd";
import { brand } from "@/lib/home-content";
import {
  RAJKOT_PATH,
  rajkotClosing,
  rajkotFaq,
  rajkotIndustries,
  rajkotIntro,
  rajkotServices,
  rajkotVisit,
  rajkotWhyLocal,
} from "@/lib/rajkot-content";
import { breadcrumbJsonLd, faqJsonLd, localBusinessJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Digital Marketing Agency in Rajkot",
  description:
    "Creatolive is a digital marketing agency in Rajkot helping local businesses grow digitally with websites, Meta Ads, SEO and apps. Visit us on Punit Nagar Road.",
  path: RAJKOT_PATH,
});

/** Library icon painted through a mask, so it takes the brand colour. */
function Icon({ name }: { name: string }) {
  return (
    <span
      className="rk-icon"
      aria-hidden="true"
      style={{ "--icon": `url(/icons/ui/${name}.svg)` } as React.CSSProperties}
    />
  );
}

type Card = { icon: string; title: string; text: string };

function CardGrid({ items, columns }: { items: Card[]; columns: 2 | 3 }) {
  return (
    <div className={`rk-grid rk-grid--${columns}`}>
      {items.map((item) => (
        <article className="rk-card" key={item.title}>
          <Icon name={item.icon} />
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

function SectionHead({ tagline, title, description }: { tagline: string; title: string; description?: string }) {
  return (
    <div className="section-header section-header--center">
      <p className="tagline">{tagline}</p>
      <h2 className="title">{title}</h2>
      {description ? <p className="description">{description}</p> : null}
    </div>
  );
}

export default function RajkotPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Digital Marketing Agency in Rajkot", path: RAJKOT_PATH }])} />
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={faqJsonLd(rajkotFaq.items)} />

      <section className="page-intro">
        <div className="container">
          <div className="page-intro__grid">
            <div>
              <p className="tagline">{rajkotIntro.tagline}</p>
              <h1 className="title page-intro__title">{rajkotIntro.title}</h1>
              {rajkotIntro.paragraphs.map((text) => (
                <p key={text.slice(0, 28)}>{text}</p>
              ))}
              <div className="btn-row btn-row--left">
                <a className="btn btn--primary" href={rajkotIntro.primaryCta.href}>
                  {rajkotIntro.primaryCta.label}
                </a>
                <a className="btn btn--secondary" href={rajkotIntro.secondaryCta.href}>
                  {rajkotIntro.secondaryCta.label}
                </a>
              </div>
            </div>
            <div />
          </div>
        </div>
      </section>

      <section className="section--full rk-section">
        <SectionHead {...rajkotIndustries} />
        <CardGrid items={rajkotIndustries.items} columns={3} />
      </section>

      <section className="section--full rk-section">
        <SectionHead tagline={rajkotServices.tagline} title={rajkotServices.title} />
        <CardGrid items={rajkotServices.items} columns={2} />
      </section>

      <section className="section--full rk-section">
        <SectionHead tagline={rajkotWhyLocal.tagline} title={rajkotWhyLocal.title} />
        <CardGrid items={rajkotWhyLocal.items} columns={3} />
      </section>

      <section className="section--full rk-section" id="visit">
        <div className="rk-visit">
          <div className="rk-visit__info">
            <p className="tagline">{rajkotVisit.tagline}</p>
            <h2 className="title">{rajkotVisit.title}</h2>
            <p className="rk-visit__text">{rajkotVisit.text}</p>
            <address className="rk-visit__address">
              <strong>{brand.name}</strong>
              <br />
              {brand.address}
            </address>
            <p className="rk-visit__lines">
              <a href={brand.phoneHref}>{brand.phone}</a>
              <a href={brand.emailHref}>{brand.email}</a>
            </p>
            <div className="btn-row btn-row--left">
              <a className="btn btn--primary" href={rajkotVisit.directions} target="_blank" rel="noopener">
                Get Directions
              </a>
              <a className="btn btn--secondary" href={brand.mapsUrl} target="_blank" rel="noopener">
                View on Google
              </a>
            </div>
          </div>
          <div className="rk-visit__map">
            <iframe
              src={rajkotVisit.mapEmbed}
              title={`Map: ${brand.name}, ${brand.address}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      {/* Wrapped so these run full width like the rest of this page instead
          of picking up the boxed-panel style other pages give them. */}
      <div className="rk-tail">
        <Faq title={rajkotFaq.title} items={rajkotFaq.items} variant="plain" />

        <CtaBand
          title={rajkotClosing.title}
          subtitle={rajkotClosing.subtitle}
          primaryCta={rajkotClosing.primaryCta}
          secondaryCta={rajkotClosing.secondaryCta}
        />
      </div>
    </>
  );
}
