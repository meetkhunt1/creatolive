/* eslint-disable @next/next/no-img-element -- static export, plain <img> like the rest of the site */
import type { Metadata } from "next";
import LandingScripts from "./LandingScripts";
import "./landing.css";

export const metadata: Metadata = {
  title: "Daily Leads With Meta Ads | MetaHeads",
  description:
    "MetaHeads runs Meta (Facebook & Instagram) ads that deliver fresh, paid leads every day for stock brokers, insurance and financial advisors, real estate builders, clinics, hospitals, restaurants, cafes and lead-driven businesses.",
};

/* ------------------------------------------------------------------
   Media. Files go in /public/meta-ads/. Leave a value empty ("" or [])
   until the file exists, and the page shows its placeholder instead.
   ------------------------------------------------------------------ */
const VIDEO_SRC = ""; // e.g. "/meta-ads/video.mp4"
const VIDEO_THUMB = ""; // e.g. "/meta-ads/video-thumb.jpg"
const ABOUT_PHOTO = ""; // e.g. "/meta-ads/harsh.jpg"
const CALL_SHOTS: string[] = []; // e.g. ["/meta-ads/call-1.jpg", ...], up to 12
const RESULT_SHOTS = [8, 1, 2, 3, 4, 5, 6, 7, 9].map((n) => `/meta-ads/results/result-${n}.jpg`);

/** Where every "Apply" / "Book now" button goes. */
const APPLY_HREF = "#apply";

const builtFor = [
  "Stock brokers & sub-brokers who want new investors and account openings every day",
  "Insurance agents, financial advisors and stock market advisors who need a steady flow of enquiries",
  "Real estate builders & developers selling flats, showrooms and office spaces",
  "Clinic owners, hospitals and healthcare service providers who want new patients",
  "Newly opened restaurants & cafes that want more footfall and walk-in customers",
  "Any business that needs fresh leads on a daily basis to grow sales",
];

const notFor = [
  "Businesses that don’t have a person or team to call leads quickly",
  "Anyone expecting leads without investing in ad spend",
  "People looking for likes and followers instead of real enquiries",
  "Businesses not ready to follow up with leads every day",
  "People looking for “free leads”",
];

const struggles = [
  ["You depend on referrals", "Most of your new customers come from word of mouth. Some months are good, some are empty, and you can’t control it."],
  ["Boosting posts doesn’t work", "You’ve tried boosting posts or running ads yourself, spent money, and got likes and views instead of real enquiries."],
  ["Junk and fake leads", "The leads you do get are wrong numbers, not interested, or not from your area. Your team wastes hours calling them."],
  ["No daily flow of new leads", "Your sales team needs fresh leads every morning, but there’s no system bringing them in consistently."],
  ["No time to learn Meta Ads", "Targeting, creatives, lead forms, budgets: running ads properly is a full-time job, and you have a business to run."],
];

const system = [
  ["Audience & Market Research", "We find the right people for your business, by location, interest and intent, whether they are investors, insurance buyers, home buyers, patients or local food lovers."],
  ["High-Converting Ad Creatives", "Scroll-stopping ad designs and copy built specifically for finance, real estate, healthcare and restaurant offers."],
  ["Lead Form & WhatsApp Campaigns", "Instant lead forms and messaging campaigns that make it easy for interested people to share their details or message you directly."],
  ["Local Footfall Campaigns", "Location-targeted ads with offers that bring people nearby into your restaurant, cafe or clinic."],
  ["Lead Quality Filters", "Qualifying questions and smart targeting that cut out junk leads before they reach your team."],
  ["Daily Leads & Optimisation", "Fresh leads delivered every day, with campaigns optimised continuously to lower your cost per lead."],
];

const phases = [
  {
    title: "Phase 1: Understand & Plan",
    intro: "We start by understanding your business and your ideal customer.",
    steps: [
      "Deep dive into your business, offer and target customer",
      "Competitor and market research in your city or region",
      "Ad angle and offer that attracts serious buyers",
      "Meta Business Manager, page and lead form setup",
    ],
    outro: "This phase removes guesswork and sets the direction.",
  },
  {
    title: "Phase 2: Launch",
    intro: "Once the plan is clear, we create and launch your campaigns.",
    steps: [
      "Design ad creatives and write ad copy",
      "Launch lead form and WhatsApp / messaging campaigns",
      "Add qualifying questions to filter low-quality leads",
      "Start delivering fresh leads to you daily",
    ],
    outro: "At the end of this phase, leads start coming in every day.",
  },
  {
    title: "Phase 3: Optimise & Scale",
    intro: "With data coming in, we improve and scale what’s working.",
    steps: [
      "Daily monitoring and campaign optimisation",
      "Testing new creatives and audiences",
      "Lowering cost per lead while improving quality",
      "Clear, transparent reporting on results",
    ],
    outro: "This is where your lead flow becomes predictable.",
  },
];

const builtOn = [
  "Proven Meta Ads strategies for finance, real estate, healthcare and restaurant businesses",
  "Fresh paid leads delivered to you every single day",
  "A done-for-you setup: we handle the ads, you handle the sales",
  "Focus on lead quality, not just lead numbers",
];

const faqs = [
  ["Which businesses do you work with?", "We mainly work with the finance field (stock brokers, insurance agents, financial and stock market advisors) and real estate builders and developers. We also bring new patients to clinics, hospitals and healthcare service providers, footfall to newly opened restaurants and cafes, and run lead ads for any business that needs fresh leads every day."],
  ["Do you guarantee sales or just leads?", "We generate the leads and keep improving their quality. Converting them into sales depends on how quickly and well your team calls and follows up."],
  ["How quickly will I start getting leads?", "Once your campaigns are set up and approved by Meta, leads usually start coming in within the first few days."],
  ["Can you bring footfall to my new restaurant or cafe?", "Yes. We run location-targeted ads with launch offers to people living and working near you, so they visit your restaurant or cafe."],
  ["Will the leads be from my city?", "Yes. We target the locations you want, whether that’s a city, a few areas, a state or the whole country."],
  ["What will my cost per lead be?", "It depends on your industry, location and offer. We focus on bringing your cost per lead down over time while keeping quality high."],
  ["How much ad spend is required?", "It depends on how many leads you need every day. We’ll recommend a starting budget on the call based on your business and goals."],
  ["Why do i have to pay ₹49?", "The small fee filters out people who aren’t serious, so we can give our full attention to business owners who are ready to grow."],
];

function Cta({ id, className = "cta" }: { id?: string; className?: string }) {
  return (
    <a href={APPLY_HREF} className={className} id={id}>
      Apply To Work With Us
    </a>
  );
}

export default function MetaAdsLanding() {
  return (
    <div className="lp">
      <main className="page">
        {/* ============ HERO ============ */}
        <section className="hero container">
          <div className="pill reveal">Meta Ads Lead Generation Specialists</div>

          <h1 className="hero-title reveal">
            Get <span className="hl">Fresh, Qualified Leads Every Single Day</span> For Your
            Business With Meta Ads
          </h1>

          <p className="hero-sub reveal">
            We run Facebook &amp; Instagram ads for finance businesses, real estate builders,
            clinics &amp; hospitals, and restaurants &amp; cafes, delivering daily leads, new
            patients and walk-in footfall so your sales keep growing.
          </p>

          <div className="video-card reveal">
            <div className="video-head">Watch This Video For A Breakdown</div>
            <div className="video-frame" id="videoFrame" data-src={VIDEO_SRC || undefined}>
              {VIDEO_THUMB ? <img src={VIDEO_THUMB} alt="Video breakdown" className="video-thumb" /> : null}
              <div className="video-placeholder">
                <span>Daily Leads With Meta Ads</span>
              </div>
              <button className="play-btn" type="button" aria-label="Play video">
                <svg viewBox="0 0 24 24" width="34" height="34">
                  <path d="M8 5v14l11-7z" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>

          <Cta className="cta reveal" />
        </section>

        <div className="drip-divider" aria-hidden="true">
          <svg viewBox="0 0 400 40" preserveAspectRatio="none">
            <path d="M0 0 H400 V3 H222 C214 3 210 8 208 18 C206 30 203 36 200 36 C197 36 194 30 192 18 C190 8 186 3 178 3 H0 Z" fill="#f1f2f2" />
          </svg>
        </div>

        {/* ============ WHO IS THIS FOR ============ */}
        <section className="who container">
          <h2 className="section-title reveal">Who Is This For?</h2>

          <div className="fit-card reveal">
            <div className="fit-tag">🤩 This Is Built For:</div>
            <ul className="fit-list">
              {builtFor.map((t) => (
                <li key={t}><span className="ic ic-yes" />{t}</li>
              ))}
            </ul>
          </div>

          <div className="fit-card reveal">
            <div className="fit-tag">🙁 This is NOT For:</div>
            <ul className="fit-list compact">
              {notFor.map((t) => (
                <li key={t}><span className="ic ic-no" />{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <div className="wave-divider" aria-hidden="true">
          <svg viewBox="0 0 400 50" preserveAspectRatio="none">
            <path d="M0 0 H400 V18 C340 14 300 40 240 40 C170 40 120 4 0 2 Z" fill="#f1f2f2" />
          </svg>
        </div>

        {/* ============ RESULTS ============ */}
        <section className="results container">
          <h2 className="section-title reveal">Real Results That Speak for Us.</h2>
          <p className="section-sub reveal">
            Real Meta Ads campaigns we run for finance and real estate businesses: 10,000+ leads
            and enquiries generated, at as low as ₹10 per result.
          </p>

          <div className="proof-box results-shots reveal">
            {RESULT_SHOTS.map((src, i) => (
              <img key={src} src={src} alt={`Ad campaign result ${i + 1}`} loading="lazy" />
            ))}
          </div>

          <div className="proof-box calls-grid reveal">
            {Array.from({ length: 12 }, (_, i) => (
              <div className="call-shot" key={i}>
                <div className="mock">
                  <div className={`tile ${i % 2 ? "me" : "them"}`} />
                  <div className={`tile ${i % 2 ? "them" : "me"}`} />
                </div>
                {CALL_SHOTS[i] ? <img src={CALL_SHOTS[i]} alt={`Sales call ${i + 1}`} loading="lazy" /> : null}
              </div>
            ))}
          </div>
        </section>

        {/* ============ WHY STUCK ============ */}
        <section className="stuck container">
          <h2 className="section-title reveal">Why Most Businesses Struggle To Get Leads?</h2>
          <p className="section-sub reveal">If you’re honest, this probably feels familiar:</p>

          <div className="point-card reveal">
            {struggles.map(([h, p]) => (
              <div className="point" key={h}>
                <span className="ic ic-x" />
                <div><h3>{h}</h3><p>{p}</p></div>
              </div>
            ))}
            <hr className="rule" />
            <p className="card-note">
              You know other brokers, builders, clinics and restaurants are getting daily leads and
              customers from Meta Ads. You just haven’t had the right team running your ads yet.
            </p>
            <Cta />
          </div>
        </section>

        {/* ============ COMPLETE SYSTEM ============ */}
        <section className="complete container">
          <h2 className="section-title reveal">A Complete Meta Ads Lead Generation System</h2>
          <p className="section-sub reveal">
            We plan, create and manage your Facebook &amp; Instagram ads end to end, so fresh,
            interested leads reach you every single day.
          </p>

          <div className="point-card reveal">
            {system.map(([h, p]) => (
              <div className="point" key={h}>
                <span className="ic ic-check" />
                <div><h3>{h}</h3><p>{p}</p></div>
              </div>
            ))}
            <hr className="rule" />
            <p className="card-note">We bring the leads every day. You focus on calling and closing.</p>
            <Cta />
          </div>
        </section>

        {/* ============ HOW IT WORKS ============ */}
        <section className="how container">
          <h2 className="section-title reveal">How this System Works?</h2>

          {phases.map((ph) => (
            <div className="phase reveal" key={ph.title}>
              <h3>{ph.title}</h3>
              <p>{ph.intro}</p>
              <ul>
                {ph.steps.map((s) => <li key={s}>{s}</li>)}
              </ul>
              <p>{ph.outro}</p>
            </div>
          ))}

          <div className="phase roles reveal">
            <h4>Your Role:</h4>
            <p>Call the leads quickly, follow up properly, and close the sales.</p>
            <h4 className="mt">Our Role:</h4>
            <p>Plan, create, run and optimise your Meta Ads so fresh leads keep coming every day.</p>
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section className="about container">
          <div className="about-card reveal">
            <h2>Hey, I Am Harsh Gondaliya</h2>
            <p className="about-lead">
              I’m a Meta Ads lead generation specialist at MetaHeads. We run ads mainly for the
              finance field (stock brokers, insurance and stock market advisors) and for real estate
              builders selling flats, showrooms and offices. We also bring new patients to clinics,
              hospitals and healthcare service providers, and footfall to newly opened restaurants
              and cafes. Our job is simple: generate fresh leads and customers for your business
              every day and help you grow your daily sales.
            </p>

            <h3>What This System Is Built On</h3>
            <ul className="built-list">
              {builtOn.map((t) => (
                <li key={t}><span className="ic ic-box" />{t}</li>
              ))}
            </ul>

            <p className="about-lead">
              If you want to run Meta Ads and get new paid leads for your business every day,
              we’ll help you do it.
            </p>

            {ABOUT_PHOTO ? (
              <div className="about-photo">
                <img src={ABOUT_PHOTO} alt="Harsh Gondaliya" />
              </div>
            ) : null}
          </div>
        </section>

        {/* ============ FAQ ============ */}
        <section className="faq container">
          <h2 className="section-title reveal">Frequently Asked Questions!</h2>

          <div className="faq-list">
            {faqs.map(([q, a]) => (
              <div className="faq-item reveal" key={q}>
                <button className="faq-q" type="button" aria-expanded="false">
                  {q}
                  <span className="chev" />
                </button>
                <div className="faq-a"><p>{a}</p></div>
              </div>
            ))}
          </div>

          <Cta className="cta reveal" id="apply" />
        </section>
      </main>

      {/* ============ FOOTER ============ */}
      <footer className="footer">
        <nav className="foot-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms &amp; Conditions</a>
          <a href="/contact">Contact Us</a>
        </nav>
        <p className="disclaimer">
          This site is not a part of the Facebook™ website or Facebook™ Inc. Additionally, this site
          is NOT endorsed by Facebook™ in any way. FACEBOOK™ is a trademark of FACEBOOK™, Inc. As
          stipulated by law, we cannot and do not make any guarantees about your ability to get
          results or earn any money with our ideas, information, tools, or strategies. We are here
          to help you by giving great content, direction, and strategies that have worked for us and
          our clients, and that we believe can help you move forward. All terms, privacy policies,
          and disclaimers for this program and website can be accessed via the links provided. We
          believe in transparency and integrity, and we hold ourselves (and you) to a high standard
          of honesty.
        </p>
        <p className="copy">Copyright © {new Date().getFullYear()} Creatolive. All Rights Reserved.</p>
      </footer>

      {/* ============ STICKY BAR ============ */}
      <div className="sticky-bar" id="stickyBar">
        <div className="sticky-inner">
          <p>Apply To Work With Us - Just ₹99</p>
          <a href={APPLY_HREF} className="book-btn">
            BOOK NOW{" "}
            <span className="arrow-box">
              <svg viewBox="0 0 10 10" width="10" height="10">
                <path d="M3 1l5 4-5 4z" fill="currentColor" />
              </svg>
            </span>
          </a>
        </div>
      </div>

      <LandingScripts />
    </div>
  );
}
