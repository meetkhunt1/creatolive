import { aboutCredentials } from "@/lib/about-content";

const GRID_IMAGES = [
  { src: "/img/work/aavilo-card.jpg", alt: "Aavilo campaign creative" },
  { src: "/img/work/hume-cover.jpg", alt: "Hume Health project" },
  { src: "/img/work/kitchen-corner-card.jpg", alt: "Kitchen Corner project" },
];

/** Alternating 3x2 checkerboard grid:
 *  Row 1: Detail 1 | Image 1 | Detail 2
 *  Row 2: Image 2  | Detail 3 | Image 3 */
export default function AboutCredentials() {
  const [item1, item2, item3] = aboutCredentials.items;
  const cells = [
    { kind: "detail" as const, index: 0, item: item1 },
    { kind: "image" as const, image: GRID_IMAGES[0] },
    { kind: "detail" as const, index: 1, item: item2 },
    { kind: "image" as const, image: GRID_IMAGES[1] },
    { kind: "detail" as const, index: 2, item: item3 },
    { kind: "image" as const, image: GRID_IMAGES[2] },
  ];

  return (
    <section
      className="about-creds section--full"
      id="credentials"
      aria-labelledby="about-creds-title"
    >
      <div className="container">
        <div className="about-creds__head">
          <p className="tagline">{aboutCredentials.tagline}</p>
          <h2 className="about-creds__title" id="about-creds-title">
            Growth Specialists, Not a <em>Generalist Agency</em>
          </h2>
        </div>

        <div className="about-checker">
          {cells.map((cell, i) =>
            cell.kind === "image" ? (
              <div className="about-checker__cell about-checker__media" key={`img-${i}`}>
                <img src={cell.image.src} alt={cell.image.alt} loading="lazy" />
              </div>
            ) : (
              <article
                className="about-checker__cell about-checker__detail"
                key={cell.item.title}
              >
                <span className="about-checker__idx" aria-hidden="true">
                  0{cell.index + 1}
                </span>
                <h3 className="about-checker__title">{cell.item.title}</h3>
                <p className="about-checker__text">{cell.item.text}</p>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
