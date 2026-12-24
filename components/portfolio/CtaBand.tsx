import { closingCta } from "@/lib/portfolio-content";
import { isBuiltHref } from "@/lib/routes";

type Cta = { label: string; href: string };

type Props = {
  title?: string;
  subtitle?: string;
  primaryCta?: Cta;
  secondaryCta?: Cta;
  className?: string;
};

/** Closing "let's work together" band used across the inner pages.
 *  Defaults to the portfolio copy; About and Services pass their own. */
export default function CtaBand({
  title = closingCta.title,
  subtitle = closingCta.subtitle,
  primaryCta = closingCta.primaryCta,
  secondaryCta = closingCta.secondaryCta,
  className,
}: Props) {
  return (
    <section className={`cta-band${className ? ` ${className}` : ""}`}>
      <div className="container">
        <div className="section-header">
          <h2 className="title">{title}</h2>
          {subtitle ? <p className="description">{subtitle}</p> : null}
          <div className="btn-row btn-row--center">
            {isBuiltHref(primaryCta.href) ? (
              <a className="btn btn--primary" href={primaryCta.href}>
                {primaryCta.label}
              </a>
            ) : null}
            {isBuiltHref(secondaryCta.href) ? (
              <a className="btn btn--secondary" href={secondaryCta.href}>
                {secondaryCta.label}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
