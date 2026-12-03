---
name: "TripViews — Obsidian Glass & Slate"
description: "A dark-first editorial travel discovery and trip planning design system combining deep obsidian-black and charcoal surfaces, crisp silver-platinum primary controls, restrained slate-teal accents, and layered 3D liquid-glass cards."
---

## Overview

TripViews is built for travelers and travel creators who want practical mountain destination guides, filming inspiration, and clean trip planning in one place. The interface starts in dark mode to let cinematic Himalayan and mountain photography stand out against deep obsidian-black and charcoal surfaces.

The visual language blends **Glassmorphism** (selective translucent liquid-glass panels over photography for navigation, place labels, and floating controls) with **Clean 3D Depth** (layered surface elevation, subtle perspective card galleries, and crisp specular hairlines). Every destination hero pairs a clean sans-serif UI with a poetic serif italic line.

## Colors

The palette pairs a crisp **Obsidian & Platinum** primary with a restrained **Slate Teal** secondary accent over deep **Charcoal Black** dark surfaces. Light mode uses warm alabaster and clean neutral surfaces when toggled by the user, while dark mode is the default starting experience.

- **Primary (Platinum / Obsidian):** Anchors primary actions, active route markers, and key CTAs.
- **Secondary (Slate Teal):** Highlights creator credits, filming tips, and interactive filter states.
- **Tertiary (Warm Stone):** Reserved for alerts, budget highlights, or report actions.
- **Surfaces:** Step outward from deep `#121314` canvas (`#0D0E0F` lowest) to `#1F2021` containers and `#292A2B` elevated cards, never pure `#000000`.

```yaml
colors:
  light:
    primary: "#15191D"
    on-primary: "#FFFFFF"
    primary-container: "#2A2D32"
    on-primary-container: "#E1E2E9"
    secondary: "#436469"
    on-secondary: "#FFFFFF"
    secondary-container: "#C3E6EC"
    on-secondary-container: "#12353A"
    tertiary: "#1E1711"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#342B25"
    on-tertiary-container: "#F0DFD6"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9FA"
    on-background: "#1B1C1D"
    surface: "#FBF9FA"
    surface-dim: "#DBD9DB"
    surface-bright: "#FBF9FA"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F4"
    surface-container: "#EFEDEE"
    surface-container-high: "#E9E8E9"
    surface-container-highest: "#E3E2E3"
    on-surface: "#1B1C1D"
    surface-variant: "#E2E2E7"
    on-surface-variant: "#45474B"
    outline: "#76777B"
    outline-variant: "#C6C6CB"
    inverse-surface: "#303031"
    inverse-on-surface: "#F2F0F1"
    inverse-primary: "#C4C6CD"
  dark:
    primary: "#C4C6CD"
    on-primary: "#2E3136"
    primary-container: "#2A2D32"
    on-primary-container: "#E1E2E9"
    secondary: "#AACDD3"
    on-secondary: "#12353A"
    secondary-container: "#2D4E54"
    on-secondary-container: "#C6E9EF"
    tertiary: "#D3C4BB"
    on-tertiary: "#382F28"
    tertiary-container: "#342B25"
    on-tertiary-container: "#F0DFD6"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121314"
    on-background: "#E3E2E3"
    surface: "#121314"
    surface-dim: "#121314"
    surface-bright: "#39393A"
    surface-container-lowest: "#0D0E0F"
    surface-container-low: "#1B1C1D"
    surface-container: "#1F2021"
    surface-container-high: "#292A2B"
    surface-container-highest: "#343536"
    on-surface: "#E3E2E3"
    surface-variant: "#45474B"
    on-surface-variant: "#C6C6CB"
    outline: "#8F9095"
    outline-variant: "#45474B"
    inverse-surface: "#E3E2E3"
    inverse-on-surface: "#303031"
    inverse-primary: "#5C5E64"
```

## Typography

**Playfair Display** carries editorial headlines and destination poetic lines (frequently set in italic for place-specific taglines). **Raleway** handles all UI navigation, cards, filters, and body copy with crisp geometric legibility. **Source Code Pro** is reserved for elevation figures, coordinates, and route timings.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Raleway"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Raleway"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.15px
  body-md:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Raleway"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Raleway"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

TripViews uses a **Fluid Grid** on mobile (`390px`, 16px page margins, single-column stack) and tablet (`768px`, 24px margins, 2-column grids), expanding to a **Centered Max-Width Grid** (`1280px` max container, 12 columns, 24px gutters) on desktop. Every spacing step follows an 8px base rhythm with a 4px half-step for tight icon-label pairs.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface stepping**, **selective liquid-glass translucency**, and **3D spatial depth**:

- **Liquid Glass:** Floating navigation bars, hero search pills, and image caption overlays use translucent dark-slate glass (`backdrop-blur-md` with subtle 1px specular top/side highlights). Keep text contrast >= 4.5:1 over imagery with dark gradient scrims behind text.
- **3D Spatial Cards:** Featured destination cards and gallery frames use subtle 3D perspective, soft layered ambient shadows, and smooth hover lift (`translateY` + subtle scale) without layout thrashing.
- **Restraint:** Never nest containers more than two levels deep, and avoid heavy drop shadows on flat list rows.

## Shapes

Cards and floating glass panels use generous, tactile rounded corners that echo smooth river stones and modern camera viewfinders.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is smooth, physical, and GPU-composited (`transform` and `opacity` only), honoring `prefers-reduced-motion`. Interactive controls respond immediately, while 3D gallery cards and section reveals settle with a calm decelerating curve.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-lift:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 420ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Practical, grounded, and observant—like a well-traveled friend sharing exact bus timings, sunrise viewpoints, and honest rough costs. Avoid hype words ("Elevate", "Seamlessly", "Reimagine").
- **Capitalisation:** Sentence case for headings, buttons, and filter chips; Title Case for destination and place proper nouns (Kasar Devi, Munsyari, Jibhi, Sojha).
- **Button and action labels:** Verb-led and specific (`Explore destinations`, `Build a trip`, `Save to trip`, `View guide`).
- **Numbers and units:** Use `tabular-nums` for elevation (`2,200 m`), rough budgets (`₹4,500–₹6,200`), and drive times (`8h 30m`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Searchbar** → `@components/searchbar.html` — `searchbar-standard`, `searchbar-with-suggestions`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
