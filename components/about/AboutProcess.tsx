"use client";

import { useEffect, useRef, useState } from "react";
import { aboutProcess } from "@/lib/about-content";

/** 3-step horizontal flow driven directly by vertical scroll position. */
export default function AboutProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(1);
        return;
      }
      const next = Math.max(0, Math.min(1, -rect.top / scrollable));
      setProgress(next);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const total = aboutProcess.items.length;
  const scaled = progress * total;
  const activeIdx = Math.min(total - 1, Math.floor(scaled));

  return (
    <section
      ref={sectionRef}
      className="about-process section--full"
      id="process"
      aria-labelledby="about-process-title"
    >
      <div className="about-process__sticky">
        <div className="container">
        <div className="about-process__head">
          <div>
            <p className="tagline">{aboutProcess.tagline}</p>
            <h2 className="about-process__title" id="about-process-title">
              How Creatolive <em>Works</em>
            </h2>
          </div>
          <p className="about-process__desc">{aboutProcess.description}</p>
        </div>

        <ol className="about-process__steps">
          {aboutProcess.items.map((step, idx) => {
            const isCurrent = idx === activeIdx;
            const isDone = idx < activeIdx;
            const fillPct = isDone
              ? 100
              : isCurrent
                ? Math.max(0, Math.min(100, (scaled - idx) * 100))
                : 0;

            return (
              <li
                className={[
                  "about-process__step",
                  isCurrent ? "is-current" : "",
                  isDone ? "is-done" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={step.title}
              >
                <div className="about-process__rail" aria-hidden="true">
                  <span className="about-process__node" />
                  <span className="about-process__idx">0{idx + 1}</span>
                  <span className="about-process__line">
                    <i style={{ width: `${fillPct}%` }} />
                  </span>
                </div>
                <img
                  className="about-process__icon"
                  src={step.icon}
                  alt=""
                  width={32}
                  height={32}
                  loading="lazy"
                />
                <h3 className="about-process__step-title">{step.title}</h3>
                <p className="about-process__step-text">{step.text}</p>
              </li>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}
