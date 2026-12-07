"use client";

import { useEffect } from "react";

/**
 * Port of the landing page's original script.js: click-to-play video, FAQ
 * accordion, reveal-on-scroll and the sticky bottom bar. It works on the
 * server-rendered markup, so the page itself stays a static server component.
 */
export default function LandingScripts() {
  useEffect(() => {
    const cleanups: Array<() => void> = [];

    /* ---------- Video: click to play ---------- */
    const frame = document.getElementById("videoFrame");
    const src = frame?.dataset.src;
    if (frame && src) {
      const play = () => {
        if (frame.classList.contains("playing")) return;
        const v = document.createElement("video");
        v.src = src;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        v.addEventListener("error", () => {
          v.remove();
          frame.classList.remove("playing");
        });
        frame.appendChild(v);
        frame.classList.add("playing");
      };
      frame.addEventListener("click", play);
      cleanups.push(() => frame.removeEventListener("click", play));
    }

    /* ---------- FAQ accordion ---------- */
    const items = Array.from(document.querySelectorAll<HTMLElement>(".lp .faq-item"));
    items.forEach((item) => {
      const btn = item.querySelector<HTMLButtonElement>(".faq-q");
      const ans = item.querySelector<HTMLElement>(".faq-a");
      if (!btn || !ans) return;
      const toggle = () => {
        const isOpen = item.classList.contains("open");
        items.forEach((other) => {
          other.classList.remove("open");
          const a = other.querySelector<HTMLElement>(".faq-a");
          if (a) a.style.maxHeight = "";
          other.querySelector(".faq-q")?.setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.classList.add("open");
          ans.style.maxHeight = ans.scrollHeight + "px";
          btn.setAttribute("aria-expanded", "true");
        }
      };
      btn.addEventListener("click", toggle);
      cleanups.push(() => btn.removeEventListener("click", toggle));
    });

    /* ---------- Reveal on scroll ---------- */
    const reveals = document.querySelectorAll(".lp .reveal");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
      );
      reveals.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      reveals.forEach((el) => el.classList.add("in"));
    }

    /* ---------- Sticky bottom bar ---------- */
    const bar = document.getElementById("stickyBar");
    const onScroll = () => bar?.classList.toggle("show", window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
