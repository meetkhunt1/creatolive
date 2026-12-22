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
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-intro">
              <h1 className="block-title contact-intro__title">
                {contactIntro.title}
              </h1>
              <div className="contact-intro__desc">
                <p>{contactIntro.description}</p>
              </div>

              <div className="contact-office">
                <h2>{contactIntro.officeHeading}</h2>
                <ul>
                  <li>
                    <a href={brand.phoneHref}>{brand.phone}</a>
                  </li>
                  <li>
                    <a href={brand.emailHref}>{brand.email}</a>
                  </li>
                  {brand.address ? (
                    <li>
                      <span>{brand.address}</span>
                    </li>
                  ) : null}
                </ul>
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      <Faq variant="plain" />
    </>
  );
}
