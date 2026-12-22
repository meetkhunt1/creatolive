"use client";

import { useEffect, useRef, useState } from "react";

type FilmData = {
  teaser: string;
  full: string;
  poster: string;
  label: string;
  ariaLabel: string;
};

/**
 * Video card (home showcase section). Mirrors the reference "film" block: a muted teaser
 * loops behind a play button; clicking swaps in the full film with sound and
 * native controls. The teaser only loads and plays once the card is on
 * screen, and never plays for visitors who ask for reduced motion.
 */
export default function Film({ film }: { film: FilmData }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const teaserRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const teaser = teaserRef.current;
    if (!card || !teaser) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!teaser.src) teaser.src = film.teaser;
          teaser.play().catch(() => {});
        } else {
          teaser.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(card);
    return () => io.disconnect();
  }, [film.teaser]);

  return (
    <div className={`film${playing ? " is-on" : ""}`} ref={cardRef}>
      {playing ? (
        <video
          className="film__full"
          src={film.full}
          poster={film.poster}
          controls
          autoPlay
          playsInline
          width={1920}
          height={1080}
        />
      ) : (
        <>
          <video
            ref={teaserRef}
            className="film__teaser"
            poster={film.poster}
            muted
            loop
            playsInline
            preload="none"
            width={1280}
            height={720}
            aria-hidden="true"
          />
          <button
            type="button"
            className="film__play"
            aria-label={film.ariaLabel}
            onClick={() => {
              teaserRef.current?.pause();
              setPlaying(true);
            }}
          >
            <span className="film__icon" aria-hidden="true" />
            <span className="film__label">{film.label}</span>
          </button>
        </>
      )}
    </div>
  );
}
