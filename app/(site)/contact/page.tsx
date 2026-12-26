import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import Faq from "@/components/home/Faq";
import { brand } from "@/lib/home-content";
import { contactIntro } from "@/lib/contact-content";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — Get a Free Growth Plan",
  description:
    "Tell us where you want to grow. Call +91 7574985477 or email info@creatolive.com for a free digital growth plan from Creatolive in Rajkot.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
      <JsonLd data={faqJsonLd()} />
      <section className="ct-hero section--full" aria-labelledby="ct-hero-title">
        <div className="container">
          <div className="ct-grid">
            <div className="ct-intro">
              <p className="tagline">Get In Touch</p>
              <h1 className="ct-title" id="ct-hero-title">
                Let&apos;s Build Something <em>That Grows</em>
              </h1>
              <p className="ct-desc">{contactIntro.description}</p>

              <dl className="ct-channels" aria-label={contactIntro.officeHeading}>
                <div className="ct-channel">
                  <dt>01 &middot; Phone</dt>
                  <dd>
                    <a href={brand.phoneHref}>{brand.phone}</a>
                  </dd>
                </div>
                <div className="ct-channel">
                  <dt>02 &middot; Email</dt>
                  <dd>
                    <a href={brand.emailHref}>{brand.email}</a>
                  </dd>
                </div>
                {brand.address ? (
                  <div className="ct-channel">
                    <dt>03 &middot; Studio</dt>
                    <dd>
                      <span>{brand.address}</span>
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>

            <div className="ct-form-wrap">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Faq variant="plain" className="section--full" />
    </>
  );
}
