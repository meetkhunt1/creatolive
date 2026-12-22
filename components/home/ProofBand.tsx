"use client";

import { useEffect, useRef } from "react";
import { proof, type ProofStat } from "@/lib/home-content";

function format(stat: ProofStat, value: number) {
  return `${stat.prefix ?? ""}${value.toFixed(stat.decimals ?? 0)}${stat.suffix ?? ""}`;
}

/**
 * Slanted blue stats band, ported from the reference ".sec.proof". The
 * numbers are server-rendered at their final value (what crawlers read) and
 * count up from zero once when the band scrolls into view — skipped for
 * reduced-motion visitors.
 */
export default function ProofBand() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-stat]"));
    const run = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        nodes.forEach((node) => {
          const stat = proof.stats[Number(node.dataset.stat)];
          node.textContent = format(stat, stat.to * eased);
        });
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="proof" ref={ref} aria-label="Creatolive in numbers">
      <div className="metrics">
        {proof.stats.map((stat, i) => (
          <div className="metric" key={stat.label}>
            <p className="metric__value" data-stat={i}>
              {format(stat, stat.to)}
            </p>
            <p className="metric__label">{stat.label}</p>
            <p className="metric__caption">{stat.caption}</p>
          </div>
        ))}
      </div>
      <p className="proof__cap">
        <span className="proof__dot" aria-hidden="true" />
        <span>{proof.caption}</span>
      </p>
    </section>
  );
}
