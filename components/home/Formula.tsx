"use client";

import { useEffect, useRef, useState } from "react";
import { formula } from "@/lib/home-content";

/**
 * "Every growth plan starts with 100+ projects" — ported from the reference
 * "#formula": header, a giant number filled with a mosaic of our work (text
 * clipped to the image, blue outline) that pans slowly while on screen,
 * then three numbered steps.
 */
export default function Formula() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="formula" id="formula" aria-labelledby="formula-title">
      <div className="formula__head">
        <h2 id="formula-title">{formula.title}</h2>
        <div>
          <p className="formula__lead">{formula.intro}</p>
          <p>{formula.body}</p>
        </div>
      </div>

      <div className={`formula__big${on ? " is-on" : ""}`} ref={ref}>
        <p className="formula__num">
          <span className="sr-only">
            {formula.figure} {formula.caption}
          </span>
          <span aria-hidden="true">{formula.figure}</span>
        </p>
        <p className="formula__cap" aria-hidden="true">
          {formula.caption}
        </p>
      </div>

      <ol className="formula__steps">
        {formula.steps.map((step, i) => (
          <li key={step.title}>
            <span className="formula__n">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
