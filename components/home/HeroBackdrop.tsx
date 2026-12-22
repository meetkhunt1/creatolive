import { heroBackdrop } from "@/lib/home-content";

/** Columns on the tilted plane, and rows per half of the looping track. */
const COLUMNS = 16;
const ROWS_PER_HALF = 10;

/**
 * Decorative wall behind the hero, ported from the reference hero
 * (".r21-run"): a grid of 9:16 thumbnails on a plane tilted back in 3D that
 * rolls toward the viewer forever, a blue horizon line, a fog fade so the
 * copy stays readable, and blurred ambient images for colour.
 *
 * The track holds the same tiles twice and animates from -50% to 0, so the
 * loop has no seam. Everything is aria-hidden: it carries no content.
 */
export default function HeroBackdrop() {
  const { tiles, ambient } = heroBackdrop;
  if (tiles.length === 0) return null;

  const half = Array.from(
    { length: COLUMNS * ROWS_PER_HALF },
    (_, i) => tiles[i % tiles.length],
  );
  const track = [...half, ...half];

  return (
    <>
      <div className="hero-run" aria-hidden="true">
        <div className="hero-run__plane">
          <div className="hero-run__track">
            {track.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                width={200}
                height={356}
                loading="lazy"
                decoding="async"
              />
            ))}
          </div>
        </div>
        <span className="hero-run__horizon" />
        <div className="hero-run__fog" />
      </div>

      {ambient.length > 0 ? (
        <div className="hero-amb" aria-hidden="true">
          {ambient.map((src) => (
            <img key={src} src={src} alt="" decoding="async" />
          ))}
        </div>
      ) : null}
    </>
  );
}
