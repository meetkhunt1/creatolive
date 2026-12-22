"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Where submissions are POSTed (as FormData). Any form backend that accepts
 * a plain POST works: Formspree, Web3Forms, Google Apps Script, a CRM or
 * Zapier/Make webhook. Until this is set, the form tells the visitor it could
 * not be sent rather than pretending it was.
 */
const SUBMIT_TO =
  "https://script.google.com/macros/s/AKfycbzIYF5ioSHPd40h38YZ9tQBr_Au6B3Ql0SHnnCGtzh_HOu7151dhsPI9PWkcFOkmlpA/exec";

export const businessTypes = [
  "Stock broker / sub-broker",
  "Insurance / financial advisor",
  "Real estate builder / developer",
  "Clinic / hospital / healthcare",
  "Restaurant / cafe",
  "Other",
];

type Errors = Partial<Record<"name" | "phone" | "email" | "business", string>>;
const PHONE_RE = /^[+\d][\d\s-]{8,}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * "Apply To Work With Us" popup. Every element with `data-apply` opens it.
 */
export default function ApplyForm() {
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest("[data-apply]");
      if (!target) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLInputElement>("input")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    if (state !== "sending") setState("idle");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const val = (k: string) => String(data.get(k) ?? "").trim();

    const next: Errors = {};
    if (!val("name")) next.name = "Please add your name.";
    if (!val("phone")) next.phone = "Please add your phone / WhatsApp number.";
    else if (!PHONE_RE.test(val("phone"))) next.phone = "That number doesn't look right.";
    if (val("email") && !EMAIL_RE.test(val("email"))) next.email = "That email doesn't look right.";
    if (!val("business")) next.business = "Please choose your business type.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    if (!SUBMIT_TO) {
      setState("failed");
      return;
    }

    data.append("source", "meta-ads landing page");
    setState("sending");
    try {
      const res = await fetch(SUBMIT_TO, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
      window.fbq?.("track", "Lead");
    } catch {
      setState("failed");
    }
  };

  if (!open) return null;

  return (
    <div className="apply-overlay" onClick={(e) => e.target === e.currentTarget && close()}>
      <div
        className="apply-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="applyTitle"
        ref={dialogRef}
      >
        <button className="apply-close" type="button" aria-label="Close" onClick={close}>
          ×
        </button>

        {state === "sent" ? (
          <div className="apply-done">
            <span className="ic ic-check" />
            <h2 id="applyTitle">Thank you!</h2>
            <p>We’ve got your details. Our team will call you shortly to understand your business.</p>
            <button className="cta" type="button" onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 id="applyTitle">Apply To Work With Us</h2>
            <p className="apply-sub">Share a few details and we’ll call you back.</p>

            <form onSubmit={handleSubmit} noValidate>
              <label>
                Full name*
                <input name="name" autoComplete="name" />
                {errors.name ? <span className="apply-err">{errors.name}</span> : null}
              </label>
              <label>
                Phone / WhatsApp number*
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" />
                {errors.phone ? <span className="apply-err">{errors.phone}</span> : null}
              </label>
              <label>
                Email
                <input name="email" type="email" autoComplete="email" />
                {errors.email ? <span className="apply-err">{errors.email}</span> : null}
              </label>
              <label>
                Business type*
                <select name="business" defaultValue="">
                  <option value="" disabled>
                    Select one
                  </option>
                  {businessTypes.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
                {errors.business ? <span className="apply-err">{errors.business}</span> : null}
              </label>
              <label>
                City
                <input name="city" autoComplete="address-level2" />
              </label>

              {state === "failed" ? (
                <p className="apply-err apply-err--block">
                  Sorry, we couldn’t send your details. Please try again in a moment.
                </p>
              ) : null}

              <button className="cta" type="submit" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Submit"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
