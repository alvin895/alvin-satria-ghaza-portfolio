---
name: "Alvin Satria Ghaza — Portfolio Design System"
description: "Editorial-technical design system pairing deep charcoal and warm ivory surfaces with a refined cobalt blue accent for an aspiring DevOps and Computer Engineering portfolio."
---

## Overview

This design system powers the personal portfolio of **Alvin Satria Ghaza**, a D3 Computer Engineering student at Politeknik Negeri Padang focused on DevOps, cloud infrastructure, Linux automation, and software engineering.

The visual language blends **Swiss editorial minimalism** with **precision engineering craft**. Rather than relying on generic developer clichés—neon terminal windows, floating icon clouds, or heavy card grids—it establishes authority through disciplined typography, generous negative space, crisp 1px structural rules, and an alternating rhythm of deep charcoal and warm ivory sections.

- **Audience:** Engineering recruiters, technical leads, internship mentors, and fellow developers.
- **Tone:** Grounded, ambitious, authentic, and technically curious—never boastful or generic.

## Colors

The palette contrasts a deep **Charcoal** (`#191C20`) ground with a **Warm Ivory** (`#F5F2EB`) alternating surface, punctuated sparingly by an **Electric Cobalt Blue** (`#4F8CFF`) accent for primary calls to action, active states, and subtle focal indicators.

- **Charcoal (`#191C20`):** Primary dark canvas for Home, Education & Activities, Skills & Learning, and Contact.
- **Warm Ivory (`#F5F2EB`):** Editorial light surface for About Me, Certificates, and Projects, creating natural visual breathing room across the continuous scroll.
- **Electric Cobalt Blue (`#4F8CFF`):** Used sparingly for primary actions, active navigation indicators, timeline markers, and subtle hover states. Paired with `#191C20` text (`on-accent`) to ensure crisp WCAG AA contrast.

```yaml
colors:
  accent: "#4F8CFF"
  on-accent: "#191C20"
  charcoal: "#191C20"
  ivory: "#F5F2EB"
  light:
    primary: "#191C20"
    on-primary: "#FFFFFF"
    surface: "#F5F2EB"
    surface-container-low: "#EDE9DF"
    surface-container: "#E4DFD3"
    on-surface: "#191C20"
    on-surface-variant: "#52565E"
    outline: "#D3CDC0"
  dark:
    primary: "#FFFFFF"
    on-primary: "#191C20"
    surface: "#191C20"
    surface-container-low: "#21252B"
    surface-container: "#292E36"
    on-surface: "#F7F8FA"
    on-surface-variant: "#9CA3AF"
    outline: "#2E333B"
```

## Typography

A three-role typographic hierarchy built for technical clarity and editorial poise:

- **Red Hat Text** (`headline`): Geometric sans-serif for display names, section headings, and navigation marks. Tight tracking at display sizes gives headings architectural weight.
- **Instrument Sans** (`body`): Neo-grotesque sans-serif for Indonesian and English biography copy, descriptions, and form controls.
- **Source Code Pro** (`mono`): Monospace for dates, years, technology tags, and section indices.

```yaml
typography:
  display-lg:
    fontFamily: "Red Hat Text"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 62px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Red Hat Text"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Red Hat Text"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Red Hat Text"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Red Hat Text"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Red Hat Text"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.15px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
```

## Layout & Spacing

The portfolio uses a **Fixed-Max-Width 12-Column Grid** (`max-w-[1200px]` centered) on desktop (`1280px+`) and a **Fluid Single-Column Grid** on mobile (`390px`) with `20px`–`24px` horizontal safe margins. Sections alternate between Charcoal and Warm Ivory, separated by thin `1px` hairline rules.

- **Desktop (`>=1024px`):** Hero uses a 3-part asymmetric composition (Left intro 4 cols, Center portrait 4 cols, Right focus 4 cols). Content sections use 2-column editorial splits or 2–3 column balanced galleries.
- **Mobile (`<768px`):** Compact top bar with `A.` mark, theme toggle, and hamburger drawer. Portrait stays prominent above stacked intro text, and all timelines and galleries collapse cleanly to single-column vertical flows with touch-friendly 44px+ targets.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **tonal surface stepping** and **low-contrast hairline outlines** (`1px` solid borders) rather than heavy drop shadows or frosted glass blurs.

- On Charcoal sections, elevated containers step from `#191C20` (`dark-surface`) to `#21252B` (`dark-surface-container-low`) with `#2E333B` (`dark-outline`) borders.
- On Warm Ivory sections, elevated containers step from `#F5F2EB` (`light-surface`) to `#EDE9DF` (`light-surface-container-low`) with `#D3CDC0` (`light-outline`) borders.
- Subtle `#FF7138` accent glow (`0 0 24px rgba(255, 113, 56, 0.14)`) is reserved strictly for active focus states and primary portrait/card hover accents.

## Shapes

Sharp, architectural geometry with restrained corner rounding.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

Motion is restrained, tactile, and respects `prefers-reduced-motion`. Only `transform`, `opacity`, and color properties are animated.

- **Intro Loader:** Brief, smooth entrance curtain on initial load that transitions cleanly into the Hero section.
- **Scroll Reveals:** Gentle upward translate + opacity fade as sections enter the viewport.
- **Interactive Hover:** Subtle `2px` lift and soft orange border/glow on project, certificate, and skill cards.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  reveal:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
```

## Voice & Content Strategy

- **Bilingual Clarity:** Navigation, headings, and technical labels use crisp English (`Home`, `About Me`, `My Journey`, `Certificates & Achievements`, `What I've Learned`, `Selected Projects`, `Let's Connect`), while personal biography and activity descriptions are written in natural, authentic **Indonesian** as specified in the brief.
- **Honest Representation:** Skills are framed as technologies actively learned and practiced—never exaggerated as senior expertise. Placeholders for school names, years, certificates, and project screenshots are clearly marked so Alvin can drop in real assets without inventing fake credentials or testimonials.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html`: `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html`: `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html`: `input-field-text`, `input-field-icon`
