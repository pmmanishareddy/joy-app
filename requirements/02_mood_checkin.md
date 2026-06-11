# Feature 2: Mood Check-in & Mood Garden

## Overview

The mood check-in is Joy's daily interaction — one tap to log how you're feeling. That's it. No tagging, no categories, no sliders. Just pick a feeling and your mood icon fills with color.

The check-in feeds into the Mood Garden: a monthly visualization where the user's chosen icon gradually fills with color, one section per day, painting a portrait of their emotional month.

**Goal:** Check-in in under 5 seconds. One tap.

---

## The Mood Garden Concept

Each user picks a mood icon during onboarding. That icon has **31 small numbered sections** — one for each day of the month. When the user logs their mood, that day's section fills with the corresponding feeling's color. Days without a check-in stay blank/empty.

Over the course of a month, the icon slowly comes to life with color — a mix of yellows, blues, reds, and purples that tells the story of how you felt.

**This is Joy's signature visual.** No other app has anything like it.

---

## Mood Icons (8 options, chosen during onboarding)

| Icon | How 31 Sections Work | Label |
|---|---|---|
| **Sunflower** | 31 petals radiating from center. Each petal = one day. | Bloom |
| **Tree with leaves** | A tree trunk with 31 leaves on branches. Each leaf = one day. | Grow |
| **Star** | A large star with 31 small segments spiraling from center. | Shine |
| **Moon** | A crescent moon with 31 sections along its curve and surrounding area. | Rest |
| **Ocean wave** | A wave made up of 31 droplet/ripple sections. | Flow |
| **Football** | A football with 31 hexagonal patches (like a real football). | Play |
| **Butterfly** | Wings divided into 31 mosaic-like sections across both wings. | Transform |
| **Jar of hearts** | A glass jar containing 31 small hearts. Each heart = one day. | Love |

Each section is subtly numbered (1-31).

---

## 6 Feelings, 6 Colors

| Feeling | Color | Hex | Visual Description |
|---|---|---|---|
| Happy | Golden honey | `#E8C76E` | Warm, muted gold — not electric yellow |
| Sad | Dusty sky blue | `#7BA7C9` | Melancholy without being cold |
| Neutral | Warm silver | `#A8AEB5` | Balanced and unobtrusive |
| Angry | Dusty rose-red | `#C97B7B` | Acknowledges intensity without aggression |
| Stressed | Sand terracotta | `#D4A373` | Earthy tension without alarm |
| Anxious | Soft lavender | `#A48BBE` | Introspective without being dark |

**Unfilled days:** Light gray outline / empty section — clearly distinct from all feeling colors.

These 6 feelings are **predefined and fixed** — the user does not customize or add feelings. Simplicity is the point.

---

## User Stories

**US-2.1:** As a user, I want to log my feeling with one tap so I can track my mood without any effort.

**US-2.2:** As a user, I want to add an optional quick note so I can capture context if I want to.

**US-2.3:** As a user, I want to see my mood icon fill up with colors throughout the month so I can visually see my emotional story.

**US-2.4:** As a user, I want to tap any filled section to see that day's details — if a journal entry exists for that day, open the full journal entry; otherwise show the mood name and any text I added.

**US-2.5:** As a user, I want to view previous months' completed icons so I can look back at my history.

**US-2.6:** As a user, I want to edit any day's mood or backfill days I missed.

**US-2.7:** As a user, I want to quickly add something that made me happy today so Joy learns what brings me joy.

---

## Check-in Flow

### Step 1: Select Feeling (one tap)

The user's mood icon is displayed on the Home screen with today's section highlighted/pulsing gently.

- User taps the highlighted section
- 6 feeling options appear below the icon, each as a colored circle with label:
  - Happy (yellow) / Sad (blue) / Neutral (gray) / Angry (red) / Stressed (orange) / Anxious (purple)
- User taps one → that section fills with the feeling's color with a smooth animation
- **Done. One tap.**

### Step 2: Quick Note (optional)

After the section fills, a small text field slides up:
> *"Anything you want to remember about today?"*
- Single line, max 140 characters
- Placeholder: *"e.g., great coffee with Priya this morning"*
- Completely optional — auto-dismisses after 3 seconds if ignored, or user taps "Done"

### Step 3: "What Made Me Happy Today" (optional, conditional)

A gentle prompt appears (not every time — frequency logic below):
> *"Anything that made you smile today?"*
- Single line, max 100 characters
- Placeholder: *"e.g., my dog greeted me at the door"*
- "Skip" clearly visible
- Saved to happy_moments table
- Prompt frequency:
  - Always shown if feeling is **Happy** — capture what's going right
  - Shown every other day if feeling is **Neutral**
  - Never shown if feeling is **Sad, Angry, Stressed, or Anxious** — don't ask someone having a bad day to force positivity

### Check-in Complete

- Section fills with color (animated)
- Streak counter updates: "Day X"
- Brief micro-text (varies):
  - "Logged. Your sunflower is growing."
  - "3 days in a row. Nice."
  - "Every check-in helps Joy know you better."

---

## Mood Garden — Detailed Spec

### Current Month View (Home Screen)

The mood icon lives prominently on the Home screen. First thing the user sees.

**Visual states:**

| State | Appearance |
|---|---|
| Today (not yet logged) | Section pulsing gently with a soft glow — inviting tap |
| Today (logged) | Section filled with feeling color, pulse stops |
| Past day (logged) | Section filled with feeling color, numbered |
| Past day (not logged) | Light gray outline, numbered — clearly empty |
| Future day | Very faint / nearly invisible — not interactive |

**Interaction:**
- Tap any filled section:
  - **If a journal entry exists for that day** → navigate directly to the full journal entry for that date
  - **If no journal entry exists** → expand a detail card showing:
    - Date (e.g., "June 5")
    - Feeling (color dot + label)
    - Quick note (if any)
    - "What made me happy" entry (if any)
    - Option to create a journal entry for that day
- Tap empty past section → prompt: "Want to log this day?" → opens feeling selection for that date

### Previous Months (Scrollable)

- Swipe left on the mood icon to view previous months
- Each previous month shows its completed/partial icon as a smaller thumbnail
- Month label below: "May 2026," "April 2026"
- Tapping a thumbnail expands to full size with tappable sections
- Past months are editable — user can backfill empty sections

### Month Transition

- On the 1st of each month, the icon resets to empty (all sections blank)
- Previous month's icon saved and moves to history view
- Icon type persists unless changed in Profile
- Message on first visit: "A fresh month, a fresh [icon name]. Let's see how June colors in."

---

## Mood Edit & Backfill

- User can edit any day's mood — today or past
- User can backfill any empty past date — no limit on how far back
- Future dates cannot be logged (sections non-interactive)
- Tap filled section → detail card → "Edit" → reopens feeling selection
- Tap empty past section → "Want to log this day?" → opens feeling selection for that date
- Edit overwrites previous entry (not versioned)
- One entry per day
- Streak counter only counts consecutive real-time check-ins — backfilled days don't inflate streaks

---

## Multiple Check-ins Per Day

- Joy allows **one mood entry per day**
- Tapping an already-filled today section opens the detail card with "Edit"
- The journal is the place for multiple reflections throughout the day

---

## Data Model

### mood_entries table

| Field | Type | Required | Notes |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| user_id | UUID | Yes | Foreign key → users |
| date | Date | Yes | Unique constraint: user_id + date |
| feeling | String | Yes | happy, sad, neutral, angry, stressed, anxious |
| color | String | Yes | yellow, blue, gray, red, orange, purple |
| note | String | No | Max 140 chars |
| is_backfilled | Boolean | Yes | True if logged after the actual date |
| created_at | Timestamp | Yes | |
| updated_at | Timestamp | Yes | |

### happy_moments table

| Field | Type | Required | Notes |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| user_id | UUID | Yes | Foreign key → users |
| moment | String | Yes | Max 100 chars |
| date | Date | Yes | |
| created_at | Timestamp | Yes | |

---

## Acceptance Criteria

### Check-in Flow
- [ ] Today's section pulses with soft glow on Home screen
- [ ] Tapping the section reveals 6 feeling options as colored circles with labels
- [ ] Feelings are predefined and fixed: Happy, Sad, Neutral, Angry, Stressed, Anxious
- [ ] Each feeling has a distinct, pre-assigned color
- [ ] Selecting a feeling fills the section with that color (smooth animation)
- [ ] Quick note field appears after selection — optional, max 140 chars, auto-dismisses if ignored
- [ ] "What Made Me Happy" prompt follows mood-dependent frequency logic
- [ ] Check-in saves to database on completion
- [ ] Streak counter increments (real-time check-ins only)
- [ ] Micro-text confirmation shown

### Mood Garden
- [ ] Icon displays on Home screen with all 31 sections visible and numbered
- [ ] Each section clearly shows its state: empty (gray), filled (feeling color), today (pulsing), future (faint)
- [ ] Tapping a filled section with a journal entry navigates directly to that day's journal entry
- [ ] Tapping a filled section without a journal entry shows detail card (date, feeling, note, happy moment)
- [ ] Tapping an empty past section allows backfilling — no limit on how far back
- [ ] Future dates are non-interactive
- [ ] Previous months accessible via swipe left
- [ ] Previous months displayed as thumbnails with month label
- [ ] Tapping a thumbnail expands to full-size view
- [ ] Month resets on the 1st — fresh empty icon, previous month archived

### Edit & Backfill
- [ ] Any day's entry editable via detail card → "Edit" button
- [ ] Edit reopens feeling selection (same flow)
- [ ] One entry per day (edit overwrites)
- [ ] Backfill allowed for any past date
- [ ] Future dates cannot be logged
- [ ] User can backfill multiple days in one session
- [ ] Backfilled entries flagged with is_backfilled = true
- [ ] Streak counter ignores backfilled entries

### Visual Design
- [ ] Sections numbered 1-31 in 10px `#8A8A8A` — subtle, not distracting
- [ ] 6 feeling colors are muted, calming, and distinct (see Design Specs below)
- [ ] Fill animation: 800ms with `cubic-bezier(0.2, 0, 0, 1.2)` emphasized easing
- [ ] Empty sections: `#E0DBD5` fill at 0.3 opacity
- [ ] Months with fewer than 31 days: extra sections hidden
- [ ] Today's pulsing glow: 2000ms loop with `cubic-bezier(0.45, 0, 0.55, 1)` breathing easing

---

## Edge Cases

| Edge Case | Handling |
|---|---|
| February (28/29 days) | Sections 29-31 or 30-31 hidden. Icon looks complete with fewer sections. |
| Months with 30 days | Section 31 hidden. |
| User checks in at 11:59pm, then at 12:01am | Each counts for its calendar date. Two separate entries. |
| User misses several days | Empty sections stay gray. No guilt messaging. On return: "Welcome back. Ready to check in?" |
| User changes mood icon mid-month | New icon takes effect. Existing colored sections transfer to new layout (same day numbers, different shape). Previous months keep original icon. |
| Force-close before save | Optimistic UI: color fills immediately, save retries on next open. |
| First check-in ever | 30 empty sections + 1 pulsing. "Your first check-in. Let's color in day 1." |
| Future date tapped | No response. Non-interactive. |
| Backfill 6 days in one sitting | Each backfill opens the feeling selection individually. No batch mode. Streak not affected. |
| Backfill a day from months ago | Allowed. Navigate to that month, tap empty section, log feeling. |

---

## AI Personalization Impact

| Mood Data | How AI Uses It |
|---|---|
| Today's feeling | Primary input for "One Thing" tip — "anxious" gets a breathing suggestion, "sad" gets a connection suggestion |
| Feeling trends (7-day) | Detects patterns: "You've been stressed 4 out of 5 days — work might be weighing on you" |
| Feeling trends (30-day) | Identifies weekly cycles: "Your Mondays are mostly anxious" — suggests Monday-specific interventions |
| Feeling distribution | Knows the user's baseline: someone who's mostly "neutral" getting a "sad" day is different from someone who alternates "stressed" and "anxious" daily |
| Quick notes | Adds context layer: specific situations, people, events that feeling labels alone miss |
| Happy moments | Builds a library of what brings joy — AI suggests similar activities during low periods |
| Backfilled entries | Fills data gaps so trend analysis stays accurate |
| Streak data | Reinforcement: "12 days straight — your self-awareness is building" |

---

## Design Specs

*Refer to `/design/design_system.md` for full color tokens, typography, and CSS variables.*

### Color Palette (This Feature)

**Brand:** Warm purple `#8E7AB5` — buttons, active states, links.
**Background:** Warm cream `#FAF8F5` — never pure white.
**Font:** Nunito Sans (Google Fonts) — rounded terminals, warm and gentle.

**Feeling Colors (muted, calming — not bright or aggressive):**

| Feeling | Light Mode | Dark Mode |
|---|---|---|
| Happy | `#E8C76E` golden honey | `#D4B86A` |
| Sad | `#7BA7C9` dusty sky blue | `#6B97B8` |
| Neutral | `#A8AEB5` warm silver | `#8E949B` |
| Angry | `#C97B7B` dusty rose-red | `#B87070` |
| Stressed | `#D4A373` sand terracotta | `#C49568` |
| Anxious | `#A48BBE` soft lavender | `#9580AD` |
| Empty/unfilled | `#E0DBD5` | `#2E3250` |

### Home Screen Layout

Dark cosmic immersive background with animated gradient orbs, grain overlay, and floating particles.

```
┌─────────────────────────────┐
│  I'm here, Manisha           │  ← Cormorant Garamond Italic 32px
│                              │    rgba(255,255,255,0.9)
│      ┌─────────────────┐     │
│      │   ✨ glow ✨     │     │  ← Radial glow behind icon
│      │   [Mood Icon]   │     │  ← 290x290px container
│      │   with 31       │     │
│      │   sections      │     │
│      │                 │     │
│      └─────────────────┘     │
│         June 2026            │  ← Caption (12px), rgba(255,255,255,0.5)
│          🔥 Day 7            │  ← Body Small, rgba(255,255,255,0.6)
│                              │
│  ┌──────────┐ ┌──────────┐  │
│  │ One Thing │ │ Journal  │  │  ← 2x2 glassmorphic cards
│  └──────────┘ └──────────┘  │    rgba(255,255,255,0.06) bg
│  ┌──────────┐ ┌──────────┐  │    backdrop-filter: blur(20px)
│  │ Breathe  │ │ Happy    │  │
│  └──────────┘ │ Moments  │  │
│               └──────────┘  │
└─────────────────────────────┘
```

- Background: `#1A1228` (dark cosmic) with animated orbs
- Screen edge margins: 24px
- Greeting to icon: 32px gap
- Icon to month label: 16px gap
- Month label to streak: 8px gap
- Feature cards: 2x2 grid, 12px gap, 16px padding

### Feeling Selector (Bottom Sheet)

Appears when user taps today's pulsing section.

```
┌─────────────────────────────┐
│  ──────  (handle)            │  ← 36px wide, 4px, #E8E2DC
│                              │
│  How are you feeling?        │  ← H3 (18px), #2D2D2D
│                              │
│  ⬤    ⬤    ⬤    ⬤    ⬤    ⬤ │  ← 56px circles, 12px gap
│ Happy Sad Neutral Angry      │  ← Caption (12px), #5C5C5C
│            Stressed Anxious  │
│                              │
│ ┌───────────────────────┐   │
│ │ Anything to remember? │   │  ← Input field, #F7F3EF bg
│ └───────────────────────┘   │    48px height, 12px radius
│                              │
│ ┌───────────────────────┐   │
│ │        Done           │   │  ← Primary button, #8E7AB5
│ └───────────────────────┘   │    48px height, 12px radius
└─────────────────────────────┘
```

- Sheet background: `#FFFFFF`
- Top corners: 16px radius
- Padding: 24px all sides
- Shadow: `0 -4px 12px rgba(0,0,0,0.06)`
- Backdrop: `rgba(0,0,0,0.2)`
- Enter animation: 400ms, `cubic-bezier(0.2, 0, 0, 1.2)`
- Exit animation: 300ms, `cubic-bezier(0.4, 0, 1, 1)`

**Feeling circles:**
- 56px diameter, border radius full
- 2px white border between circles
- Selected state: scale(1.15) + subtle glow shadow in feeling color
- Selection animation: 200ms, `cubic-bezier(0.2, 0, 0, 1)`

### Detail Card (Tap Filled Section — No Journal Entry)

Shown only when no journal entry exists for that day. If a journal entry exists, tapping navigates directly to it instead of showing this card.

```
┌─────────────────────────────┐
│  ──────  (handle)            │
│                              │
│  June 5, 2026               │  ← H3 (18px), #2D2D2D
│                              │
│  ⬤ Happy                    │  ← Feeling circle (24px) + label
│                              │
│  "great coffee with Priya"   │  ← Body (15px), #5C5C5C, italic
│                              │
│  😊 "my dog greeted me"     │  ← Body Small (13px), #8A8A8A
│                              │
│  📓 Write about this day →   │  ← Text button, #8E7AB5
│                              │
│  [Edit]                      │  ← Secondary button
└─────────────────────────────┘
```

### Mood Garden Section States

| State | Fill | Opacity | Border | Animation |
|---|---|---|---|---|
| Empty (past) | `#E0DBD5` | 0.3 | none | none |
| Today (awaiting) | white | 1.0 | none | Pulsing glow, 2000ms breathing loop |
| Filled | Feeling color | 1.0 | none | 800ms fill on creation |
| Future | `#E0DBD5` | 0.1 | none | none, non-interactive |

### Streak Milestones

| Days | Visual |
|---|---|
| 1-6 | Standard: flame icon + "Day X" in `#5C5C5C` |
| 7 | Milestone: flame + "Day 7 — one week!" in `#6BA88A` (success green) |
| 14 | Milestone: "2 weeks strong" in `#6BA88A` |
| 30 | Milestone: "A full month" in `#6BA88A` + subtle celebration animation (1000ms) |

### Animations Summary

| Animation | Duration | Easing | Trigger |
|---|---|---|---|
| Section fill | 800ms | `cubic-bezier(0.2, 0, 0, 1.2)` | User selects feeling |
| Today pulse | 2000ms loop | `cubic-bezier(0.45, 0, 0.55, 1)` | Always, until checked in |
| Bottom sheet enter | 400ms | `cubic-bezier(0.2, 0, 0, 1.2)` | Section tapped |
| Bottom sheet exit | 300ms | `cubic-bezier(0.4, 0, 1, 1)` | Done/dismiss |
| Feeling circle select | 200ms | `cubic-bezier(0.2, 0, 0, 1)` | Feeling tapped |
| Streak milestone | 1000ms | `cubic-bezier(0.2, 0, 0, 1.2)` | Milestone reached |
| Month swipe | 350ms | `cubic-bezier(0.0, 0, 0.2, 1)` | Swipe left/right |

### Typography Used in This Feature

| Element | Token | Size | Weight | Color |
|---|---|---|---|---|
| Greeting ("Good morning") | H2 | 22px | 600 | `#2D2D2D` |
| Subtitle | Body | 15px | 400 | `#5C5C5C` |
| Month label | Caption | 12px | 500 | `#8A8A8A` |
| Streak counter | Body Small | 13px | 400 | `#5C5C5C` |
| Section day numbers | — | 10px | 400 | `#8A8A8A` |
| Sheet header | H3 | 18px | 600 | `#2D2D2D` |
| Feeling labels | Caption | 12px | 500 | `#5C5C5C` |
| Note placeholder | Body | 15px | 400 | `#8A8A8A` |
| Micro-text ("Logged.") | Body Small | 13px | 400 | `#5C5C5C` |
