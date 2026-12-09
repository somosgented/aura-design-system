---
version: "alpha"
name: "Lumenreach"
description: "Cinematic photo-field tiles, a transparent header over a winter sky, soft gray product cards and sparing cobalt pills, a flavor of Aura for consumer wearables storefront pages."
extends: "../../DESIGN.md"
colors:
  primary: "#0040dc"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-container: "#f3f4f5"
  on-surface: "#111112"
  on-surface-variant: "#686a6e"
  outline: "#e4e6e8"
typography:
  headline-display:
    fontFamily: "Figtree"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: 0em
  body-md:
    fontFamily: "Figtree"
    fontWeight: 400
    lineHeight: 1.47
  label-md:
    fontFamily: "Figtree"
    fontSize: 15px
    fontWeight: 500
    letterSpacing: 0em
rounded:
  md: 8px
  surface: 24px
  full: 9999px
spacing:
  unit: 13px
  section: 80px
  max-width: 1216px
aura:
  theme:
    light:
      accent: "#0040dc"
      gray: "#787b81"
      background: "#ffffff"
    dark:
      accent: "#3b68f0"
      gray: "#848890"
      background: "#0f1012"
  fonts:
    sans: "Figtree"
    display: "Figtree"
    label: "Figtree"
    href: "https://fonts.googleapis.com/css2?family=Figtree:wght@300;400;500&display=swap"
  hero: "field"
  headingWeight: 500
  radius:
    button: "9999px"
    input: "8px"
    surface: "24px"
  tokens:
    light:
      canvas: "#ffffff"
      surface: "#f3f4f5"
      surface-soft: "#f5f6f7"
      card-edge: "#eaecee"
      card: "#ffffff"
      ink: "#111112"
      muted: "#686a6e"
      line: "#e4e6e8"
      control-line: "#83868c"
      primary: "#0040dc"
      primary-hover: "#0036bd"
      link: "#0040dc"
      focus: "#0040dc"
      invalid: "#a32f2c"
      silhouette: "#1c1d20"
      silhouette-glint: "#9a9da3"
      on-dark: "#ffffff"
      on-dark-line: "#8ba7f4"
      on-photo-hover: "color-mix(in srgb, white 18%, transparent)"
      on-photo-ring: "#8d929b"
      glass: "color-mix(in srgb, #f3f4f5 70%, transparent)"
      glass-line: "color-mix(in srgb, white 10%, transparent)"
      glass-ink: "#111112"
      photo-ink: "#070a12"
      photo-scrim: "#0a0f1c"
      photo-light: "#fff3df"
      photo-glint: "#f4f8ff"
      photo-zenith: "#1f4f9c"
      photo-sky: "#4f86cf"
      photo-haze: "#d6e5f4"
      photo-snow: "#f2f6fb"
      photo-snow-shade: "#a3b6d1"
      photo-ridge: "#6f86a8"
      photo-pine: "#17221f"
      photo-wine: "#7a1730"
      photo-velvet: "#4a0b1c"
      photo-merlot: "#22060f"
      photo-amber: "#f0a860"
      photo-terracotta: "#b2382a"
      photo-ember: "#5c140f"
      photo-pale-sky: "#b4d3ee"
      photo-sun: "#fff2c4"
      photo-rust: "#b4501f"
      photo-dusk: "#4f78a3"
      photo-khaki: "#b9ad78"
      photo-olive: "#7b7a3e"
      photo-moss: "#3b3b1c"
      photo-coral: "#d9505a"
      photo-steel: "#3d79a8"
      photo-steel-deep: "#12304d"
      photo-lichen: "#8d9a45"
      photo-sage: "#9db39a"
      photo-sage-deep: "#3f5a45"
      photo-linen: "#ece9dc"
      photo-slate: "#5c7390"
      photo-slate-deep: "#1d2a3b"
      photo-walnut: "#6b3a1d"
      photo-walnut-deep: "#2a1409"
      photo-honey: "#d98a3a"
      photo-cobalt: "#1f5ee6"
      photo-azure: "#7fb2f4"
      photo-cobalt-deep: "#0b2a86"
      photo-ultramarine: "#1838c8"
      photo-indigo: "#081650"
      photo-sand: "#e8c89a"
      photo-apricot: "#f2a878"
      photo-cream: "#fbe9d2"
    dark:
      canvas: "#0f1012"
      surface: "#191a1d"
      surface-soft: "#1d1e22"
      card-edge: "rgb(255 255 255 / 8%)"
      card: "#222428"
      ink: "#eceef1"
      muted: "#a9acb3"
      line: "rgb(255 255 255 / 14%)"
      control-line: "#92969e"
      primary: "#3b68f0"
      primary-hover: "#355edc"
      link: "#8fb0ff"
      focus: "#8fb0ff"
      invalid: "#ffb5a9"
      silhouette: "#e6e8eb"
      silhouette-glint: "#7d8189"
      on-dark: "#ffffff"
      on-dark-line: "#8ba7f4"
      on-photo-hover: "color-mix(in srgb, white 18%, transparent)"
      on-photo-ring: "#8d929b"
      glass: "color-mix(in srgb, #f3f4f5 70%, transparent)"
      glass-line: "color-mix(in srgb, white 10%, transparent)"
      glass-ink: "#111112"
      photo-ink: "#070a12"
      photo-scrim: "#0a0f1c"
      photo-light: "#fff3df"
      photo-glint: "#f4f8ff"
      photo-zenith: "#1f4f9c"
      photo-sky: "#4f86cf"
      photo-haze: "#d6e5f4"
      photo-snow: "#f2f6fb"
      photo-snow-shade: "#a3b6d1"
      photo-ridge: "#6f86a8"
      photo-pine: "#17221f"
      photo-wine: "#7a1730"
      photo-velvet: "#4a0b1c"
      photo-merlot: "#22060f"
      photo-amber: "#f0a860"
      photo-terracotta: "#b2382a"
      photo-ember: "#5c140f"
      photo-pale-sky: "#b4d3ee"
      photo-sun: "#fff2c4"
      photo-rust: "#b4501f"
      photo-dusk: "#4f78a3"
      photo-khaki: "#b9ad78"
      photo-olive: "#7b7a3e"
      photo-moss: "#3b3b1c"
      photo-coral: "#d9505a"
      photo-steel: "#3d79a8"
      photo-steel-deep: "#12304d"
      photo-lichen: "#8d9a45"
      photo-sage: "#9db39a"
      photo-sage-deep: "#3f5a45"
      photo-linen: "#ece9dc"
      photo-slate: "#5c7390"
      photo-slate-deep: "#1d2a3b"
      photo-walnut: "#6b3a1d"
      photo-walnut-deep: "#2a1409"
      photo-honey: "#d98a3a"
      photo-cobalt: "#1f5ee6"
      photo-azure: "#7fb2f4"
      photo-cobalt-deep: "#0b2a86"
      photo-ultramarine: "#1838c8"
      photo-indigo: "#081650"
      photo-sand: "#e8c89a"
      photo-apricot: "#f2a878"
      photo-cream: "#fbe9d2"
---
# Lumenreach

> White pages, cinematic color fields and one cobalt pill at a time. Built on Aura.

This file is a theme over Aura, not a separate system. It sets color seeds, type, radius, imagery and voice. Everything it leaves out follows the base Aura spec at `extends` (13px grid, accent and gray step roles, icons, forms, accessibility). All copy, products, figures and pictures in the showcase are fictional.

## Apply to an Aura project

1. Save this flavor as `DESIGN.theme.md` beside the base `DESIGN.md`. This file wins on color, type, radius, imagery and motion; the base wins on grid, accessibility, icons and forms.
2. Load the generated sibling `theme.css` after the Aura foundation. Keep its scale declarations and its light and dark token blocks together, and do not hand-edit the generated values.
3. Use its one Figtree stylesheet for the display, body and label stacks. The three weights are 300, 400 and 500. Nothing on the page uses a heavier weight.
4. Carry the tokens into the components below and scope storefront styles to `.lr`. Build every picture as a `div.photo` field from the `--photo-*` tokens; do not add image files, painted scenes or SVG gradients. Only the hero adds four flat landscape paths.
5. Supply the store's own collection names and fitting details. The gallery uses fictional products and sample terms.
6. Check both appearances, the 360px crop, keyboard focus over the photo fields and reduced motion.

## Overview

A soft gray offer strip sits above a 648px daylight winter scene: deep blue sky, crisp snowy peaks, a dark pine line and a sunlit slope. The navigation floats on that scene with no bar behind it, in white type, and the title rests on the pine line. Below it, four soft gray cards hold small dark product cut-outs, then a mosaic of 24px-rounded color fields carries the collection: one wide velvet field, eight squares and a closing wide field. Each field is a stack of CSS gradients that behaves like a lit photograph (key light, bloom, darker floor, vignette) with at most one flat product silhouette in its upper half and the copy at its foot. The rest of the page stays quiet: white canvas, near-black type, a gray benefits band and cobalt only where something can be pressed or followed.

## Colors

| Role | Tokens | Light | Dark |
| --- | --- | --- | --- |
| Page, soft band, raised card | `--canvas`, `--surface`, `--card` | `#ffffff`, `#f3f4f5`, `#ffffff` | `#0f1012`, `#191a1d`, `#222428` |
| Category card and its hairline | `--surface-soft`, `--card-edge` | `#f5f6f7`, `#eaecee` | `#1d1e22`, white at 8% |
| Copy and captions | `--ink`, `--muted` | `#111112`, `#686a6e` | `#eceef1`, `#a9acb3` |
| Dividers and control edges | `--line`, `--control-line` | `#e4e6e8`, `#83868c` | white at 14%, `#92969e` |
| Solid action and hover | `--primary`, `--primary-hover` | `#0040dc`, `#0036bd` | `#3b68f0`, `#355edc` |
| Links, line icons and focus | `--link`, `--focus` | `#0040dc` | `#8fb0ff` |
| Validation | `--invalid` | `#a32f2c` | `#ffb5a9` |
| Card silhouettes | `--silhouette`, `--silhouette-glint` | `#1c1d20`, `#9a9da3` | `#e6e8eb`, `#7d8189` |

Cobalt is reserved for the primary pill, text links, the benefit line icons, the footer channel glyphs, the footer mark and focus rings. Headings, navigation on white, category labels and benefit copy stay in `--ink`.

Fixed tokens serve everything that sits on a photo field and do not change with the appearance: `--on-dark` (white type, the header mark and the pause ring), `--on-dark-line` (`#8ba7f4`, the 2px rim of a primary pill on a field), `--on-photo-hover` (white at 18%, the hover pill behind header links and icon buttons) and `--on-photo-ring` (`#8d929b`, the opaque 1.5px ring of the header icon buttons). The ring is a solid mid-light gray on purpose: it keeps 3:1 against the shaded sky behind the header and against either page canvas, so the boundary holds whatever sits behind the floating header. The frosted secondary pill uses `--glass` (`#f3f4f5` at 70%), `--glass-line` (white at 10%) and `--glass-ink` (`#111112`).

### Photo direction

Pictures are CSS photo fields, never files or illustrations. Each `.photo--NAME` class layers three to seven gradients built from these token families with `color-mix()`: a base linear gradient for the backdrop, two or three radial gradients for the key light, bloom and a darker floor, then a `::after` layer with a soft vignette and a bottom scrim. The art keeps the same values in light and dark.

| Field | Family | Mood |
| --- | --- | --- |
| Hero | `--photo-zenith`, `--photo-sky`, `--photo-haze`, `--photo-snow`, `--photo-snow-shade`, `--photo-ridge`, `--photo-pine`, `--photo-light`, `--photo-sun` | Bright winter daylight: a deep blue zenith paling to a cold haze above the peaks, a low sun glow on the left, three crisp conic peaks with a sunlit and a shaded face, a haze band at their base, a dark pine line and a sunlit snow slope with a blue shadow across the lower third |
| Wide feature | `--photo-wine`, `--photo-velvet`, `--photo-merlot`, `--photo-amber` | Gathered wine velvet in two repeating fold gradients under a warm spotlight |
| Square 1 | `--photo-terracotta`, `--photo-ember` | Terracotta wall in slanting warm light |
| Square 2 | `--photo-pale-sky`, `--photo-sun`, `--photo-rust`, `--photo-dusk` | Pale winter sky with a low sun bloom and an orange glow rising from below |
| Square 3 | `--photo-khaki`, `--photo-olive`, `--photo-moss`, `--photo-coral` | Warm olive studio wall with window light and a coral glow at the lower left |
| Square 4 | `--photo-steel`, `--photo-steel-deep`, `--photo-lichen` | Cool steel blue with a lichen tint in the upper corner |
| Square 5 | `--photo-sage`, `--photo-sage-deep`, `--photo-linen` | Sage linen in soft daylight |
| Square 6 | `--photo-slate`, `--photo-slate-deep` | Slate blue with a cool rim light |
| Square 7 | `--photo-walnut`, `--photo-walnut-deep`, `--photo-honey` | Walnut paneling with faint seams and an amber lamp glow |
| Square 8 | `--photo-cobalt`, `--photo-azure`, `--photo-cobalt-deep` | Bright clear cobalt sky with a pale bloom on the right |
| Closing wide | `--photo-ultramarine`, `--photo-indigo`, `--photo-azure` | Rippling indigo fabric with a satin sheen |
| Journal poster | `--photo-cobalt-deep`, `--photo-indigo`, `--photo-sand`, `--photo-azure` | Two overlapping discs on a deep blue poster with white poster type |
| Journal still life | `--photo-apricot`, `--photo-cream`, `--photo-ember` | Striped apricot cloth with a soft contact shadow |

The hero is the one field with drawn edges. Behind the gradients' crisp conic peaks, a `svg.landscape` (`viewBox="0 0 1280 648"`, `xMidYMax slice`) adds four flat paths filled from the same tokens: the pine line (`--photo-pine`), two thin lift cables (`--photo-pine` at 45%), the snow slope (`--photo-snow`) and its blue shadow (`--photo-snow-shade`). The slope dips toward the center so the title sits on the dark pines while the sides stay sunlit. Peak positions, the haze line, the sun and the sky stop are custom properties (`--peak-near`, `--peak-mid`, `--peak-far`, `--base`, `--sun`, `--sky`); below 640px they move up and the landscape scales to 162% of the hero height from its foot, so the title still lands on the pines.

Shared light tokens are `--photo-light` (warm key light, the hero sun glow, its drifting light and glints), `--photo-glint` (cool bloom), `--photo-ink` (vignette and default silhouette tone) and `--photo-scrim` (hero scrims, pause fill and focus halo). Each tile field sets a local `--floor` to a dark shade of its own family, so the bottom scrim deepens the tile's hue instead of turning it gray.

### Dark mode

Page, bands, cards, fields, panels and the directory follow the active appearance. The photo fields, the header over the hero, the glass pills and every white label on a field keep their values. Category silhouettes flip to `--silhouette` light on the dark card. The Discover panel and the site menu take the active card, canvas and ink.

## Typography

| Element | Desktop | 360px | Weight |
| --- | --- | --- | --- |
| Hero title | 61px / 70px | 38px / 46px | 500 |
| Category introduction | 38px / 46px | 28px / 36px | 500 |
| Studio headings | 38px / 46px | 28px / 34px | 500 |
| Tile, benefits and journal headings | 48px / 55px | 34px / 41px | 500 |
| Benefit card title | 27px / 33px | 24px / 31px | 300 |
| Journal caption | 24px / 32px | 20px / 27px | 300 |
| Studio figures | 44px | 44px | 500 |
| Customer quote | 32px / 40px | 24px / 30px | 500 |
| Tile eyebrow and hero subtitle | 16px / 22px and 16px / 24px | same | 400 |
| Wordmark | 18px / 24px | 18px / 24px | 500 |

Figtree carries every role with normal letter-spacing; no element tracks tighter than 0. Navigation links are 15px / 20px at 400, button labels 15px / 20px at 500, body copy and category labels 15px / 22px at 400. Fields use 17px type and footer fine print 12px / 17px. Headings use balanced wrapping.

## Layout

At 1280px the content frame measures 1216px across with 32px gutters. The offer strip is 48px. The 64px navigation is absolutely positioned over the hero and scrolls away with it. The hero is 648px tall; its title, subtitle and two 52px pills sit above a 48px bottom inset.

The category heading starts 96px below the hero, then a 40px gap leads to four 280 × 139px cards. The mosaic follows 32px lower: a 1216 × 532px wide field, eight 592px squares in four rows and a closing wide field, all 32px apart. Sections then run on an 80px rhythm: the benefits band (80px padding, 64px under its heading, four 280 × 356px cards) and the journal (two 592 × 333px fields).

At 360px the offer strip wraps within 64px, the header is 56px and the hero 530px, with its pills stacked 8px apart. Category cards scroll at 170 × 132px from a 16px gutter. Tiles are 312px wide (24px from the edge), at least 416px tall and 16px apart, with the copy 24px above their foot. Sections use 48px padding and the benefits row scrolls in 252px cards.

| Storefront measure | Nearest Aura half step | Use |
| --- | --- | --- |
| 8px | 0.5 | Stacked hero pills and field rounding |
| 16px | 1 | Phone gutters and pill gaps |
| 24px | 2 | Phone tile inset and tile copy foot |
| 32px | 2.5 | Desktop gutters and mosaic gaps |
| 40px | 3 | Benefit card padding |
| 48px | 3.5 | Phone sections and desktop tile copy foot |
| 64px | 5 | Desktop band heading gap |
| 80px | 6 | Desktop section padding |
| 96px | 7.5 | Desktop catalog opening |

## Elevation & Depth

Tiles, cards and bands carry no shadows. Depth comes from inside the photo fields: a base gradient, radial key light and bloom, a darker floor, the product silhouette, then the `::after` vignette and floor-tinted scrim on top. The hero adds a top shade from `--photo-scrim` at 68% fading out over 168px (150px on phones) so the white navigation reads at 4.5:1 or better, a soft center scrim (an ellipse 40% wide, 50% below 960px, centered at 88% of the height) behind the subtitle and pills, and a short band at the foot. On phones a taller bottom scrim covers the stacked copy.

Secondary pills are frosted: `--glass` behind a 40px backdrop blur with saturate 3 and brightness 1.2, so they pick up the tint of the field behind them, plus a 1px ring of `--photo-scrim` at 60%. The badge uses `--photo-scrim` at 62% with a 20px blur and a 1px white border. Only the Discover panel casts a shadow: an 18px drop with 48px blur, mixed from `--photo-ink` at 22%.

## Shapes

Tiles, journal fields, category and benefit cards, the fitting panel, plans and the Discover panel have 24px corners. Buttons are full pills and fields have 8px corners. Header icon buttons are 32px circles with a 1.5px `--on-photo-ring`; the pause button is a 36px circle with a 1.5px `--on-dark` ring over a 72% `--photo-scrim` fill.

Products appear as four shared flat symbols: `s-round` (round frames), `s-wrap` (a sport wraparound: one continuous lens band with a nose notch and small bridge, a slight brow bar along the top and short temple arms angled back from the outer ends), `s-headset` and `s-pocket` (a small display piece). Each has at most seven simple shapes in one tone (`currentColor`, with lenses and side straps at 72–80% opacity of that tone so the field shows through) and one highlight (`--sil-hi`). On tiles they sit centered in the upper half, at 28–32% of the height and 17–44% of the width; in the journal still life they sit in the middle. On category cards they are 45–56px tall in `--silhouette`. The mark is a rising half-sun over a short rule with three rays, white in the header and cobalt in the footer.

## Components

```
menu-overlay-width: 100vw
dropdown-width: 560px
quote-font: Figtree
quote-size: 32px
```

- **NavigationMenu.** No background or blur over the hero. Header links and the Discover button have no border and a transparent background in every state; four white 15px links use 32px pill targets with 12px padding. On hover a `::before` layer fills the pill with `--on-photo-hover`; keyboard focus shows only the focus ring, and the open Discover state turns its chevron. Header icon buttons (menu, search, region, bag, account) share the `--on-photo-ring` ring and the same hover layer. Discover opens a white two-column, six-link panel measuring `min(560px, calc(100vw - 32px))` with 24px corners and ink text. Escape returns focus to Discover; leaving it with focus or clicking outside closes it. Focus on the header and on photo fields is a 2px white outline at 2px offset over a 6px `--photo-scrim` halo.
- **Dialog.** Below 960px the hamburger precedes the mark. A native modal dialog fills 100vw × 100vh; its open state is a top-aligned flex column. It traps keyboard focus and locks page scrolling. The close button and Escape return focus to the hamburger.
- **Button and Badge.** Field pills are 44px with 10px × 22px padding, 52px with 14px × 30px in the hero. The primary pill is `--primary` with a white label and a 2px `--on-dark-line` rim on fields; the secondary pill is glass with ink. Off the fields, outlined pills use `--control-line`. Product names are in the accessible action labels. One tile carries the sample benefit badge.
- **Card.** Category cards are `--surface-soft` with a quiet 1px `--card-edge` hairline; the silhouette above a 15px label identifies each card. Benefit cards are white on the `--surface` band with a 48px cobalt line icon, a 300-weight title and ink copy. Journal entries pair a 16:9 photo field with a 300-weight caption.
- **Input and NativeSelect.** The newsletter pairs a 58px email field with an outlined Join pill and linked terms. The fitting form requires a name, email, frame shape and message. Both forms validate locally and announce the result in a polite live region. Placeholders use `--muted` at full opacity. Fields show a 2px `--focus` ring at 3px offset and a 2px `--invalid` border when invalid. Native selects use a two-part chevron.
- **Stat, Table and Card.** Four sample figures lead into three frame details. A captioned table compares three models in a focusable scroll region. Three monthly care plans follow the fitting form; the middle plan has the solid action.
- **Accordion and quote.** Three FAQ buttons disclose their answers in a column up to 760px wide and expose their expanded state. The closing quote overrides Aura's uppercase style: Figtree 500, 32px, sentence case, normal tracking on both the blockquote and its paragraph.
- **Footer.** Five abstract channel links in cobalt sit below the mark. Three directories follow a 24px link rhythm with 500-weight headings. System, Light and Dark form a radio group with one tab stop, arrow keys and Home/End. A labeled select lists three sample languages.

## Do's and Don'ts

**Do:**
- Build every picture from `--photo-*` tokens as stacked gradients with a light, a floor, a vignette and a scrim under any copy.
- Keep white text over a field at 4.5:1 or better for small copy and 3:1 for headings, measured on the rendered pixels.
- Give primary pills on fields the `--on-dark-line` rim and glass pills their scrim ring so both edges stay at 3:1 against the field.
- Keep one silhouette at most per field, from the four shared symbols, flat and small.
- Reserve cobalt for actions, links, line icons and focus.
- Keep text buttons in the header borderless and transparent; draw their hover pill on a pseudo-element and rely on the focus ring for focus.

**Don't:**
- Do not add image files, painted scenes, SVG gradients, SVG filters or procedural textures. The hero's four flat landscape paths are the only drawn scenery.
- Do not give the header a bar, tint or blur over the hero.
- Do not load or synthesize weights above 500, and do not track headings tighter than 0.
- Do not put `overflow-x: hidden` on `html` or `body`; only the rails and the table scroll inside their own bounds.

## Motion

One light layer drifts: `.photo--hero::before` moves a soft `--photo-light` bloom at 24% by `background-position` from 24% 6% to 72% 22% over 18 seconds, alternating, only under `html.motion`. The 36px button keeps the label "Pause scene animation" and exposes its state only through `aria-pressed`; pressing it pauses the drift and swaps the bars for a play triangle. Reduced motion removes the animation, hides the button and disables transitions. Only the motion-enabled FAQ chevrons rotate, in 0.18 seconds.

The head script reads `?appearance=light` or `?appearance=dark`. System mode follows the device color scheme, including changes while the page is open. The first focusable item is the skip link to the main content.

## Usage example

```html
<body class="lr">
  <article class="tile">
    <div class="photo photo--terracotta" role="img" aria-label="Dark round frames in slanting light against a terracotta wall.">
      <svg class="product sil-round" aria-hidden="true" viewBox="0 0 240 100"><use href="#s-round"/></svg>
    </div>
    <div class="tile-copy">
      <p class="eyebrow">Amber rims, brushed hinges</p>
      <h2>Lumen Arc</h2>
      <div class="actions">
        <a class="pill button-fill" href="#" aria-label="Shop Lumen Arc">Shop</a>
        <a class="pill glass button-pill" href="#" aria-label="Learn more about Lumen Arc">Learn more</a>
      </div>
    </div>
  </article>
</body>
```
