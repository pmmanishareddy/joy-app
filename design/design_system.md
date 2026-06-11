# Joy — Design System

A calming, warm, and minimal visual language for a mental health app that feels like a deep breath.

---

## Design Philosophy

- **Warm, not clinical.** Every color leans warm (cream, honey, sage) — never cold or sterile.
- **Soft, not dull.** Colors are muted but not washed out. There's life in every tone.
- **Spacious, not empty.** Generous whitespace creates breathing room. Nothing feels crowded.
- **Gentle motion.** Animations are slow, organic, and ease into rest — like a leaf settling.

---

## Color Palette

### Brand Color — Warm Purple

Soft orchid purple — calming yet distinctive. Evokes introspection, creativity, and emotional depth. Differentiates Joy from Calm (navy) and Headspace (orange).

| Token | Hex | Use |
|---|---|---|
| Primary | `#8E7AB5` | Buttons, active states, links, key UI elements |
| Primary Hover | `#7D69A4` | Button hover/pressed states |
| Primary Light | `#F0ECF6` | Chip backgrounds, subtle highlights, selected states |
| Primary Dark (dark mode) | `#A48BBE` | Accent color in dark mode |

### Backgrounds

Warm cream tones — never pure white. Reduces eye strain and feels like natural paper.

**Light Mode:**

| Token | Hex | Use |
|---|---|---|
| Background Primary | `#FAF8F5` | Main app background |
| Background Secondary | `#F2EDE8` | Section backgrounds, grouped areas |
| Background Tertiary | `#EAE4DD` | Onboarding screens, full-page sections |

**Dark Mode:**

Warm dark navy — never pure black. Inspired by a night sky, not a void.

| Token | Hex | Use |
|---|---|---|
| Background Primary | `#1A1D2B` | Main app background |
| Background Secondary | `#232738` | Elevated sections |
| Background Tertiary | `#2C3045` | Card surfaces |

### Text

**Light Mode:**

| Token | Hex | Contrast Ratio | Use |
|---|---|---|---|
| Text Primary | `#2D2D2D` | ~12:1 | Headings, body text, important content |
| Text Secondary | `#5C5C5C` | ~5.5:1 | Descriptions, secondary info |
| Text Tertiary | `#8A8A8A` | ~3.2:1 | Captions, timestamps (large text only) |
| Text Disabled | `#B0B0B0` | — | Disabled/inactive elements |

**Dark Mode:**

| Token | Hex | Use |
|---|---|---|
| Text Primary | `#E8E4E0` | Headings, body text |
| Text Secondary | `#A8A4A0` | Descriptions, secondary info |
| Text Tertiary | `#706C68` | Captions, timestamps |
| Text Disabled | `#4A4A4A` | Disabled elements |

### Surfaces & Cards

**Light Mode:**

| Token | Hex | Use |
|---|---|---|
| Card Background | `#FFFFFF` | Cards, modals, sheets |
| Card Border | `#E8E2DC` | Subtle card borders (optional) |
| Card Shadow | `rgba(0,0,0,0.04)` | Soft elevation shadow |
| Input Background | `#F7F3EF` | Text fields, search bars |

**Dark Mode:**

| Token | Hex | Use |
|---|---|---|
| Card Background | `#252940` | Cards, modals |
| Card Border | `#3A3E58` | Subtle borders |
| Input Background | `#1E2235` | Text fields |

### Semantic Colors

Muted and warm — errors don't scream, warnings don't alarm.

| State | Color | Background Tint | Use |
|---|---|---|---|
| Success | `#6BA88A` | `#EDF5F0` | Saved, completed, streak milestones |
| Error | `#C4736E` | `#F9EFEE` | Validation errors, failed saves |
| Warning | `#C9A86C` | `#F7F1E6` | Gentle cautions |
| Info | `#7BA0C4` | `#EEF3F8` | Tips, hints, informational messages |

---

## Feeling Colors

The 6 mood colors used in the Mood Garden. Muted enough to feel calming when 31 sections fill a single icon, but distinct enough to tell apart at a glance.

**Light Mode:**

| Feeling | Hex | Visual Description |
|---|---|---|
| Happy | `#E8C76E` | Warm golden honey |
| Sad | `#7BA7C9` | Dusty sky blue |
| Neutral | `#A8AEB5` | Soft warm silver |
| Angry | `#C97B7B` | Muted dusty rose-red |
| Stressed | `#D4A373` | Warm sand / terracotta |
| Anxious | `#A48BBE` | Soft lavender |

**Dark Mode** (desaturated slightly, lifted for visibility):

| Feeling | Hex |
|---|---|
| Happy | `#D4B86A` |
| Sad | `#6B97B8` |
| Neutral | `#8E949B` |
| Angry | `#B87070` |
| Stressed | `#C49568` |
| Anxious | `#9580AD` |

**Empty/unfilled section:** `#E0DBD5` (light mode) / `#2E3250` (dark mode)

---

## Typography

### Fonts: Nunito Sans + Cormorant Garamond

**Nunito Sans** — Rounded terminals create warmth and gentleness. Excellent mobile readability. Free on Google Fonts.

- **Headings:** Nunito Sans Bold (700) or Semibold (600)
- **Body:** Nunito Sans Regular (400)
- **Emphasis:** Nunito Sans Medium (500)

**Cormorant Garamond** — Elegant serif used for the home screen greeting and display moments. Italic style adds an intimate, personal feel. Free on Google Fonts.

- **Home greeting:** Cormorant Garamond Italic (400), 32px, `rgba(255,255,255,0.9)`

### Type Scale (1.25 ratio — Major Third)

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| Display | 32px | 700 | 1.3 (42px) | -0.5px | Onboarding hero text, welcome screen |
| H1 | 26px | 700 | 1.35 (35px) | -0.3px | Screen titles |
| H2 | 22px | 600 | 1.35 (30px) | -0.3px | Section headers |
| H3 | 18px | 600 | 1.4 (25px) | 0px | Card titles, feature names |
| Body Large | 17px | 400 | 1.6 (27px) | 0px | Primary reading text, onboarding questions |
| Body | 15px | 400 | 1.6 (24px) | +0.1px | Standard body text |
| Body Small | 13px | 400 | 1.5 (20px) | +0.2px | Secondary info, helper text |
| Caption | 12px | 500 | 1.45 (17px) | +0.3px | Timestamps, labels |
| Overline | 11px | 600 | 1.4 (15px) | +1.5px | Category labels (uppercase) |

---

## Spacing

8px base grid with a 1.5x wellness multiplier. More breathing room than a standard app.

| Token | Value | Use |
|---|---|---|
| xs | 4px | Tight spacing between related elements |
| sm | 8px | Between chips, inline elements |
| md | 16px | Between cards, between form fields |
| lg | 24px | Between sections within a screen |
| xl | 32px | Between major content blocks |
| 2xl | 48px | Between screen sections, top/bottom padding |
| Screen edge | 24px | Left/right page margins (not 16px — extra air) |

### Border Radius

| Token | Value | Use |
|---|---|---|
| Radius Small | 8px | Input fields, small chips |
| Radius Medium | 12px | Cards, buttons |
| Radius Large | 16px | Modals, bottom sheets |
| Radius XL | 24px | Large cards, onboarding cards |
| Radius Full | 9999px | Pills, mood color circles, avatar |

### Touch Targets

- Minimum size: 48x48px
- Minimum spacing between targets: 8px
- Chip minimum height: 40px
- Button minimum height: 48px

---

## Animation & Motion

### Easing Curves

| Token | Value | Feel | Use |
|---|---|---|---|
| Standard | `cubic-bezier(0.2, 0, 0, 1)` | Natural, grounded | Most transitions |
| Emphasized | `cubic-bezier(0.2, 0, 0, 1.2)` | Organic, slight overshoot | Mood fill, celebrations |
| Decelerate | `cubic-bezier(0.0, 0, 0.2, 1)` | Settling, like a leaf | Elements entering screen |
| Breathing | `cubic-bezier(0.45, 0, 0.55, 1)` | Symmetrical, rhythmic | Breathing exercise, pulsing |
| Exit | `cubic-bezier(0.4, 0, 1, 1)` | Gentle departure | Elements leaving screen |

### Durations

| Animation | Duration | Easing | Notes |
|---|---|---|---|
| Button tap | 180ms | Standard | Quick but not snappy |
| Chip select/deselect | 200ms | Standard | Toggle state change |
| Card press | 200ms | Standard | Subtle scale to 0.98 |
| Page transition (forward) | 450ms | Emphasized | Slide right + fade in |
| Page transition (back) | 350ms | Decelerate | Slide left + fade out |
| Bottom sheet appear | 400ms | Emphasized | Slide up from bottom |
| Bottom sheet dismiss | 300ms | Exit | Slide down |
| Mood section fill | 800ms | Emphasized | Color fills the section — the hero animation |
| Mood color cycle (onboarding preview) | 600ms per color | Breathing | Smooth color transitions |
| Pulsing glow (today's section) | 2000ms loop | Breathing | Gentle, inviting pulse |
| Skeleton loading shimmer | 1500ms loop | Linear | Subtle content placeholder |
| Celebration (check-in complete) | 1000ms | Emphasized | Subtle glow or sparkle |
| Staggered list items | 50ms between items | Decelerate | Chips/cards appear sequentially |
| Breathing circle expand | 4000ms | Breathing | Inhale phase |
| Breathing circle hold | 7000ms | — | Hold phase (static) |
| Breathing circle contract | 8000ms | Breathing | Exhale phase |

### Motion Principles

- **No sharp cuts.** Every state change has a transition — even if it's 180ms.
- **Stagger, don't dump.** When multiple elements appear (chip grid, card list), stagger by 50ms each. Feels like things settling into place.
- **Overshoot sparingly.** The emphasized easing (slight overshoot) is only for moments of delight: mood fill, streak milestone, onboarding completion. Everywhere else, use standard.
- **Slow ambient motion.** Background gradients shift over 10-15 seconds. Nothing demands attention.

---

## Component Specs

### Buttons

**Primary Button:**
- Background: `#8E7AB5`
- Text: `#FFFFFF`, 15px Semibold
- Height: 48px
- Padding: 16px 32px
- Border radius: 12px
- Hover: `#7D69A4`
- Pressed: scale(0.98), 200ms Standard easing
- Disabled: `#B0B0B0` background, `#FFFFFF` text at 60% opacity

**Secondary Button:**
- Background: transparent
- Border: 1.5px solid `#8E7AB5`
- Text: `#8E7AB5`, 15px Semibold
- Same dimensions as primary
- Hover: `#F0ECF6` background

**Text Button:**
- No background, no border
- Text: `#8E7AB5`, 15px Medium
- Hover: underline

### Chips (Onboarding & Tags)

**Unselected:**
- Background: `#F7F3EF`
- Border: 1px solid `#E8E2DC`
- Text: `#5C5C5C`, 14px Regular
- Height: 40px
- Padding: 8px 16px
- Border radius: 9999px (pill)

**Selected:**
- Background: `#F0ECF6`
- Border: 1.5px solid `#8E7AB5`
- Text: `#8E7AB5`, 14px Medium
- Transition: 200ms Standard

### Cards

- Background: `#FFFFFF`
- Border radius: 16px
- Padding: 20px
- Shadow: `0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)`
- No visible border in light mode (shadow provides separation)

### Input Fields

- Background: `#F7F3EF`
- Border: 1.5px solid `#E8E2DC`
- Border (focused): 1.5px solid `#8E7AB5`
- Text: `#2D2D2D`, 15px Regular
- Placeholder: `#8A8A8A`, 15px Regular
- Height: 48px
- Padding: 12px 16px
- Border radius: 12px

### Feeling Color Circles (Mood Check-in)

- Size: 56px diameter
- Border radius: full (circle)
- Fill: respective feeling color
- Border: 2px solid white (creates separation between circles)
- Selected state: scale(1.15) with subtle glow shadow matching feeling color
- Label below: 12px Caption, Text Secondary
- Spacing between circles: 12px
- Layout: 6 circles in a row, centered

### Mood Garden Section (individual day)

- Size varies by icon (each icon is ~280px wide, sections proportional)
- Empty: `#E0DBD5` fill, 0.3 opacity
- Filled: respective feeling color, 1.0 opacity
- Day number: 10px, `#8A8A8A`, centered in section
- Today (unfilled): pulsing glow using feeling-neutral soft white, 2000ms Breathing loop
- Tap target: minimum 20x20px per section (smaller than standard — compensated by the fact that sections are visually grouped and the tap registers on the nearest section)

### Bottom Sheet (Detail Card)

- Background: `#FFFFFF`
- Border radius: 16px 16px 0 0 (top corners only)
- Handle: 36px wide, 4px height, `#E8E2DC`, centered, 8px from top
- Padding: 24px
- Shadow: `0 -4px 12px rgba(0,0,0,0.06)`
- Enter: 400ms Emphasized, slide up
- Exit: 300ms Exit, slide down
- Backdrop: `rgba(0,0,0,0.2)` — subtle, not heavy

### Progress Bar (Onboarding)

- Track: `#E8E2DC`, 4px height, full width, border radius full
- Fill: `#8E7AB5`, 4px height, border radius full
- Fill transition: 450ms Emphasized (matches page transition)
- Position: top of screen, below status bar

### Feature Cards (Home Screen)

Bottom nav replaced with a 2x2 glassmorphic card grid on the home screen.

- Grid: 2 columns, 12px gap
- Card background: `rgba(255,255,255,0.06)`
- Card border: 1px solid `rgba(200,180,230,0.15)`
- Card radius: 16px
- Card padding: 16px
- Backdrop filter: `blur(20px)`
- Icon: 24px emoji, bottom-right
- Title: 14px Semibold, `rgba(255,255,255,0.9)`
- Subtitle: 11px, `rgba(255,255,255,0.5)`
- 4 cards: One Thing, Journal, Breathe, Happy Moments

---

## Onboarding Screen Specs

### Screen Background

- Full screen: `#FAF8F5`
- Progress bar at top
- Back arrow: top left, 24px, `#5C5C5C`
- Content starts 32px below progress bar

### Welcome Screen

- Large illustration: centered, 200px tall (abstract, calming — soft shapes in sage/cream/sand tones)
- "Hi there. Welcome to Joy." — Display (32px), Text Primary, centered
- Subtitle — Body Large (17px), Text Secondary, centered, max-width 280px
- "Let's go" button — Primary Button, centered, 48px from bottom

### Question Screens (2-8)

- Screen header — H2 (22px), Text Primary, left-aligned
- Subtitle (if any) — Body (15px), Text Secondary, left-aligned, 8px below header
- Content area starts 24px below subtitle
- Chips flow in a flex-wrap grid, 8px gap between chips
- "Next" button — Primary Button, fixed to bottom, 24px from bottom edge, full width minus 48px (24px each side)

### Transition Screen (Before Triggers)

- Centered layout
- "Now for the real stuff." — H1 (26px), Text Primary, centered
- Subtitle — Body Large (17px), Text Secondary, centered, max-width 300px
- "Continue" button — Secondary Button, centered
- Extra vertical padding: 64px top and bottom (creates a pause)

### Icon Picker (Screen 9)

- 2x4 grid, 16px gap
- Each icon cell: 150px x 150px, Card style (white bg, 16px radius, subtle shadow)
- Icon illustration: 80px tall, centered in cell
- Label: Caption (12px), centered below icon
- Selected: `#F0ECF6` background, `#8E7AB5` border (2px), icon animates color cycle

### Disclaimer & Get Started (Screen 10)

- Mood icon displayed large: 120px, centered, in Happy color (yellow) as default
- "You're all set, [name]." — H1, centered
- Disclaimer text — Body Small (13px), Text Secondary, centered, max-width 300px
- Crisis links — Text Button style, `#8E7AB5`
- Checkbox — 20x20px, `#8E7AB5` when checked, 12px radius
- "Start my first check-in" — Primary Button, full width

---

## Home Screen Specs

### Immersive Dark Background

The home screen uses a dark cosmic aesthetic inspired by immersive web experiences. It creates a calm, almost meditative atmosphere.

- Base background: `#1A1228` (deep warm purple-black)
- 6 animated gradient orbs with `filter: blur(80px)`, drifting slowly across the viewport
  - Deep violet `rgba(100,60,180,0.3)`
  - Warm magenta `rgba(160,60,140,0.25)`
  - Purple `rgba(120,80,200,0.2)`
  - Lavender `rgba(160,140,220,0.15)`
  - Warm golden accent `rgba(200,160,80,0.1)`
  - Deep purple `rgba(80,40,160,0.2)`
- SVG noise grain overlay at 35% opacity, `mix-blend-mode: overlay`
- 25 floating particles (rising dots, translucent purple/white)
- 12 shimmer sparkles (tiny bright dots, subtle pulse animation)

### Layout

- Greeting: "I'm here, [name]" — Cormorant Garamond Italic 32px, `rgba(255,255,255,0.9)`, left-aligned, 24px from top
- No subtitle — the greeting stands alone

### Mood Garden (Centered Hero)

- Icon container: 290px x 290px, centered
- Radial glow behind icon: 320px `rgba(142,122,181,0.15)` fading to transparent
- Empty sections: `rgba(255,255,255,0.08)` fill, `rgba(200,180,230,0.3)` stroke
- Filled sections: feeling color fill, `rgba(255,255,255,0.15)` stroke
- Today section: pulsing glow in `rgba(142,122,181,...)`, 2000ms breathing loop
- Below icon: month label — Caption (12px), `rgba(255,255,255,0.5)`, centered
- Swipe left/right for month navigation

### Feature Cards Grid

- 2x2 grid below mood garden (see Feature Cards component spec above)
- Cards: One Thing, Journal, Breathe, Happy Moments

### Streak Counter

- Below mood garden, centered
- Flame icon (16px) + "Day 7" — Body Small (13px), `rgba(255,255,255,0.6)`
- On milestone days (7, 14, 30): uses Success color `#6BA88A`

### Feeling Selector (appears on section tap)

- Bottom sheet slides up
- 6 feeling circles in a row, centered, 56px each, 12px gap
- Labels below each: "Happy" "Sad" "Neutral" "Angry" "Stressed" "Anxious"
- Quick note field below circles: Input Field style
- "Done" button: Primary Button, full width

---

## Dark Mode Notes

- All background colors swap to dark navy variants
- Text swaps to warm off-white variants
- Feeling colors desaturate 10-15% and lift slightly
- Card shadows replaced with subtle lighter borders (`#3A3E58`)
- Primary brand color shifts to `#A48BBE` (lighter purple for visibility)
- Breathing exercise background: deep purple gradient `#1A1228` → `#231840`
- No pure black (#000000) anywhere
- No pure white (#FFFFFF) for text — use `#E8E4E0`

---

## Accessibility

- All text meets WCAG AA contrast (4.5:1 body, 3:1 large text)
- Touch targets minimum 48x48px (except mood garden sections — compensated with tap-to-nearest logic)
- Focus states: 2px `#8E7AB5` outline with 2px offset
- Screen reader labels on all interactive elements
- Reduced motion mode: all animations replaced with instant state changes
- Color is never the only indicator — mood labels always accompany colors
- Font scales with system accessibility settings

---

## CSS Variables (Ready for Implementation)

```css
:root {
  /* Brand */
  --joy-primary: #8E7AB5;
  --joy-primary-hover: #7D69A4;
  --joy-primary-light: #F0ECF6;

  /* Backgrounds */
  --joy-bg: #FAF8F5;
  --joy-bg-home: #1A1228; /* Dark cosmic home screen */
  --joy-bg-secondary: #F2EDE8;
  --joy-bg-tertiary: #EAE4DD;

  /* Text */
  --joy-text: #2D2D2D;
  --joy-text-secondary: #5C5C5C;
  --joy-text-tertiary: #8A8A8A;

  /* Surfaces */
  --joy-card: #FFFFFF;
  --joy-card-border: #E8E2DC;
  --joy-input: #F7F3EF;

  /* Feelings */
  --joy-happy: #E8C76E;
  --joy-sad: #7BA7C9;
  --joy-neutral: #A8AEB5;
  --joy-angry: #C97B7B;
  --joy-stressed: #D4A373;
  --joy-anxious: #A48BBE;
  --joy-empty: #E0DBD5;

  /* Semantic */
  --joy-success: #6BA88A;
  --joy-error: #C4736E;
  --joy-warning: #C9A86C;
  --joy-info: #7BA0C4;

  /* Typography */
  --joy-font: 'Nunito Sans', system-ui, sans-serif;
  --joy-font-display: 'Cormorant Garamond', Georgia, serif;

  /* Spacing */
  --joy-space-xs: 4px;
  --joy-space-sm: 8px;
  --joy-space-md: 16px;
  --joy-space-lg: 24px;
  --joy-space-xl: 32px;
  --joy-space-2xl: 48px;
  --joy-edge: 24px;

  /* Radius */
  --joy-radius-sm: 8px;
  --joy-radius-md: 12px;
  --joy-radius-lg: 16px;
  --joy-radius-xl: 24px;
  --joy-radius-full: 9999px;

  /* Animation */
  --joy-ease: cubic-bezier(0.2, 0, 0, 1);
  --joy-ease-emphasized: cubic-bezier(0.2, 0, 0, 1.2);
  --joy-ease-decelerate: cubic-bezier(0.0, 0, 0.2, 1);
  --joy-ease-breathing: cubic-bezier(0.45, 0, 0.55, 1);
  --joy-duration-quick: 180ms;
  --joy-duration-short: 250ms;
  --joy-duration-medium: 400ms;
  --joy-duration-long: 600ms;
  --joy-duration-mood: 800ms;
}

/* Dark Mode */
[data-theme="dark"] {
  --joy-primary: #A48BBE;
  --joy-primary-hover: #8E7AB5;
  --joy-primary-light: #2A2040;

  --joy-bg: #1A1D2B;
  --joy-bg-secondary: #232738;
  --joy-bg-tertiary: #2C3045;

  --joy-text: #E8E4E0;
  --joy-text-secondary: #A8A4A0;
  --joy-text-tertiary: #706C68;

  --joy-card: #252940;
  --joy-card-border: #3A3E58;
  --joy-input: #1E2235;

  --joy-happy: #D4B86A;
  --joy-sad: #6B97B8;
  --joy-neutral: #8E949B;
  --joy-angry: #B87070;
  --joy-stressed: #C49568;
  --joy-anxious: #9580AD;
  --joy-empty: #2E3250;
}
```
