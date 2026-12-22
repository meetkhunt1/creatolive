# Design reference (local only)

Everything the site theme was based on is kept here, so nothing depends on an
outside service.

| File | What it is |
| --- | --- |
| `../sourcecode.html` | Saved HTML of the reference site (adacted.com) |
| `adacted/main.css` | Its stylesheet, downloaded 2026-11-28 (fonts, tokens, components) |
| `og-image.html` | Template for `public/og-image.png`. Open in a browser at 1200×630 and screenshot to regenerate |

## What was taken from it

- **Fonts** (self-hosted in `app/fonts`, loaded in `app/layout.tsx`):
  General Sans 400–700 (Fontshare, ITF Free Font License, see
  `app/fonts/GeneralSans-License`), Instrument Serif Italic and JetBrains Mono
  (Google Fonts, SIL OFL). Downloaded from the official sources, not copied
  from the reference site.
- **Palette**: canvas `#07080A`, panel `#0D0F13`, raised `#13161B`, text
  `#F4F4F2` / `#C5C8CC` / `#A3A9AF`, amber accent `#FFB020` (hover `#FFC14F`). **Creatolive uses its brand blue `#348BFF` (hover `#5AA2FF`) in place of the amber** — same structure, see `--brand` in tokens.css.
- **Look**: bordered 14px-radius panels on the canvas, 10px-radius buttons,
  600-weight headings with tight tracking, mono uppercase eyebrows, serif
  italic accent words.

## Where it lives in the code

- `app/styles/tokens.css`: all colours, sizes and fonts. Change values here.
- `app/styles/theme.css`: imported last, restyles components into the panel look.
- In any heading, wrap words in `<em>` to get the amber serif accent.

## Buttons

Ported 1:1 from the reference's final computed styles. See the mapping table at
the top of the Buttons block in `app/styles/theme.css`.

## Icons

Icons are never drawn by hand. They come from the owner's library at
`D:\Harsh Video Editing Style\library\icons` (see its `ICONS.md`) and are
copied unchanged into `public/icons/`. In use:

- `public/icons/ui/arrow-up-right.svg`: Phosphor Bold `arrow_up_right`, the
  arrow in the button discs (painted with a CSS mask so it can be any colour).
