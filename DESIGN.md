---
name: Traflinq
description: The operating system for corporate mobility. Marketing site, sharing the web app's design system.
colors:
  coral: "#e2622a"
  coral-dark: "#e8692e"
  coral-ink: "#b34a17"
  coral-ink-dark: "#f2905f"
  coral-soft: "#fdeee5"
  coral-line: "#f7c7ab"
  action-fill: "#c24b17"
  action-fill-hover: "#ad4314"
  action-fill-dark: "#c44d18"
  frame: "#ebebed"
  frame-dark: "#161616"
  page: "#f7f7f8"
  page-dark: "#0b0b0b"
  card: "#ffffff"
  card-dark: "#141414"
  elevated-dark: "#1c1c1c"
  ink: "#18181b"
  ink-dark: "#ededed"
  ink-secondary: "rgba(24,24,27,0.74)"
  ink-muted: "#63636b"
  ink-muted-dark: "rgba(237,237,237,0.55)"
  line: "rgba(24,24,27,0.09)"
  line-strong: "rgba(24,24,27,0.15)"
  line-dark: "rgba(255,255,255,0.08)"
  subtle: "rgba(24,24,27,0.045)"
  subtle-dark: "rgba(255,255,255,0.045)"
  success-ink: "#15803d"
  success-soft: "#edf9f1"
  warning-ink: "#a75a00"
  warning-soft: "#fdf6e3"
  danger-ink: "#c8333a"
  danger-soft: "#fdeeee"
  series-indigo: "#6e7ff0"
  series-indigo-dark: "#7d8cf5"
  series-green: "#2a9f59"
  series-green-dark: "#38b56a"
  series-purple: "#9b4fc4"
  series-purple-dark: "#b072e0"
  danger-solid: "#e5484d"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "4.1rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.43
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.35
  caption:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.35
  mono:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
rounded:
  badge: "6px"
  control: "8px"
  tile: "10px"
  card: "14px"
  panel: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
  3xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action-fill}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "36px"
  button-primary-hover:
    backgroundColor: "{colors.action-fill-hover}"
  button-outline:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "36px"
  button-ghost:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.control}"
    padding: "0 14px"
    height: "36px"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 12px"
    height: "36px"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px 20px"
  icon-tile:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.tile}"
    size: "36px"
  nav-item:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.tile}"
    height: "36px"
  nav-item-active:
    backgroundColor: "{colors.card}"
    textColor: "{colors.coral-ink}"
  badge:
    rounded: "{rounded.badge}"
    padding: "0 8px"
    height: "22px"
---

# Design System: Traflinq (marketing site)

This site shares the design system of the Traflinq web app (`cort-webapp/DESIGN.md`): same tokens, type, shapes and rules. The sections below restate them and describe what is specific to the marketing pages.

## Overview

**Creative North Star: "The Control Room"**

Traflinq is the screen a transport manager keeps open all day: calm, dense and trustworthy, so the one thing that needs attention is impossible to miss. Neutral zinc surfaces carry the work. A single coral accent is reserved for action, for the current place in the app, and for money found. Figures come before decoration; structure (borders, tiles, grids) does the organising, not colour or shadow.

The system is quiet and precise. Surfaces are flat with hairline borders and gain depth by tone, not by lifting. Both themes are first-class and tuned separately, not inverted: dark is the default, the navbar has a theme switch, and the choice is saved per browser (`next-themes`, key `traflinq-theme`, the same key and default as the web app).

Media and illustrations are night scenes in both themes: the hero's isometric route map, product screenshots, the phone mockup and team portraits sit in dark frames (`className="dark"` on the frame) so they read the same on a light or dark page.

**Key Characteristics:**
- Zinc neutrals with one coral accent; semantic colours only for state.
- Dark default with a theme switch; media and illustrations stay night scenes in dark frames.
- Flat, bordered surfaces; tonal layering instead of shadows.
- Small, consistent radii: 8px controls, 10px tiles, 14px cards, 16px panels.
- Geist throughout; tight, fixed type scale; figures with their units set smaller and muted.
- Hugeicons Stroke Rounded for every icon, through one shared file.

## Colors

One warm accent on cool-neutral zinc, with a validated chart series and a reserved status palette.

### Primary
- **Signal Coral** (`coral`, `coral-dark`): the brand accent. Active navigation icons, focus rings, the "optimised route" on the sign-in map, progress fills, the first chart series and the busiest-day highlight. Never body text on white: it is only 3.5:1 against white.
- **Coral Ink** (`coral-ink`, `coral-ink-dark`): the accent as text: active nav labels, links, brand badges.
- **Ember Fill** (`action-fill`, `action-fill-hover`, `action-fill-dark`): the solid fill behind white text on primary buttons, darkened from Signal Coral to reach 4.75:1 or better with white.
- **Coral Wash** (`coral-soft`, `coral-line`): tinted backgrounds and borders for brand badges and selected states.

### Secondary
- **Route Indigo** (`series-indigo`, `series-indigo-dark`): the second chart series. On the company dashboard it always means shuttle trips (coral means chauffeur rides), so do not use it for unrelated data.
- **Route Green** (`series-green`, `series-green-dark`): the third chart series.
- **Route Purple** (`series-purple`, `series-purple-dark`): the fourth series; the third route zone on the hero map.
- **Danger Solid** (`danger-solid`): solid red for "before"/problem marks in illustrations (the before toggle, longer-route badges); text uses Danger ink.

### Neutral
- **Frame Grey** (`frame`, `frame-dark`): the shell frame behind the sidebar and around the content panel.
- **Panel** (`page`, `page-dark`): the content panel and page background.
- **Card White / Card Black** (`card`, `card-dark`; `elevated-dark` for menus and dialogs in dark): card, input and tile surfaces.
- **Ink** (`ink`, `ink-dark`), **Secondary Ink** (`ink-secondary`), **Muted Ink** (`ink-muted`, `ink-muted-dark`): primary text, secondary text, labels and captions. Muted ink still clears 4.5:1 on its surface.
- **Hairline** (`line`, `line-dark`, `line-strong`): every border and divider.
- **Subtle** (`subtle`, `subtle-dark`): hover fills, segmented-control tracks, empty progress segments.

### Status
- **Success / Warning / Danger** (`success-ink` + `success-soft`, `warning-ink` + `warning-soft`, `danger-ink` + `danger-soft`): state only (completed, due soon, overdue, over budget), always with an icon or label beside the colour. Dark-mode equivalents live in `app/globals.css` (`--tone-*`).

### Named Rules
**The One Accent Rule.** Coral marks action, location and money found. If coral appears on something that is none of those, remove it.

**The Entity Colour Rule.** A colour that means something on a screen keeps that meaning everywhere on it: if indigo is shuttle in the chart, it is not also a department bar.

**The Status Is Reserved Rule.** Green, amber and red are never chart series or decoration; they report state and come with words.

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist (one family for the whole product)
**Label/Mono Font:** Geist Mono, only for keyboard hints and codes
**Arabic:** Noto Sans Arabic, applied in RTL

**Character:** One neutral, well-drawn sans carries everything, from page titles to table cells. Hierarchy comes from weight and size in small steps, never from a second display face.

### Hierarchy
- **Display** (600, 2.6rem on phones up to 4.1rem on desktop, 1.04, -0.04em): the hero headline only.
- **Headline** (600, 2rem on phones, 3rem from `sm`, 1.1, -0.03em): section headings.
- **Page title** (600, 1.25rem on phones and 1.5rem from `sm`, -0.015em): one per page, in the page header.
- **Figure** (600, 1.5rem, -0.015em): headline numbers in KPI tiles and chart totals. Trailing units ("M", "%", "km/L") render at 0.6em in muted ink (`Figure` component).
- **Title** (600, 0.875rem): card titles.
- **Body** (400, 0.875rem, 1.45): table cells, list rows, form text.
- **Label** (500, 0.8125rem): KPI labels, form labels, nav items (0.875rem).
- **Caption** (400, 0.75rem): card descriptions, hints, deltas, axis ticks.

### Named Rules
**The Units Step Back Rule.** In a headline figure, the number is the information; its unit is smaller and muted.

**The Sentence Case Rule.** Labels, group names, buttons and titles are sentence case. No uppercase eyebrows above headings.

## Layout

Full-width sections stacked down the page, each with a 1280px content container (`max-w-7xl`, 24px gutters, 32px from `lg`) and generous vertical rhythm (96-128px between sections). Sections alternate between the page colour and the card colour, separated by hairlines, never by gradients or glows.

The fixed navbar is transparent at the top and turns into the page colour with a hairline and blur once scrolled. The hero is a two-column split (copy, then the night map) that stacks on phones. Feature grids use 2-3 columns of bordered cards; the self-audit and briefing forms are two-column card pairs that stack on phones.

Section headers are a heading and an optional lede, centred or start-aligned. There are no labels above headings.

## Elevation & Depth

Flat at rest. Depth comes from tonal layering (frame, panel, card, elevated) and hairline borders, not shadows. The only resting shadow is a 1px whisper on light-theme cards and controls; dark cards have none.

### Shadow Vocabulary
- **Card rest** (`box-shadow: 0 1px 2px rgba(24,24,27,0.04)`): light-theme cards and inputs.
- **Card hover** (`box-shadow: 0 4px 12px rgba(24,24,27,0.08)`): clickable cards only, on hover.
- **Active nav chip** (`box-shadow: 0 1px 2px rgba(24,24,27,0.06), 0 0 0 1px rgba(24,24,27,0.06)`; dark `0 0 0 1px rgba(255,255,255,0.08)`): the raised chip under the current page.
- **Overlay** (`box-shadow: 0 24px 48px rgba(24,24,27,0.16)`; dark `0 24px 64px rgba(0,0,0,0.7)`): dialogs, drawers, menus and chart tooltips.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. A shadow appears only for something floating (overlays) or responding to the pointer (clickable cards).

## Shapes

Gently rounded, never pill-shaped except for avatars, status dots, round top-bar buttons and small tags. Radii step up with the size of the surface: badges 6px, controls and buttons 8px, icon tiles and nav items 10px, cards 14px, the content panel and dialogs 16px. Borders are always 1px hairlines; there are no accent stripes down the side of a card. Chart bars have 4px rounded data ends and square baselines, with a 2px surface gap between stacked segments.

## Components

### Buttons
- **Character:** compact and plain; the label does the work.
- **Shape:** gently rounded (8px); heights 32px (`sm`), 36px (default), 40px (`lg`).
- **Primary:** Ember Fill with white label; hover darkens one step.
- **Outline:** card surface with hairline border; hover fills with Subtle.
- **Ghost:** no surface; secondary ink that darkens on hover.
- **Danger / danger outline:** destructive actions only.
- **Focus:** a 2px coral ring offset from the surface, keyboard only.
- **Round icon buttons** (top bars): 36px circles with a hairline border on the card surface.

### Chips / Badges
- **Style:** 6px radius, 22px tall, tinted background with matching ink and border per tone (neutral, brand, success, warning, danger, info, purple); optional leading dot.
- **Use:** status and priority, always with words.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** Card White / Card Black on the panel.
- **Shadow Strategy:** Card rest in light, none in dark (see Elevation).
- **Border:** 1px hairline.
- **Header:** optional 36px icon tile (10px radius, hairline border, muted icon), then title and caption description; actions (bordered dropdowns, segmented controls) on the right; a hairline under the header.
- **Footer:** an optional "View …" link row under a hairline.
- **Internal Padding:** 16-20px.

### Inputs / Fields
- **Style:** 36px tall, 8px radius, card surface, hairline input border that strengthens on hover.
- **Focus:** border turns coral with a soft coral ring.
- **Error / Disabled:** danger border and ring; disabled at half opacity.

### Navigation
- **Navbar:** logo (theme-aware wordmark), section links in secondary ink that darken on hover, a round theme switch and the primary "Book a demo" button. On phones the links move to a full-width menu under the bar.
- **Footer:** frame colour, logo, link columns with sentence-case muted headings, round social icon buttons.

### Segmented controls
- A subtle track (`bg-subtle`, pill or 16px) with the active option as a raised card chip (card surface, 1px ring, card shadow). Used for the self-audit mode, currency and operations switchers.

### Hero night map (signature)
An isometric city at night in a dark, hairline-bordered frame: grey "before" routes with detours, coral optimised routes, route zones in coral, indigo and purple, warm building windows, and before/after toggles in danger red and coral. It stays dark in both themes.

### Dark media frames (signature)
Product screenshots, the phone mockup, video placeholders and team portraits sit in `#111111` frames marked `dark`, so text and controls inside them use dark-theme tokens on any page.

## Do's and Don'ts

### Do:
- **Do** use tokens from `app/globals.css` through the Tailwind theme (`bg-card`, `text-muted-foreground`, `border-border`, `text-brand-ink`, `bg-primary`), never raw hex outside illustrations.
- **Do** import every icon from `components/icons.tsx` (Hugeicons Stroke Rounded, stroke 2).
- **Do** put an icon tile in card headers that introduce a section, and keep card corners at 14px.
- **Do** show money as full PKR amounts and set figure units smaller and muted.
- **Do** design both themes. Dark is the default; wrap media and illustrations in a dark frame instead of hard-coding white text.
- **Do** give every chart a hidden data table and every status colour a word.

### Don't:
- **Don't** use navy or the old saturated orange (`#fe8503`); coral and zinc replaced them.
- **Don't** add glass panels, blurred colour glows, grid overlays or gradient fills.
- **Don't** put uppercase eyebrows or kickers above headings.
- **Don't** draw a coloured stripe down one side of a card.
- **Don't** reuse status colours (green, amber, red) as chart series or decoration.
- **Don't** add shadows to resting surfaces beyond the 1px card whisper.

