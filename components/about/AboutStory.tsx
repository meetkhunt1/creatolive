"use client";

import { useEffect, useRef, useState } from "react";
import { aboutStory } from "@/lib/about-content";

/** Founding story: sticky editorial heading on the left, scroll-focused
 *  hairline-ruled chapters on the right. */
export default function AboutStory() {
  const [active, setActive] = useState(0);
  const itemsRef = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const updateActive = () => {
      const center = window.innerHeight * 0.48;
      let closestIdx = 0;
      let closestDist = Infinity;

      itemsRef.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const dist = Math.abs(elCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActive(closestIdx);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <section className="about-story section--full" id="story" aria-labelledby="about-story-title">
      <div className="container">
        <div className="about-story__grid">
          <div className="about-story__head">
            <p className="tagline">{aboutStory.tagline}</p>
            <h2 className="about-story__title" id="about-story-title">
              Built to Grow Businesses, <em>Honestly</em>
            </h2>
          </div>

          <ol className="about-story__chapters">
            {aboutStory.paragraphs.map((text, idx) => (
              <li
                key={text.slice(0, 28)}
                ref={(el) => {
                  itemsRef.current[idx] = el;
                }}
                className={`about-story__chapter${active === idx ? " is-active" : ""}`}
              >
                <span className="about-story__num" aria-hidden="true">
                  0{idx + 1}
                </span>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
