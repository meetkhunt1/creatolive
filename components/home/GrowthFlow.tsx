"use client";

import { useEffect, useRef, useState } from "react";
import { growthFlow } from "@/lib/home-content";

/** Library icon painted through a mask, so it takes the text colour. */
function Icon({ name, className }: { name: string; className: string }) {
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{ "--icon": `url(/icons/ui/${name}.svg)` } as React.CSSProperties}
    />
  );
}

/**
 * "How digital marketing brings you enquiries" — four stages (get found,
 * get seen, win trust, get enquiries) on the timeline layout ported from the
 * reference. On scroll the curve climbs stage by stage, then a dot and an
 * enquiry notification appear at the result column. Reduced-motion visitors
 * get the end state.
 */
export default function GrowthFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGo(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGo(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { stages, toast } = growthFlow;
  const Toast = ({ hidden }: { hidden?: boolean }) => (
    <div className="toast" role={hidden ? undefined : "note"} aria-hidden={hidden || undefined}>
      <span className="toast__ap" aria-hidden="true" />
      <div>
        <b>
          {toast.channel}
          <em>{toast.time}</em>
        </b>
        <span>{toast.text}</span>
      </div>
    </div>
  );

  return (
    <section className="fatigue flow" id="how-it-works" aria-labelledby="flow-title">
      <span className="fatigue__bloom" aria-hidden="true" />
      <div className="fatigue__head">
        <h2 id="flow-title">{growthFlow.title}</h2>
        <p>{growthFlow.intro}</p>
      </div>

      <div className={`cpa cpa--flow${go ? " is-go" : ""}`} ref={ref}>
        <div className="cpa__feed" aria-hidden="true">
          {stages.map((stage, i) => (
            <div className="cpa__w flow__col" key={stage.key} style={{ "--i": i } as React.CSSProperties}>
              <div className="flow__card">
                <Icon name={stage.icon} className="flow__icon" />
                <ul className="flow__chips">
                  {stage.chips.map((chip) => (
                    <li key={chip.label}>
                      <Icon name={chip.icon} className="flow__chip-icon" />
                      {chip.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="cpa__mid">
          <div className="cpa__chart" aria-hidden="true">
            <svg className="cpa__curve" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="flow-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#348BFF" stopOpacity=".32" />
                  <stop offset="1" stopColor="#348BFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="cpa__grid" d="M0 50H1000M0 100H1000M0 150H1000" vectorEffect="non-scaling-stroke" />
              <path
                className="cpa__area"
                d="M0 176 C90 174 170 168 250 158 S420 134 500 112 S660 62 750 22 V200 H0Z"
                fill="url(#flow-area)"
              />
              <path
                className="cpa__line"
                d="M0 176 C90 174 170 168 250 158 S420 134 500 112 S660 62 750 22"
                vectorEffect="non-scaling-stroke"
              />
              <path className="cpa__dash" d="M750 22 C830 16 910 12 1000 6" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="cpa__dot" />
          </div>
          <div className="cpa__toast">
            <Toast />
          </div>
        </div>
        <div className="cpa__toast-m">
          <Toast hidden />
        </div>

        <ol className="cpa__steps">
          {stages.map((stage) => (
            <li className="cpa__s" key={stage.key}>
              <p className="cpa__k">{stage.key}</p>
              <p className="cpa__t">{stage.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
