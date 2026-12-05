---
version: "alpha"
name: "Lumenreach"
description: "Illustrated product scenes, quiet Manrope headings and teal pills, a flavor of Aura for consumer tech storefront pages."
extends: "../../DESIGN.md"
colors:
  primary: "#105962"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-container: "#f1f3f4"
  on-surface: "#15171a"
  on-surface-variant: "#585c64"
  outline: "#e1e4e7"
typography:
  headline-display:
    fontFamily: "Manrope"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.035em
  body-md:
    fontFamily: "Manrope"
    fontWeight: 400
    lineHeight: 1.5
  label-md:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 500
    letterSpacing: 0em
rounded:
  md: 16px
  full: 9999px
spacing:
  unit: 13px
  section: 65px
  max-width: 1232px
aura:
  theme:
    light:
      accent: "#105962"
      gray: "#777b83"
      background: "#ffffff"
    dark:
      accent: "#80d6d8"
      gray: "#868994"
      background: "#101113"
  fonts:
    sans: "Manrope"
    display: "Manrope"
    label: "Manrope"
    href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600&display=swap"
  hero: "field"
  headingWeight: 500
  radius:
    button: "9999px"
    input: "8px"
    surface: "16px"
  tokens:
    light:
      canvas: "#ffffff"
      surface: "#f1f3f4"
      raised: "#ffffff"
      promo: "#e8ebed"
      ink: "#15171a"
      muted: "#585c64"
      rule: "#e1e4e7"
      control-line: "#727781"
      action: "#105962"
      action-ink: "#ffffff"
      on-dark: "#ffffff"
      on-dark-eyebrow: "#f4eeee"
      on-dark-surface: "#202027"
      on-dark-line: "#ffffff"
      on-dark-accent: "#9adfdd"
      on-dark-ink: "#121b1b"
      scrim: "#141219"
      art-wine: "#552035"
      art-rose: "#a75365"
      art-sand: "#e8c79d"
      art-sage: "#8a9a78"
      art-sky: "#91babd"
      art-clay: "#ad6250"
      art-plum: "#594963"
      art-charcoal: "#282a34"
      art-snow: "#e4e6e5"
      art-dusk: "#36445c"
      art-teal: "#317779"
    dark:
      canvas: "#101113"
      surface: "#191b1e"
      raised: "#222429"
      promo: "#22252a"
      ink: "#eff0f2"
      muted: "#b0b3bb"
      rule: "#393c42"
      control-line: "#9a9ea7"
      action: "#80d6d8"
      action-ink: "#101919"
      on-dark: "#ffffff"
      on-dark-eyebrow: "#f4eeee"
      on-dark-surface: "#202027"
      on-dark-line: "#ffffff"
      on-dark-accent: "#9adfdd"
      on-dark-ink: "#121b1b"
      scrim: "#141219"
      art-wine: "#552035"
      art-rose: "#a75365"
      art-sand: "#e8c79d"
      art-sage: "#8a9a78"
      art-sky: "#91babd"
      art-clay: "#ad6250"
      art-plum: "#594963"
      art-charcoal: "#282a34"
      art-snow: "#e4e6e5"
      art-dusk: "#36445c"
      art-teal: "#317779"
---

# Lumenreach

> Everyday wearables in illustrated settings, with calm typography and teal actions.

## Apply to an Aura project

1. Keep the Aura base design spec and save this flavor alongside it as `DESIGN.theme.md`.
2. Load the generated `theme.css` after the Aura styles.
3. Set body, display, and label type in Manrope at the weights listed below.
4. Use the surface and action tokens in the component roles below.
5. Write product copy in short sentences and identify sample offers where they appear.
6. Check light, dark, and reduced-motion layouts at phone and desktop widths.

## Overview

A seasonal strip sits above a dusk scene with an overlaid header that scrolls with the page. Four category cards lead into one wide feature and eight product tiles. A four-card benefits band, two journal entries, and a newsletter follow. The Aura showcase and footer close the page.

## Colors

| Role | Token |
| --- | --- |
| Page, soft sections, cards, and promo strip | `--canvas`, `--surface`, `--raised`, `--promo` |
| Headings and body, secondary copy | `--ink`, `--muted` |
| Decorative dividers, adaptive control boundaries | `--rule`, `--control-line` |
| Adaptive actions, labels on their fills | `--action`, `--action-ink` |
| Art text and eyebrows | `--on-dark`, `--on-dark-eyebrow` |
| Art control backgrounds, borders, accent fills, and labels | `--on-dark-surface`, `--on-dark-line`, `--on-dark-accent`, `--on-dark-ink` |
| Lower illustration gradient | `--scrim` |

### Dark mode

The canvas turns charcoal, cards lift to a lighter neutral, and the adaptive action becomes pale teal. The illustrations, their scrims, and their light text stay fixed in both appearances. The page follows the system by default and accepts `?appearance=light` or `?appearance=dark`. The footer provides System, Light, and Dark choices for the current page.

## Typography

Manrope is used throughout. Body text is 400 at 16px with a 1.5 line height. Card copy and art eyebrows are 14px. UI text uses 500, and the 18px wordmark and footer group labels use 600. Display type uses 500 with tight tracking. Hero type scales from 34px to 56px, tile titles from 28px to 40px, and section headings from 26px to 32px.

## Layout

Content is capped at 1232px with 16px phone gutters and 24px gutters from 768px. Tile gaps follow the same widths. Main section padding uses five 13px Aura units. The hero has a 470px minimum height below 960px and a 510px minimum from 960px, with copy centered horizontally near the bottom. From 768px the wide feature has a 390px minimum height, and the eight supporting tiles use a 1.39:1 aspect ratio (about 604px by 435px at 1280px). At 360px the tiles start at 4:5. Tiles can grow to fit their copy.

The product and journal grids use two columns from 768px. Category cards scroll side to side and snap below 960px, then sit in four columns. Benefits stack on phones, use two columns from 768px, and four from 960px.

## Elevation & Depth

Cards and tiles use flat fills with no shadows. Illustrations use silhouettes, fine line art, and a charcoal gradient behind the copy. Text and controls stay above the decorative layer.

## Shapes

Cards, tiles, and the Discover panel use 16px corners. Fields use 8px corners. Pill actions have fully rounded ends, with a 36px minimum on tiles and 44px in the hero. Round icon buttons are 36px. The wordmark pairs a rising sun glyph with the store name.

## Components

```
menu-overlay-width: 100vw
dropdown-width: 560px
quote-font: Manrope
quote-size: 32px
```

- **NavigationMenu** uses a Discover disclosure with six links in two columns. Its panel is capped at the viewport width minus 32px. Below 960px, a full-viewport modal menu replaces desktop navigation. Escape dismisses either menu and restores focus. The modal traps focus and locks page scroll.
- **Button** uses teal primary pills and outline pills on the page. On artwork, solid pale teal pairs with a translucent light secondary fill.
- **Card** groups the four categories, four benefits, and three sample care plans. The middle care plan has the filled action.
- **Stat** displays four sample figures in 44px type above three short features, in two columns below 768px and four from 768px.
- **Table** compares three models in a labeled horizontal scroll region with a real table caption. The showcase fits the page width while the table scrolls within its region.
- **Input**, **Textarea**, and **NativeSelect** use explicit control borders. Selects use a two-part chevron. The newsletter and fitting forms announce local confirmations.
- **Accordion** centers three full-width disclosure rows in a column capped at 760px. Each row has a minimum height of 44px, left-aligned 16px question text, and a trailing chevron that rotates 180 degrees when expanded. A 1px hairline divides adjacent items, and answers use muted 15px text. The pull quote uses mixed-case Manrope at weight 500, 24px on phones and 32px from 1000px.
- **ToggleGroup** uses three radio buttons with arrow-key navigation for appearance. The footer also includes a sample language selector and five circular community buttons.

## Copy & Interaction

Use original product scenes with short product names and distinct captions. Keep sample shopping actions local. Give actionable elements and keyboard scroll regions visible focus rings.

## Motion

The hero kite drifts and the accordion chevrons rotate over 150ms when motion preferences allow. With reduced motion, the chevrons change state instantly. The hero control pauses and resumes the scene. All sections stay visible in normal document flow.
