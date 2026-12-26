import Link from "next/link";
import { serviceCatalog, servicesOverview } from "@/lib/services-content";

const SERVICE_MEDIA: Record<string, { src: string; alt: string }> = {
  "website-development": {
    src: "/img/work/screen-aavilo.jpg",
    alt: "Aavilo website build",
  },
  "meta-ads": {
    src: "/img/work/aavilo-card.jpg",
    alt: "Meta Ads creative campaign",
  },
  "mobile-app-development": {
    src: "/img/work/baby-gains-mobile.jpg",
    alt: "Mobile-first product experience",
  },
  "search-engine-optimization": {
    src: "/img/work/hume-advertorial-sleep.jpg",
    alt: "SEO content and landing page",
  },
};

/** Full-bleed alternating editorial showcase for the 4 core services.
 *  Preserves each service's `#slug` anchor for hero quick-jump & footer links. */
export default function ServiceShowcase() {
  return (
    <section
      className="svc-list section--full"
      aria-labelledby="svc-list-title"
    >
      <div className="container">
        <div className="svc-list__head">
          <p className="tagline">{servicesOverview.tagline}</p>
          <h2 className="svc-list__title" id="svc-list-title">
            Four Services, One Goal: <em>Your Growth</em>
          </h2>
          <p className="svc-list__desc">{servicesOverview.description}</p>
        </div>

        <div className="svc-list__rows">
          {serviceCatalog.map((service, idx) => {
            const media = SERVICE_MEDIA[service.slug];
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={service.slug}
                id={service.slug}
                className={`svc-row${isReversed ? " svc-row--rev" : ""}`}
              >
                <div className="svc-row__copy">
                  <div className="svc-row__meta">
                    <span className="svc-row__idx">0{idx + 1}</span>
                    <img
                      className="svc-row__icon"
                      src={service.icon}
                      alt=""
                      width={24}
                      height={24}
                      loading="lazy"
                    />
                  </div>
                  <h3 className="svc-row__title">{service.name}</h3>
                  <p className="svc-row__summary">{service.summary}</p>
                  {service.detail ? (
                    <p className="svc-row__detail">{service.detail}</p>
                  ) : null}
                  <Link className="svc-row__link" href="/contact">
                    Start a project <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>

                {media ? (
                  <div className="svc-row__media">
                    <img src={media.src} alt={media.alt} loading="lazy" />
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
