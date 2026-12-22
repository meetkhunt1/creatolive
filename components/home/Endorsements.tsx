import Link from "next/link";
import { endorsements, type Endorsement } from "@/lib/home-content";

/**
 * Client quote cards, ported from the reference "#endorsements" section.
 * Cards with `media` show a 4:5 work image (or muted video loop) that links
 * to the case study; the rest are wider quote-only cards.
 *
 * Unpublished content renders on the dev server only, so placeholder quotes
 * never reach the production build.
 */
export default function Endorsements() {
  if (!endorsements.publish && process.env.NODE_ENV === "production") return null;
  if (endorsements.items.length === 0) return null;

  return (
    <section className="endorse" id="endorsements" aria-label="What our clients say">
      {!endorsements.publish ? (
        <p className="endorse__draft" role="note">
          Draft: placeholder quotes, visible in development only. Fill in
          <code> endorsements </code> in lib/home-content.ts and set
          <code> publish: true</code>.
        </p>
      ) : null}
      <div className="endorse__grid">
        {endorsements.items.map((item, i) => (
          <Card item={item} key={`${item.brand}-${i}`} />
        ))}
      </div>
    </section>
  );
}

function Card({ item }: { item: Endorsement }) {
  const caption = (
    <figcaption>
      {item.logo ? (
        <span
          className="endorse__logo"
          role="img"
          aria-label={item.brand}
          style={
            {
              WebkitMaskImage: `url(${item.logo.src})`,
              maskImage: `url(${item.logo.src})`,
              "--ar": item.logo.ratio,
              "--h": `${item.logo.height}px`,
            } as React.CSSProperties
          }
        />
      ) : (
        <span className="endorse__brand">{item.brand}</span>
      )}
      {item.avatar ? (
        <img className="endorse__avatar" src={item.avatar} alt={item.name} width={112} height={112} loading="lazy" />
      ) : null}
      <b>{item.name}</b>
      <span className="endorse__role">{item.role}</span>
    </figcaption>
  );

  const quote = (
    <blockquote>
      <p>&ldquo;{item.quote}&rdquo;</p>
    </blockquote>
  );

  if (!item.media) {
    return (
      <figure className="endorse__card">
        <span className="endorse__mark" aria-hidden="true" />
        {quote}
        {caption}
      </figure>
    );
  }

  const { media } = item;
  return (
    <figure className="endorse__card endorse__card--media">
      <Link className="endorse__media" href={media.href} aria-label={media.label}>
        {media.video ? (
          <video src={media.video} poster={media.image} muted loop playsInline autoPlay preload="none" />
        ) : (
          <img src={media.image} alt="" loading="lazy" />
        )}
        <span className={`endorse__disc${media.video ? " is-play" : ""}`} aria-hidden="true" />
      </Link>
      <div className="endorse__body">
        <span className="endorse__mark" aria-hidden="true" />
        {quote}
        {caption}
      </div>
    </figure>
  );
}
