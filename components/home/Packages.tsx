"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { packages, type QuotePackage } from "@/lib/home-content";

/** Most tiles a fan shows, however high the quantity goes. */
const FAN_MAX = 24;
/** Squares drawn in the order bar, one per unit, capped. */
const SQUARES_MAX = 120;
/** Thumbnails in the background wall (the list repeats to fill it). */
const WALL_TILES = 180;

/** Outermost tile angle for a fan of n tiles — reference: 8→12°, 16→15°, 40→21°. */
function spread(n: number) {
  if (n <= 1) return 0;
  if (n <= 8) return (12 * (n - 1)) / 7;
  if (n <= 16) return 12 + (3 * (n - 8)) / 8;
  return Math.min(21, 15 + (6 * (n - 16)) / 24);
}

/** `website:5,smm:12` — what /contact reads to pre-fill the form. */
export function quoteParam(values: Record<string, number>) {
  return Object.entries(values)
    .filter(([, v]) => v > 0)
    .map(([id, v]) => `${id}:${v}`)
    .join(",");
}

/**
 * "Our Packages" — instant-quote block ported from the reference. Steppers
 * size each package, the order bar totals the selection, and the CTA carries
 * it to the contact form.
 */
export default function Packages() {
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(packages.items.map((p) => [p.id, p.value])),
  );
  const [popped, setPopped] = useState<string | null>(null);

  const set = (pkg: QuotePackage, delta: number) => {
    setValues((current) => ({
      ...current,
      [pkg.id]: Math.max(0, Math.min(pkg.max, current[pkg.id] + delta * pkg.step)),
    }));
    setPopped(null);
    requestAnimationFrame(() => setPopped(pkg.id));
  };

  const selected = packages.items.filter((p) => values[p.id] > 0);
  const units = selected.reduce((sum, p) => sum + values[p.id], 0);
  const param = quoteParam(values);
  const href = param ? `/contact?quote=${encodeURIComponent(param)}` : "/contact";

  return (
    <section className={`packages${selected.length ? " has-order" : ""}`} id="packages" aria-labelledby="packages-title">
      <div className="packages__wall" aria-hidden="true">
        {/* Repeated so the wall covers the whole section at any width. */}
        {Array.from({ length: WALL_TILES }, (_, i) => (
          <img key={i} src={packages.wall[i % packages.wall.length]} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
        ))}
      </div>

      <div className="packages__head">
        <h2 id="packages-title">
          <span>{packages.title}</span> <span className="packages__accent">{packages.titleAccent}</span>
        </h2>
        <p>{packages.intro}</p>
      </div>

      <div className="packages__grid">
        {packages.items.map((pkg, i) => (
          <PackageCard
            key={pkg.id}
            pkg={pkg}
            index={i}
            value={values[pkg.id]}
            onStep={(d) => set(pkg, d)}
            pop={popped === pkg.id}
          />
        ))}
      </div>

      <p className="packages__assure">
        <span className="packages__shield" aria-hidden="true" />
        {packages.assurance}
      </p>

      <div className="order" aria-live="polite">
        <span className="order__label">Your quote</span>
        {packages.items.map((pkg) => (
          <span className="order__item" key={pkg.id}>
            <b>{values[pkg.id]}</b> {(values[pkg.id] === 1 ? pkg.unitOne : pkg.unit).toLowerCase()}
          </span>
        ))}
        <span className="order__squares" aria-hidden="true">
          {Array.from({ length: Math.min(units, SQUARES_MAX) }, (_, i) => (
            <i key={i} />
          ))}
        </span>
        <Link className="btn order__btn" href={href}>
          {packages.cta}
        </Link>
      </div>

      <p className="packages__note">
        {packages.note}{" "}
        <Link className="btn--link" href={packages.noteLink.href}>
          {packages.noteLink.label}
        </Link>
      </p>
    </section>
  );
}

function PackageCard({
  pkg,
  index,
  value,
  onStep,
  pop,
}: {
  pkg: QuotePackage;
  index: number;
  value: number;
  onStep: (delta: number) => void;
  pop: boolean;
}) {
  const fan = useMemo(() => {
    // One tile per unit (5 pages → 5 tiles), capped so big orders stay legible.
    const count = Math.max(1, Math.min(FAN_MAX, value * (pkg.fanPerUnit ?? 1)));
    const max = spread(count);
    const k = 1 - Math.cos((max * Math.PI) / 180);
    return {
      k,
      tiles: Array.from({ length: count }, (_, i) => ({
        src: pkg.fan[i % pkg.fan.length],
        angle: count === 1 ? 0 : -max + (2 * max * i) / (count - 1),
        z: 100 - Math.abs(i - (count - 1) / 2) * 2,
      })),
    };
  }, [value, pkg.fan, pkg.fanPerUnit]);

  const titleId = `pkg-${pkg.id}`;
  const quoteHref = value > 0 ? `/contact?quote=${encodeURIComponent(`${pkg.id}:${value}`)}` : "/contact";

  return (
    <article
      className={[
        "pkg",
        pkg.recommended ? "pkg--x" : "",
        value > 0 ? "is-on" : "",
        pop ? "is-pop" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-labelledby={titleId}
    >
      <div className="pkg__a">
        <div className="pkg__fan" style={{ "--k": fan.k } as React.CSSProperties} role="img" aria-label={`${value} ${pkg.unit.toLowerCase()}`}>
          {fan.tiles.map((t, i) => (
            <i key={i} style={{ "--a": `${t.angle}deg`, zIndex: Math.round(t.z) } as React.CSSProperties}>
              <img src={t.src} alt="" loading="lazy" onError={(e) => e.currentTarget.parentElement?.remove()} />
            </i>
          ))}
        </div>

        <div className="qty" role="group" aria-label={`${pkg.title} amount`}>
          <button type="button" onClick={() => onStep(-1)} disabled={value === 0} aria-label={`${pkg.step} fewer ${pkg.unit.toLowerCase()}`}>
            &minus;
          </button>
          <output aria-live="polite">{value}</output>
          <button type="button" onClick={() => onStep(1)} disabled={value >= pkg.max} aria-label={`${pkg.step} more ${pkg.unit.toLowerCase()}`}>
            +
          </button>
        </div>

        <h3 id={titleId}>
          <span className="pkg__n">{index + 1}.</span> {pkg.title}
          {pkg.recommended ? <span className="pkg__rec">Recommended</span> : null}
        </h3>

        <p className="pkg__vol">
          <b>{value}</b> {value === 1 ? pkg.unitOne : pkg.unit}
        </p>
      </div>

      <div className="pkg__b">
        <p className="pkg__for">
          <span>For:</span> {pkg.forText}
        </p>
        <ul className="pkg__chk">
          {pkg.includes.map((line) => (
            <li key={line}>
              <span className="pkg__ck" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <Link className={`btn pkg__btn${pkg.recommended ? "" : " btn--outline"}`} href={quoteHref}>
          Get a Quote
        </Link>
      </div>
    </article>
  );
}
