import Link from "next/link";
import { closingCta } from "@/lib/home-content";

/** Fan geometry from the reference: angle per tile and its stagger rank. */
const ANGLES = [-47, -38, -29, -20, -11, 11, 20, 29, 38, 47];

/**
 * Closing call to action, ported from the reference "#book-call": a slowly
 * turning blue sunburst behind a headline, ten work tiles fanned around a
 * dashed "Your next project" card, a lead line, one CTA and a reassurance.
 */
export default function ClosingCta() {
  const c = closingCta;
  return (
    <section className="closer" id="get-started" aria-labelledby="closer-title">
      <div className="closer__sun" aria-hidden="true">
        <i />
      </div>

      <h2 id="closer-title">
        <span>
          {c.titleBefore} <em>{c.titleAccent}</em> {c.titleAfter}
        </span>
      </h2>

      <div className="closer__fan" aria-hidden="true">
        {ANGLES.map((angle, i) => (
          <i key={angle} style={{ "--a": `${angle}deg` } as React.CSSProperties}>
            <img src={c.fan[i % c.fan.length]} alt="" loading="lazy" />
          </i>
        ))}
        <div className="closer__you">
          <span className="closer__play" />
          <b>{c.fanCard}</b>
        </div>
      </div>

      <p className="closer__lead">{c.lead}</p>
      <div>
        <Link className="btn btn--primary" href={c.cta.href}>
          {c.cta.label}
        </Link>
      </div>
      <p className="closer__note">{c.note}</p>
    </section>
  );
}
