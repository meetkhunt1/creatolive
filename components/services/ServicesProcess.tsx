"use client";

import { useEffect, useRef, useState } from "react";
import { servicesProcess } from "@/lib/services-content";

/** Full-bleed vertical scroll spine for the /services delivery process. */
export default function ServicesProcess() {
  const spineRef = useRef<HTMLOListElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const el = spineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.72;
      const end = vh * 0.3;
      const span = Math.max(1, rect.height + (start - end));
      const next = Math.max(0, Math.min(1, (start - rect.top) / span));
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

  const total = servicesProcess.steps.length;

  return (
    <section
      className="svc-process section--full"
      id="process"
      aria-labelledby="svc-process-title"
    >
      <div className="container">
        <div className="svc-process__grid">
          <div className="svc-process__head">
            <p className="tagline">{servicesProcess.tagline}</p>
            <h2 className="svc-process__title" id="svc-process-title">
              A Clear Path From First Call to <em>Growth</em>
            </h2>
            <p className="svc-process__desc">{servicesProcess.description}</p>
          </div>

          <ol className="svc-spine" ref={spineRef}>
            <span className="svc-spine__track" aria-hidden="true">
              <i style={{ height: `${Math.round(progress * 100)}%` }} />
            </span>
            {servicesProcess.steps.map((step, idx) => {
              const threshold = idx / total;
              const isActive = progress >= threshold;
              return (
                <li
                  className={`svc-spine__item${isActive ? " is-active" : ""}`}
                  key={step.title}
                >
                  <span className="svc-spine__dot" aria-hidden="true" />
                  <div className="svc-spine__body">
                    <div className="svc-spine__meta">
                      <span className="svc-spine__idx">0{idx + 1}</span>
                      <img
                        src={step.icon}
                        alt=""
                        width={24}
                        height={24}
                        loading="lazy"
                      />
                    </div>
                    <h3 className="svc-spine__title">{step.title}</h3>
                    <p className="svc-spine__text">{step.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
