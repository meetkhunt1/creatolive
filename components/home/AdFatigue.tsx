"use client";

import { useEffect, useRef, useState } from "react";
import { adFatigue } from "@/lib/home-content";

/**
 * "Why your ad results dip every 3 weeks" — ported from the reference
 * "#andromeda .r22-cpa" timeline. When it scrolls into view the cost curve
 * draws left to right, week 3's ads fade to grey, then the dot and the chat
 * notification appear at the peak. Reduced-motion visitors get the end state.
 */
export default function AdFatigue() {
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

  const { fresh, winner, steps, toast } = adFatigue;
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
    <section className="fatigue" id="ad-fatigue" aria-labelledby="fatigue-title">
      <span className="fatigue__bloom" aria-hidden="true" />
      <div className="fatigue__head">
        <h2 id="fatigue-title">{adFatigue.title}</h2>
        <p>{adFatigue.intro}</p>
      </div>

      <div className={`cpa${go ? " is-go" : ""}`} ref={ref}>
        <div className="cpa__feed" aria-hidden="true">
          <div className="cpa__w">
            {fresh.map((src, i) => (
              <i className="ug" key={i}>
                <img src={src} alt="" loading="lazy" />
              </i>
            ))}
          </div>
          <div className="cpa__w cpa__w--2">
            {[0, 1, 2].map((i) => (
              <i className="ug" key={i}>
                <img src={winner} alt="" loading="lazy" />
              </i>
            ))}
          </div>
          <div className="cpa__w cpa__w--3">
            {[0, 1, 2].map((i) => (
              <i className="ug" key={i}>
                <img src={winner} alt="" loading="lazy" />
              </i>
            ))}
          </div>
          <div className="cpa__w">
            {[0, 1, 2].map((i) => (
              <i className="ug ug--x" key={i} />
            ))}
            <span className="cpa__clock" />
          </div>
        </div>

        <div className="cpa__mid">
          <div className="cpa__chart" aria-hidden="true">
            <svg className="cpa__curve" viewBox="0 0 1000 200" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cpa-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#348BFF" stopOpacity=".38" />
                  <stop offset="1" stopColor="#348BFF" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="cpa__grid" d="M0 50H1000M0 100H1000M0 150H1000" vectorEffect="non-scaling-stroke" />
              <path className="cpa__area" d="M500 156 C560 148 620 92 680 46 C708 28 732 22 750 20 V200 H500Z" fill="url(#cpa-area)" />
              <path
                className="cpa__line"
                d="M0 170 C90 168 180 172 250 166 S420 160 500 156 C560 148 620 92 680 46 C708 28 732 22 750 20"
                vectorEffect="non-scaling-stroke"
              />
              <path className="cpa__dash" d="M750 20 C830 18 910 14 1000 9" vectorEffect="non-scaling-stroke" />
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
          {steps.map((step, i) => (
            <li className={`cpa__s${i === steps.length - 1 ? " cpa__s--fix" : ""}`} key={step.key}>
              <p className="cpa__k">{step.key}</p>
              <p className="cpa__t">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
