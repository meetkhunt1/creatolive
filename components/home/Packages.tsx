"use client";

import { useState } from "react";
import Link from "next/link";
import { packages, type QuotePackage } from "@/lib/home-content";

const WALL_TILES = 180;

/** `website:5,smm:12` — what /contact reads to pre-fill the form. */
export function quoteParam(values: Record<string, number>) {
  return Object.entries(values)
    .filter(([, v]) => v > 0)
    .map(([id, v]) => `${id}:${v}`)
    .join(",");
}

export default function Packages() {
  const [values, setValues] = useState<Record<string, number>>(() =>
    Object.fromEntries(packages.items.map((p) => [p.id, p.value])),
  );

  const smmPkg = packages.items.find((p) => p.id === "smm") ?? packages.items[0];
  const webPkg = packages.items.find((p) => p.id === "website") ?? packages.items[1];

  const step = (pkg: QuotePackage, delta: number) => {
    setValues((current) => ({
      ...current,
      [pkg.id]: Math.max(0, Math.min(pkg.max, current[pkg.id] + delta * pkg.step)),
    }));
  };

  const webVal = values[webPkg.id] ?? 0;
  const smmVal = values[smmPkg.id] ?? 0;
  const totalUnits = webVal + smmVal;
  const maxUnits = webPkg.max + smmPkg.max;
  const progressPct = maxUnits > 0 ? Math.min(100, Math.round((totalUnits / maxUnits) * 100)) : 0;

  const activeItems = packages.items.filter((p) => (values[p.id] ?? 0) > 0);
  const param = quoteParam(values);
  const href = param ? `/contact?quote=${encodeURIComponent(param)}` : "/contact";

  const systemMode =
    webVal > 0 && smmVal > 0
      ? "FULL STACK"
      : webVal > 0
        ? "WEBSITE ONLY"
        : smmVal > 0
          ? "META ADS ONLY"
          : "SELECT SCOPE";

  // Scale orbital intensity smoothly with selected scope (0 to 1)
  const intensity = Math.min(1, totalUnits / 16);

  return (
    <section
      className="packages kinetic-scope"
      id="packages"
      aria-labelledby="packages-title"
      style={{ "--ks-intensity": intensity } as React.CSSProperties}
    >
      <div className="packages__wall" aria-hidden="true">
        {Array.from({ length: WALL_TILES }, (_, i) => (
          <img key={i} src={packages.wall[i % packages.wall.length]} alt="" loading="lazy" onError={(e) => e.currentTarget.remove()} />
        ))}
      </div>

      <div className="ks__orbit" aria-hidden="true">
        <div className="ks__ring ks__ring--1" />
        <div className="ks__ring ks__ring--2" />
        <div className="ks__ring ks__ring--3" />
        <div className="ks__core" />
      </div>

      <div className="ks__inner">
        <div className="ks__top">
          <span className="ks__eyebrow" id="packages-title">
            {packages.title} — {packages.titleAccent}
          </span>
          <span className="ks__telemetry" aria-live="polite">
            <i className="ks__dot" aria-hidden="true" />
            SYSTEM: {systemMode} // {String(totalUnits).padStart(2, "0")} UNITS
          </span>
        </div>

        <div className="ks__statement">
          <p className="ks__sentence">
            Build me a{" "}
            <span className={`ks__token${webVal > 0 ? " is-on" : ""}`}>
              <button
                type="button"
                onClick={() => step(webPkg, -1)}
                disabled={webVal <= 0}
                aria-label="Decrease website pages"
              >
                &minus;
              </button>
              <output aria-live="polite">
                <b>{webVal}</b> {webVal === 1 ? "page" : "pages"}
              </output>
              <button
                type="button"
                onClick={() => step(webPkg, 1)}
                disabled={webVal >= webPkg.max}
                aria-label="Increase website pages"
              >
                +
              </button>
            </span>{" "}
            <em>website</em> and run{" "}
            <span className={`ks__token${smmVal > 0 ? " is-on" : ""}`}>
              <button
                type="button"
                onClick={() => step(smmPkg, -1)}
                disabled={smmVal <= 0}
                aria-label="Decrease Meta Ads months"
              >
                &minus;
              </button>
              <output aria-live="polite">
                <b>{smmVal}</b> {smmVal === 1 ? "month" : "months"}
              </output>
              <button
                type="button"
                onClick={() => step(smmPkg, 1)}
                disabled={smmVal >= smmPkg.max}
                aria-label="Increase Meta Ads months"
              >
                +
              </button>
            </span>{" "}
            of <em>Meta Ads</em>.
          </p>
        </div>

        {activeItems.length > 0 ? (
          <div className="ks__points">
            <span className="ks__point-head">INCLUDED IN YOUR GROWTH SCOPE</span>
            <ul className="ks__point-list">
              {activeItems.flatMap((pkg) =>
                pkg.includes.map((line) => (
                  <li key={`${pkg.id}-${line}`}>
                    <span className="ks__check" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                )),
              )}
            </ul>
          </div>
        ) : null}

        {activeItems.length > 0 ? (
          <div className="ks__pulse" aria-live="polite">
            <div className="ks__progress-head">
              <span>SCOPE PROGRESS</span>
              <span>
                {progressPct}% &middot; {maxUnits - totalUnits} LEFT
              </span>
            </div>
            <div className="ks__work-strip" aria-hidden="true">
              <div className="ks__progress-rail">
                <div
                  className="ks__progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              {Array.from({ length: webVal }, (_, i) => (
                <div className="ks__work-thumb ks__work-thumb--web" key={`w-${i}`}>
                  <img
                    src={webPkg.fan[i % webPkg.fan.length]}
                    alt=""
                    loading="lazy"
                    onError={(e) => e.currentTarget.parentElement?.remove()}
                  />
                </div>
              ))}
              {Array.from({ length: Math.min(12, smmVal) }, (_, i) => (
                <div className="ks__work-thumb ks__work-thumb--ads" key={`a-${i}`}>
                  <img
                    src={smmPkg.fan[i % smmPkg.fan.length]}
                    alt=""
                    loading="lazy"
                    onError={(e) => e.currentTarget.parentElement?.remove()}
                  />
                </div>
              ))}
            </div>
            <div className="ks__milestones">
              <div className="ks__node is-active">
                <span className="ks__node-dot" />
                <span className="ks__node-time">DAY 01</span>
                <span className="ks__node-label">Strategy &amp; Setup</span>
              </div>

              {webVal > 0 ? (
                <div className="ks__node is-active">
                  <span className="ks__node-dot" />
                  <span className="ks__node-time">
                    {webVal <= 3 ? "DAY 07" : webVal <= 8 ? "DAY 14" : "DAY 21"}
                  </span>
                  <span className="ks__node-label">
                    {webVal}-Page Site Live
                  </span>
                </div>
              ) : null}

              {smmVal > 0 ? (
                <div className="ks__node is-active">
                  <span className="ks__node-dot" />
                  <span className="ks__node-time">
                    MO 01&ndash;{String(smmVal).padStart(2, "0")}
                  </span>
                  <span className="ks__node-label">
                    {smmVal}x Ad Creative Cycles
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        ) : (
          <p className="ks__empty">Adjust pages or months above to configure your growth scope.</p>
        )}

        <div className="ks__actions">
          <Link className="btn btn--primary btn--hero" href={href}>
            {packages.cta}
          </Link>
        </div>

        <p className="packages__note">
          {packages.note}{" "}
          <Link className="btn--link" href={packages.noteLink.href}>
            {packages.noteLink.label}
          </Link>
        </p>
      </div>
    </section>
  );
}
