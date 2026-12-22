import { showcase } from "@/lib/home-content";
import Film from "@/components/home/Film";

/**
 * Second home section, ported from the reference "film" block: a grid of
 * client logos above the video card. Each logo is a single-colour shape
 * painted through a CSS mask: grey, white on hover.
 */
export default function Showcase() {
  if (showcase.logos.length === 0 && !showcase.film) return null;

  return (
    <section className="showcase" id="showcase" aria-label="Our work in motion">
      {showcase.logos.length > 0 ? (
        <div className="showcase__logos">
          <ul className="logo-grid" aria-label={showcase.logosLabel}>
            {showcase.logos.map((logo) => (
              <li key={logo.name}>
                <span
                  className="logo-grid__mark"
                  role="img"
                  aria-label={logo.name}
                  style={
                    {
                      WebkitMaskImage: `url(${logo.src})`,
                      maskImage: `url(${logo.src})`,
                      "--ar": logo.ratio,
                      "--h": `${logo.height}px`,
                    } as React.CSSProperties
                  }
                />
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {showcase.film ? (
        <div className="showcase__film">
          <Film film={showcase.film} />
        </div>
      ) : null}
    </section>
  );
}
