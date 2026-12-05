---
version: "alpha"
name: "Emberwell"
description: "A warm off-white canvas, a sky-to-magenta glow field under a floating prompt composer and near-black pills, a flavor of Aura for describe-it-and-it-gets-built app studios."
extends: "../../DESIGN.md"
colors:
  primary: "#171717"
  on-primary: "#fafafa"
  surface: "#fbfaf8"
  surface-container: "#f7f6f1"
  on-surface: "#1b1b1b"
  on-surface-variant: "#565552"
  outline: "#81807c"
typography:
  headline-display:
    fontFamily: "Inter Tight"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -0.04em
  body-md:
    fontFamily: "Inter Tight"
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: "Inter Tight"
    fontSize: 14px
    fontWeight: 400
    letterSpacing: 0em
rounded:
  composer: 28px
  card: 26px
  logo: 16px
  case: 14px
  field-foot: 12px
  full: 9999px
spacing:
  unit: 13px
  section: 80px
  max-width: 1174px
aura:
  theme:
    light:
      accent: "#171717"
      gray: "#878682"
      background: "#fbfaf8"
    dark:
      accent: "#f3f2ef"
      gray: "#878683"
      background: "#0f0f0f"
  fonts:
    sans: "Inter Tight"
    display: "Inter Tight"
    label: "Inter Tight"
    href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap"
  hero: "field"
  headingWeight: 600
  radius:
    button: "9999px"
    input: "14px"
    surface: "26px"
  tokens:
    light:
      canvas: "oklch(0.985 0.003 85)"
      surface: "oklch(0.972 0.007 97)"
      card: "oklch(1 0 0)"
      logo-card: "oklch(0.99 0.002 85)"
      bubble: "oklch(1 0 0)"
      device-light: "oklch(1 0 0)"
      device-dark: "oklch(0.2 0 0)"
      ink: "oklch(0.222 0 0)"
      muted: "oklch(0.45 0.005 100)"
      line: "oklch(0.222 0 0 / 0.1)"
      line-soft: "oklch(0.222 0 0 / 0.06)"
      control-line: "oklch(0.6 0.006 100)"
      composer-line: "oklch(0.54 0.006 100)"
      composer-halo: "oklch(1 0 0)"
      primary: "oklch(0.205 0 0)"
      primary-hover: "oklch(0.34 0 0)"
      on-primary: "oklch(0.985 0 0)"
      focus: "oklch(0.5 0.2 264)"
      invalid: "oklch(0.52 0.19 25)"
      composer: "oklch(1 0 0)"
      composer-ink: "oklch(0.222 0 0)"
      shadow: "oklch(0.3 0.03 270 / 0.16)"
      figure-cobalt: "oklch(0.55 0.2 264)"
      figure-violet: "oklch(0.56 0.21 300)"
      figure-magenta: "oklch(0.57 0.24 355)"
      figure-orange: "oklch(0.6 0.19 38)"
      band: "oklch(0.222 0 0)"
      footer: "oklch(0.17 0 0)"
      on-dark: "oklch(1 0 0)"
      on-dark-muted: "oklch(0.78 0.004 100)"
      on-dark-line: "oklch(0.6 0.004 100)"
      figure-cobalt-fixed: "oklch(0.55 0.2 264)"
      figure-magenta-fixed: "oklch(0.57 0.24 355)"
      figure-orange-fixed: "oklch(0.6 0.19 38)"
      glow-sky: "oklch(0.86 0.07 245)"
      glow-haze: "oklch(0.93 0.04 262)"
      glow-cobalt: "oklch(0.62 0.19 262)"
      glow-periwinkle: "oklch(0.7 0.15 275)"
      glow-violet: "oklch(0.66 0.2 300)"
      glow-pink: "oklch(0.78 0.17 340)"
      glow-magenta: "oklch(0.64 0.27 355)"
      glow-coral: "oklch(0.66 0.23 15)"
      glow-orange: "oklch(0.7 0.19 45)"
      glow-berry: "oklch(0.46 0.2 352)"
      glow-cream: "oklch(0.96 0.02 85)"
      photo-lavender: "oklch(0.74 0.08 300)"
      photo-lilac: "oklch(0.88 0.05 310)"
      photo-amber: "oklch(0.72 0.17 55)"
      photo-ember: "oklch(0.6 0.2 38)"
      photo-rust: "oklch(0.45 0.16 32)"
      photo-ink: "oklch(0.15 0.01 30)"
      photo-scrim: "oklch(0.13 0.01 280)"
      photo-teal: "oklch(0.45 0.08 220)"
      photo-moss: "oklch(0.42 0.04 150)"
      photo-stone: "oklch(0.55 0.04 70)"
      photo-plum: "oklch(0.38 0.1 345)"
      photo-sweater: "oklch(0.82 0.07 305)"
      photo-skin: "oklch(0.78 0.06 55)"
      photo-hair: "oklch(0.2 0.02 40)"
      photo-steel: "oklch(0.84 0.005 260)"
    dark:
      canvas: "oklch(0.17 0 0)"
      surface: "oklch(0.22 0 0)"
      card: "oklch(0.25 0 0)"
      logo-card: "oklch(0.2 0 0)"
      bubble: "oklch(0.27 0 0)"
      device-light: "oklch(0.26 0 0)"
      device-dark: "oklch(0.12 0 0)"
      ink: "oklch(0.96 0.003 85)"
      muted: "oklch(0.74 0.005 100)"
      line: "oklch(1 0 0 / 0.12)"
      line-soft: "oklch(1 0 0 / 0.08)"
      control-line: "oklch(0.6 0.004 100)"
      composer-line: "oklch(0.6 0.004 100)"
      composer-halo: "oklch(0.17 0 0)"
      primary: "oklch(0.96 0.003 85)"
      primary-hover: "oklch(0.86 0.003 85)"
      on-primary: "oklch(0.205 0 0)"
      focus: "oklch(0.76 0.12 262)"
      invalid: "oklch(0.8 0.11 25)"
      composer: "oklch(0.24 0 0)"
      composer-ink: "oklch(0.96 0.003 85)"
      shadow: "oklch(0 0 0 / 0.5)"
      figure-cobalt: "oklch(0.72 0.15 262)"
      figure-violet: "oklch(0.74 0.15 300)"
      figure-magenta: "oklch(0.74 0.17 355)"
      figure-orange: "oklch(0.78 0.14 52)"
      band: "oklch(0.21 0 0)"
      footer: "oklch(0.13 0 0)"
      on-dark: "oklch(1 0 0)"
      on-dark-muted: "oklch(0.78 0.004 100)"
      on-dark-line: "oklch(0.6 0.004 100)"
      figure-cobalt-fixed: "oklch(0.55 0.2 264)"
      figure-magenta-fixed: "oklch(0.57 0.24 355)"
      figure-orange-fixed: "oklch(0.6 0.19 38)"
      glow-sky: "oklch(0.86 0.07 245)"
      glow-haze: "oklch(0.93 0.04 262)"
      glow-cobalt: "oklch(0.62 0.19 262)"
      glow-periwinkle: "oklch(0.7 0.15 275)"
      glow-violet: "oklch(0.66 0.2 300)"
      glow-pink: "oklch(0.78 0.17 340)"
      glow-magenta: "oklch(0.64 0.27 355)"
      glow-coral: "oklch(0.66 0.23 15)"
      glow-orange: "oklch(0.7 0.19 45)"
      glow-berry: "oklch(0.46 0.2 352)"
      glow-cream: "oklch(0.96 0.02 85)"
      photo-lavender: "oklch(0.74 0.08 300)"
      photo-lilac: "oklch(0.88 0.05 310)"
      photo-amber: "oklch(0.72 0.17 55)"
      photo-ember: "oklch(0.6 0.2 38)"
      photo-rust: "oklch(0.45 0.16 32)"
      photo-ink: "oklch(0.15 0.01 30)"
      photo-scrim: "oklch(0.13 0.01 280)"
      photo-teal: "oklch(0.45 0.08 220)"
      photo-moss: "oklch(0.42 0.04 150)"
      photo-stone: "oklch(0.55 0.04 70)"
      photo-plum: "oklch(0.38 0.1 345)"
      photo-sweater: "oklch(0.82 0.07 305)"
      photo-skin: "oklch(0.78 0.06 55)"
      photo-hair: "oklch(0.2 0.02 40)"
      photo-steel: "oklch(0.84 0.005 260)"
---
# Emberwell

> A warm off-white page, one glowing field and a prompt box that waits for a sentence. Built on Aura.

This file is a theme over Aura, not a separate system. It sets color seeds, type, radius, glow fields and voice. Everything it leaves out follows the base Aura spec at `extends` (13px grid, accent and gray step roles, icons, forms, accessibility). Every studio, customer, figure and prompt in the showcase is fictional.

## Apply to an Aura project

1. Save this flavor as `DESIGN.theme.md` beside the base `DESIGN.md`. This file wins on color, type, radius, glow fields and motion; the base wins on grid, accessibility, icons and forms.
2. Load the generated sibling `theme.css` after the Aura foundation. Keep its scale declarations and its light and dark token blocks together, and do not hand-edit the generated values.
3. Use its one Inter Tight stylesheet (400, 500, 600) for the display, body and label stacks. Nothing on the page is heavier than 600.
4. Scope page styles under one root class (the showcase uses `.ew` on `body`). Build every gradient from the `--glow-*` and `--photo-*` token families with `color-mix()`; add no image files, no SVG filters and at most a couple of SVG gradients.
5. Supply the product's own prompts, customers and figures. The gallery copy is sample text.
6. Check both appearances, the 360px crop, the 960–999px header, keyboard focus over the fields and reduced motion.

## Overview

The page is a quiet warm off-white (`--canvas`) with near-black type. Its signature sits right under the header: a 736px glow field inset 8px from both viewport edges, its top melting into the page and its foot rounded 12px. The field runs from page white through pale sky into a saturated cobalt band, then violet, bubblegum pink and a hot coral edge, with a cool haze glowing under a centered prompt composer. Below it the page settles into calm product rhythm: a drifting row of app mockups under speech bubbles, a row of fictional wordmarks, a bento of 26px cards (one glowing card of frosted tool bubbles, one pale globe with payment chips), a case carousel built from cinematic CSS photo fields, a numbers card with gradient figures over an exponential bar chart, an Aura product block, and a near-black closing band where the glow rises again behind a second composer. Color lives only in the fields, the figures and the line icons; every action is a near-black or white pill.

## Colors

| Role | Tokens | Light | Dark |
| --- | --- | --- | --- |
| Page, soft card, raised card | `--canvas`, `--surface`, `--card` | `oklch(0.985 0.003 85)`, `oklch(0.972 0.007 97)`, white | `oklch(0.17 0 0)`, `oklch(0.22 0 0)`, `oklch(0.25 0 0)` |
| Logo card, speech bubble | `--logo-card`, `--bubble` | `oklch(0.99 0.002 85)`, white | `oklch(0.2 0 0)`, `oklch(0.27 0 0)` |
| Mockup frames | `--device-light`, `--device-dark` | white, `oklch(0.2 0 0)` | `oklch(0.26 0 0)`, `oklch(0.12 0 0)` |
| Copy and captions | `--ink`, `--muted` | `oklch(0.222 0 0)`, `oklch(0.45 0.005 100)` | `oklch(0.96 0.003 85)`, `oklch(0.74 0.005 100)` |
| Hairlines | `--line`, `--line-soft` | ink at 10% and 6% | white at 12% and 8% |
| Control edges | `--control-line` | `oklch(0.6 0.006 100)` | `oklch(0.6 0.004 100)` |
| Primary pill | `--primary`, `--primary-hover`, `--on-primary` | `oklch(0.205 0 0)`, `oklch(0.34 0 0)`, `oklch(0.985 0 0)` | `oklch(0.96 0.003 85)`, `oklch(0.86 0.003 85)`, `oklch(0.205 0 0)` |
| Focus and validation | `--focus`, `--invalid` | `oklch(0.5 0.2 264)`, `oklch(0.52 0.19 25)` | `oklch(0.76 0.12 262)`, `oklch(0.8 0.11 25)` |
| Composer | `--composer`, `--composer-ink` | white, ink | `oklch(0.24 0 0)`, near-white |
| Composer rim and halo | `--composer-line`, `--composer-halo` | `oklch(0.54 0.006 100)`, white | `oklch(0.6 0.004 100)`, `oklch(0.17 0 0)` |
| Gradient figures and line icons | `--figure-cobalt`, `--figure-violet`, `--figure-magenta`, `--figure-orange` | L 0.55–0.6 | L 0.72–0.78 |
| Closing band, footer | `--band`, `--footer` | `oklch(0.222 0 0)`, `oklch(0.17 0 0)` | `oklch(0.21 0 0)`, `oklch(0.13 0 0)` |
| Soft shadow | `--shadow` | `oklch(0.3 0.03 270 / 0.16)` | black at 50% |

Contrast holds in both appearances: `--ink` on `--canvas` is 16.5:1 light, `--muted` is 7.1:1 on the canvas and 6.9:1 on `--surface`. `--control-line` is 3.8:1 on the canvas, 3.9:1 on white and 3.6:1 on `--surface`; in dark it is 4.8:1 on the canvas and 4.2:1 on the composer. `--composer-line` is 5.1:1 on white and 3.8:1 on the palest sky of the field, and it always sits between the composer surface and the `--composer-halo` ring, so the prompt box keeps a 3:1 edge over any part of the glow. The figure colors stay above 4.1:1 on the light canvas and 7.5:1 on the dark one, so the 64px gradient numbers clear the large-text bar end to end.

Fixed tokens serve everything on the dark band, the footer and the photo fields and do not change with the appearance: `--on-dark` (white), `--on-dark-muted` (8.6:1 on the band), `--on-dark-line` (the 1px rim of the language pill, 4.4:1 on the band) and the `--figure-*-fixed` glyph colors inside the frosted bubbles.

### Glow families

Every gradient on the page is a stack of `radial-gradient()` and `linear-gradient()` layers mixed from these tokens with `color-mix(in oklch, …)`. No layer uses an image, an SVG filter or a literal color.

| Family | Tokens | Where |
| --- | --- | --- |
| Glow | `--glow-sky`, `--glow-haze`, `--glow-cobalt`, `--glow-periwinkle`, `--glow-violet`, `--glow-pink`, `--glow-magenta`, `--glow-coral`, `--glow-orange`, `--glow-berry`, `--glow-cream` | Hero field, tool card, mockups, chart bars and curve, closing band, the mark |
| Photo | `--photo-lavender`, `--photo-lilac`, `--photo-amber`, `--photo-ember`, `--photo-rust`, `--photo-teal`, `--photo-moss`, `--photo-stone`, `--photo-plum`, `--photo-ink`, `--photo-scrim` | Case carousel photo fields and their scrims |
| Figure | `--photo-sweater`, `--photo-skin`, `--photo-hair`, `--photo-steel` | The five flat shapes of the one seated figure on the open case |

**Hero field.** Seven layers, top to bottom: a canvas fade (solid to `--fade-solid`, clear at `--fade-clear`: 15% and 44% in light, 30% and 54% in dark; below 640px 20% and 50%, or 32% and 58% in dark), a canvas halo behind the title (`--halo`, 38% × 14% of the field, 86% × 17% on phones), a `--glow-haze` bloom under the composer, a taller `--glow-sky` to `--glow-periwinkle` column down the middle, two coral-to-magenta lobes rising from the lower corners and the base ramp `--glow-sky` 30% → cobalt-sky 43% → cobalt 51% → periwinkle 62% → violet-pink 69% → pink 79% → pink-magenta 90% → coral 100%. The title and subtitle always sit in the faded top third: measured on the rendered page the subtitle keeps 4.8:1 or better in both appearances.

**Tool card.** A ramp from cobalt-sky through periwinkle, violet-pink, pink and magenta to `--glow-berry`, a violet bloom in the top right corner and a berry scrim from the bottom edge (92%) through 68% at 140px to clear at 240px, so the white title and body keep 5.9:1 or better at every width.

**Closing band.** On `--band`: two cobalt blooms at the side edges, a wide cobalt ellipse from the bottom, two pink arcs (coral-magenta core, pink body, a violet rim, hard falloff at 94%) sized by `--arc` (25% × 40%) and rising from the bottom edge at `--arc-x` (24% and 76%; 46% × 26% at 16% and 84% on phones), and a dark cobalt pocket between them under the composer. The pocket mixes `--band` and `--glow-cobalt` in oklab, because an oklch mix with a neutral swings the hue toward red.

**Photo fields.** `.photo--dusk` (the open case) layers a lilac bloom and a lavender wash on the left, an amber key light and an ember glow on the right over a lavender → amber → ember → rust ramp. The four closed slides are single ramps: `--tide` (stone, ember, rust, teal), `--moss` (moss into teal-black), `--slate` (teal, ink, stone) and `--plum` (rust-plum into lavender-plum). Every field gets the same `::after`: a `--photo-scrim` top shade at 52%, 20% at 16% and clear at 28%, so the white wordmark keeps 4.5:1, and a bottom scrim from full `--photo-scrim` to clear at 58% under the headline and stats.

### Dark mode

Page, cards, bubbles, mockup frames, the composer and the numbers card follow the active appearance. The glow field keeps every glow color; only its top fade is the dark canvas, held longer so the near-white title and subtitle stay on dark. The primary pill inverts to a near-white pill with an ink label; white secondary pills become `--card` gray with near-white text. Logo cards turn `oklch(0.2 0 0)`. The closing band lifts to `oklch(0.21 0 0)` against a `oklch(0.13 0 0)` footer. Photo fields, the tool card and all `--on-dark` text keep their values.

## Typography

| Element | 1280px | 360px | Weight | Tracking |
| --- | --- | --- | --- | --- |
| Hero title | 52px / 52px | 36px / 41.76px | 600 | -0.04em (-0.03em at 360) |
| Hero subtitle | 18px / 26px | 18px / 24px | 400 | normal |
| Showcase heading | 44px / 52.8px | 30px / 34.8px | 600 | -0.04em (-0.03em at 360) |
| Section headings | 36px / 41.76px | 30px / 34.8px | 600 | -0.03em |
| Case headline | 30px / 34.8px | 24px / 26.4px | 600 | -0.03em |
| Case wordmark | 24px / 1 | 20px / 1 | 600 | -0.04em |
| Gradient figures | 64px / 1 | 40px / 1 | 600 | -0.04em |
| Lead sentences | 18px / 22px | same | 600 | -0.01em |
| Card titles and figure captions | 18px / 21.6px and 16px / 20px | same | 500 | -0.01em |
| Trust line | 18px / 21.6px | same | 500 | normal |
| Body and links | 16px / 24px | same | 400 | normal |
| Navigation, small pills, composer mode | 14px / 21px | mode 16px | 400 | normal |
| Speech bubbles and payment chips | 12px / 16px and 11px | same | 400–500 | normal |
| Quote | 28px / 1.25 | same | 600 | -0.03em |

Inter Tight carries every role. Headings use balanced wrapping. The wordmark is 21px 600 at -0.04em. Form fields use 17px type so phones never zoom on focus.

## Layout

At 1280px the content frame is 1174px with 53px gutters, and section headings sit 28px inside it. The sticky header is 56px. The hero is 800px: the glow field starts under the header, spans the viewport minus 16px and is 736px tall; the title starts 201px into it and the 660 × 98px composer sits about 36px under the subtitle. Sections run on an 80px rhythm (the showcase ends at 60px, the trust row uses 48px, the numbers section ends at 160px before the closing band).

The showcase row is 376px tall, edge to edge, with mockups bottom-aligned 24px apart and each speech bubble 8px above its mockup. Logo cards are five equal 88px cards 16px apart. The bento is two 518px cards 18px apart, then three 194px cards with 28px padding, then a lead row. The carousel is 520px: one open slide fills the width and four closed slides are 60px each, 18px apart. The numbers card is 1174 × 520px with 52px × 56px padding. The closing band has 160px vertical padding and a 496px composer.

At 999px and below the header keeps the mark, the primary pill and a 36px menu button. At 899px the bento, plans and form stack and the logos sit three over two. At 799px the carousel stacks: the open slide is 460px and closed slides become 155px light cards with the mark, the name, a 32px plus button and a one-line summary. At 639px gutters drop to 12px, sections to 48px, the field goes edge to edge at the full fold height (at least 620px), the composer is 120px tall, the showcase row and the tool bubbles render at 80% and 72%, the payment stage at 60%, and the case wordmark drops to 20px beside a 36px pill.

| Page measure | Nearest Aura half step | Use |
| --- | --- | --- |
| 8px | 0.5 | Field inset, bubble gap, pill gap |
| 12px | 1 | Phone gutter, composer tool inset |
| 18px | 1.5 | Bento and carousel gaps |
| 24px | 2 | Mockup spacing, pill row offset |
| 28px | 2 | Card padding, heading inset |
| 32px | 2.5 | Heading to content |
| 48px | 3.5 | Trust row, phone sections |
| 56px | 4.5 | Numbers card side padding |
| 80px | 6 | Desktop section padding |
| 160px | 12.5 | Closing band padding, numbers foot |

## Elevation & Depth

Depth is mostly color. Cards are flat with a `--line-soft` hairline. Shadows mixed from `--shadow` appear only on things that float: the composer (a 2px `--composer-halo` ring, a 64px soft drop and a 16px close one), speech bubbles, payment chips, pills (a 1px contact shadow plus a 14px haze) and the dropdown panel. Primary pills carry a faint top sheen, `--on-primary` at 14% fading out by 62%; white pills a soft card-to-ink ramp. Frosted tool bubbles use white at 44% with a white inner rim; the center bubble is solid white.

## Shapes

Pills are fully round. The composer is 28px, bento and product cards 26px, logo cards and the dropdown 16px, case slides 14px (16px when stacked) and the glow field 12px at its foot only. Inputs are 14px. The mark is a small flame drop: a square with three rounded corners and one sharp corner, turned 45° so the point faces up, filled orange → coral → magenta → violet with a soft white highlight. It is never a heart.

Mockups in the showcase are built from `div`s and gradients: a quiz card, a dark phone, a revenue card with one polyline, a night-mode row, a launch-page card with a cream eight-petal blob, a filter bar, a streak grid of 8px squares, a white story phone and a dark orders card. The petal blob is one shared symbol; the revenue line and the growth curve are the only SVG gradients on the page.

## Components

```
menu-overlay-width: 100vw
dropdown-width: 360px
quote-font: Inter Tight
quote-size: 28px
```

- **NavigationMenu.** A sticky 56px header painted with the canvas at 86% and a 12px backdrop blur, so it reads as transparent on the page. Mark and wordmark left; centered nav of two dropdown triggers with chevrons and four links, 14px, 32px pill targets with 12px padding and an ink-6% hover; Log in (white pill, `--control-line` rim) and Start building (primary pill), both 32px. Each trigger opens a white 360px panel with 16px corners and four described links. Opening one closes the other; Escape, focus leaving or an outside click closes it and Escape returns focus to the trigger.
- **Dialog.** Below 1000px a 36px bordered round button opens a native modal `dialog` sized 100vw × 100vh that becomes a top-aligned flex column when open: mark and close button, three link groups, then full-width Log in and Start building pills at the foot. Focus moves to the close button, Tab loops inside, Escape or close returns focus to the menu button and removes the scroll lock.
- **Composer.** A `form.prompt-card` with a 28px `--composer` card. The textarea fills the card and draws a 1px `--composer-line` rim, and the card adds a 2px `--composer-halo` ring outside it, so the field itself keeps a 3:1 boundary over every part of the glow. Tools float 12px from the bottom edge (14px on phones): a 32px round attach button with a rim, a 32px bordered mode select (Build, Plan, Chat) pushed right and a borderless mic button. Submitting or pressing Enter announces a sample notice in a polite live region.
- **Button.** Pills are 42px with 20px padding and 16px labels; header pills are 32px with 14px labels. Primary is `--primary` with `--on-primary`; secondary is `--card` with ink and a `--control-line` rim. On a case field the Read the case pill stays white in both appearances (`--on-dark` fill and rim, `--photo-ink` label) with a 1px `--photo-scrim` ring at 55%.
- **Card.** Logo cards hold styled-text wordmarks and one flat mark at most, in `--muted`. Bento cards are `--surface` with a hairline; the tool card is a glow field with frosted bubbles in rows of six, seven and six around a 76px white bubble holding the mark; the payment card holds a pale radial globe faded out at 70%, four flat land blobs, four plain arcs (cobalt and magenta) and five white chips. Small cards carry a 28px line icon in `--figure-cobalt`, `--figure-magenta` or `--figure-orange`.
- **Carousel.** A list of five slides. Closed slides are buttons with `aria-expanded="false"` showing a white mark and a vertical name; pressing one opens it, closes the others and moves focus to the opened panel. The open panel shows the wordmark, a Read the case pill, the headline and three stats (white bold number plus `--on-dark-muted` text).
- **Stat and chart.** The numbers card lists three figures in a `dl`, numbers clipped to cobalt → violet, violet → magenta and magenta → orange. Behind them a single `linearGradient` strokes the exponential curve, and the bars are one `div`: a glow ramp masked by 1.5px lines every 8px (2px every 7px on phones) and a top-to-bottom fade, clipped by a polygon that follows the curve. On phones the chart moves under the figures as a 300px strip.
- **Table, Input, Select, Switch.** The product block has a captioned plan table in a focusable scroll region, and a request form with name, email, a required select, a brief and a `role="switch"` button. Invalid submits mark fields with `aria-invalid`, draw a 2px `--invalid` border, focus the first one and announce the error politely.
- **Accordion and quote.** Three FAQ buttons expose their expanded state within 760px. The quote overrides Aura's uppercase serif: Inter Tight 600, 28px, sentence case, -0.03em, on both the blockquote and its paragraph.
- **Footer.** On `--footer`: the mark, five link columns (16px 500 white headings, 16px muted links on a 32px rhythm), then a bordered EN language select with a globe glyph, four legal links and five abstract community glyphs.

## Do's and Don'ts

**Do:**
- Build every field from `--glow-*` or `--photo-*` tokens and keep copy where the field is calm: the faded top of the hero, a scrim at the foot of a card.
- Measure white text over fields on rendered pixels: 4.5:1 for body copy, 3:1 for headings of 24px and up.
- Keep every control boundary at 3:1 against what sits behind it, including the composer textarea, the mode select and the language pill.
- Keep color for fields, figures and line icons; actions stay near-black or white pills.
- Keep the showcase row decorative: prompts in bubbles are readable text, the mockups are hidden from assistive tech and the duplicate loop is `aria-hidden`.

**Don't:**
- Do not add image files, SVG filters, more than five SVG gradients or a literal color in the page.
- Do not draw the mark as a heart or use real customer logos; invent wordmarks as styled text with at most one small flat mark.
- Do not put `overflow-x: hidden` on `html` or `body`; the showcase row clips itself.
- Do not let the header nav wrap: switch to the menu button below 1000px.

## Motion

The showcase row is the one moving thing. Under `html.motion` (set by the head script when `prefers-reduced-motion` is `no-preference`) its track holds two copies of the mockup set and slides from -25% to -75% of its width in 96 seconds, linear, looping seamlessly; hovering the row pauses it. A 36px round button under the row keeps the fixed label "Pause showcase motion" and reports its state only through `aria-pressed`, swapping bars for a play triangle. Without `html.motion` the row rests centered, the button is hidden and every animation and transition is switched off.

Hover lifts are guarded twice: logo cards, small cards and plans rise 3px with a soft shadow only inside `@media (prefers-reduced-motion: no-preference)` and only under `html.motion`. Aura's own 1.03 pill hover scale already carries its reduced-motion guard. Slides ease their width over 0.45 seconds, FAQ chevrons rotate in 0.18 seconds and the switch knob slides in 0.18 seconds, all only with motion on.

The head script reads `?appearance=light` or `?appearance=dark` and otherwise follows the device color scheme, including live changes. The first focusable item is the skip link to the main content. Focus is a 2px `--focus` ring at 2px offset; on the band, footer and photo fields it turns white over a 5px `--photo-scrim` halo, and inside a composer it stays `--focus`. Closing the drawer releases the scroll lock and returns focus synchronously, before the native `close` event, which repeats the same release.

## Usage example

```html
<body class="ew">
  <section class="hero" aria-labelledby="hero-title">
    <div class="field">
      <h1 id="hero-title">From a sentence to software</h1>
      <p class="lede">Tell the studio what you need and a working app takes shape.</p>
      <form class="prompt-card">
        <textarea aria-label="Describe what to make" placeholder="Ask for a booking tool that…"></textarea>
        <div class="prompt-tools">
          <button class="round" type="button" aria-label="Attach a file">+</button>
          <select class="mode" aria-label="Mode"><option>Build</option><option>Plan</option></select>
        </div>
      </form>
    </div>
  </section>
  <a class="pill solid button-fill" href="#">Start building</a>
</body>
```
