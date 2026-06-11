# Feature 1: Profile Setup & User Onboarding

## Overview

The onboarding flow is the foundation of Joy's personalization engine. It captures who the user is, how they live, what makes them happy, and what stresses them out — all through quick taps and visual pickers, minimal typing.

**Goal:** Complete onboarding in under 5 minutes with near-zero typing.

**Design philosophy:** Progressive emotional depth — start with neutral facts (routine), move to positive feelings (joy), then gently into sensitive territory (stress). This mirrors therapeutic conversation structure and builds trust before vulnerability.

---

## User Stories

### Authentication

**US-1.1:** As a new user, I want to sign up with my email/password so I can create a Joy account.

**US-1.2:** As a new user, I want to sign up with Google login so I can get started without creating another password.

**US-1.3:** As a returning user, I want to log in with my email/password or Google so I can access my data.

**US-1.4:** As a returning user, I want to stay logged in on my device so I don't have to sign in every time.

### Acceptance Criteria — Authentication
- [ ] Email/password registration with validation (valid email format, password min 8 characters)
- [ ] Google OAuth login supported
- [ ] "Sign up" and "Log in" are clearly distinct on the landing screen
- [ ] After registration → route to onboarding questionnaire
- [ ] After login (returning user) → route to Home screen
- [ ] Session persists across app restarts
- [ ] Password reset via email link
- [ ] Loading state shown during authentication
- [ ] Error messages for: invalid credentials, network failure, duplicate email

---

## Onboarding Flow: 9 Screens, ~4 Minutes

A progress bar is visible on every screen showing how far the user has come. Every screen has a back button. No screen requires typing except one optional field.

---

### Screen 1: Welcome

> **"Hi there. Welcome to Joy."**
> *"We'd love to learn a little about you so we can make this feel like yours. This takes about 4 minutes — and every answer helps us personalize your experience."*

- Single "Let's go" button with a soft illustration
- Sets expectations, reduces anxiety about length
- **Time: 5 seconds**

---

### Screen 2: Basics

**US-1.5:** As a new user, I want to tell Joy my basic info so the app can address me by name and understand my context.

> **"First, the basics."**

| Field | Input Type | Required | Notes |
|---|---|---|---|
| Name | Text input (first name only) | Yes | Auto-focuses on screen load |
| Age | Scroll wheel picker | Yes | Defaults to 25, range 18-80 |
| Gender | Tap chips: Female, Male, Non-binary, Prefer not to say | No | Optional — user can skip |
| Occupation | Tap chips with "Other" text input | Yes | Chips: Student, Engineer, Teacher, Designer, Healthcare, Sales, Homemaker, Freelancer, Other |
| Work timings | Tap chips: 9-5, Shift work, Flexible, Freelance, Not working | Yes | Single-select |

**Acceptance Criteria:**
- [ ] Name is the only text input. Occupation uses tap chips with "Other" option for custom text
- [ ] Gender is skippable — "Next" button works without it
- [ ] "Next" enabled only when name + age + occupation + work timings are filled
- [ ] Height and weight NOT included (adds friction, no clear personalization value for v1)
- [ ] Users under 18 see: "Joy is designed for users 18 and above" — registration blocked

**AI uses this for:** Addressing user by name. Tailoring tips to work context (student vs. parent vs. remote worker). Timing suggestions around work schedule.

**Time: 30-40 seconds**

---

### Screen 3: Your Typical Day

**US-1.6:** As a new user, I want to share my daily rhythm so Joy can suggest tips at the right times.

> **"What does a typical day look like?"**

**Format:** Visual time-block picker — NOT exact times. Each row is a single-select tap.

| Question | Options |
|---|---|
| I wake up around... | Before 6am / 6-8am / 8-10am / After 10am |
| I work or study... | Morning / Afternoon / Evening / Varies / I don't currently |
| I wind down around... | 8pm / 9pm / 10pm / 11pm / After midnight |
| My work/study days | Multi-select day chips: M T W T F S S |

**Acceptance Criteria:**
- [ ] Time ranges are single-select tap chips (NOT scroll pickers, NOT exact time inputs)
- [ ] Work days are multi-select toggles
- [ ] All fields required
- [ ] No free-text input on this screen

**AI uses this for:** When to send check-in nudges. When the user is likely at work vs. free. When to suggest wind-down activities.

**Time: 15-20 seconds**

---

### Screen 4: Your Rhythms

**US-1.7:** As a new user, I want to share my regular habits so Joy understands my current lifestyle.

> **"Which of these are part of your regular rhythm?"**
> *(Tap all that apply)*

**Format:** Illustrated tap chips (small icon + label), multi-select, flowing grid.

| Chip | Icon |
|---|---|
| Morning routine | Sunrise |
| Cooking meals | Pan |
| Exercise or movement | Sneaker |
| Time with family | House with heart |
| Catching up with friends | Chat bubbles |
| Commuting | Car/train |
| Creative time | Paintbrush |
| Alone time | Headphones |
| Meditation or prayer | Lotus |
| Late-night scrolling | Phone with moon |

**Adaptive follow-up:** If user selects "Exercise or movement," a subtle inline expansion appears: *"How often?"* → Tap chips: Most days / A few times a week / When I remember to

**Acceptance Criteria:**
- [ ] Multi-select with illustrated icons
- [ ] Minimum 2 chips required to proceed
- [ ] Adaptive follow-up appears inline (no new screen) for exercise selection
- [ ] "Late-night scrolling" included deliberately — no judgment, helps AI understand sleep patterns

**AI uses this for:** Identifies existing positive habits to reinforce. Spots missing wellness pillars to gently suggest. Avoids suggesting things that conflict with lifestyle (won't suggest "walk at lunch" to someone with a 2-hour commute).

**Time: 20-30 seconds**

---

### Screen 5: What Lights You Up

**US-1.8:** As a new user, I want to share what makes me happy so Joy can suggest activities I actually enjoy.

> **"What makes you feel most like yourself?"**
> *(Pick as many as you want)*

**Format:** Large illustrated tap cards (2 columns, scrollable), warm colors, multi-select.

| Option | Icon |
|---|---|
| Reading or learning | Book with sparkles |
| Music or podcasts | Headphones with notes |
| Being outdoors | Mountain/sun |
| Cooking or baking | Mixing bowl |
| Gaming | Controller |
| Art or crafting | Palette |
| Sports or fitness | Running figure |
| Writing or journaling | Pen and notebook |
| Hanging out with people | Group of people |
| Animals or pets | Paw print |
| Gardening or plants | Potted plant |
| Movies or TV | Popcorn |
| Dancing | Dancing figure |
| Volunteering or helping | Helping hand |
| Exploring new places | Compass |
| Something else... | Sparkle → opens short text field |

**Acceptance Criteria:**
- [ ] Minimum 3 selections required to proceed
- [ ] "Something else" opens inline text input (max 30 chars) — only typing on this screen
- [ ] Cards have a visible selected state (border highlight + subtle checkmark)
- [ ] Screen header feels warm, not clinical

**AI uses this for:** Primary source for positive suggestions. When user is low, AI picks from things they chose here. Also reveals social vs. solitary preference patterns.

**Time: 20-30 seconds**

---

### Screen 6: Your People & Your Time

**US-1.9:** As a new user, I want to share who matters to me and my favorite time of day so Joy can reference real people and optimal moments.

> **"Who do you feel most yourself around?"**

**Format:** Single-select illustrated cards.

| Option |
|---|
| A close friend or two |
| My partner or spouse |
| My family |
| My pet(s) |
| Honestly, myself |
| A mix — depends on the day |

Then, on the same screen:

> **"When's your favorite part of the day?"**

**Format:** 4 visual time-of-day cards with illustrations.

| Option | Visual |
|---|---|
| Early morning — before the world wakes up | Dawn sky, coffee |
| Daytime — when I'm in my groove | Bright sun, energy |
| Evening — when I can finally relax | Sunset, couch |
| Late night — when it's quiet and mine | Moon, stars |

**Optional micro-input** (appears after time selection):
> *"What makes that time special?"*
> Placeholder: *"e.g., the house is quiet and it's just me and my coffee"*
> Max 100 characters. Clearly marked optional.

**Acceptance Criteria:**
- [ ] "Your people" is single-select
- [ ] Time-of-day is single-select with illustrated scene cards
- [ ] Optional text field appears only after time selection — not visible by default
- [ ] This is the ONLY screen in onboarding with a free-text field (and it's optional)
- [ ] Both questions fit on one screen without scrolling on mobile

**AI uses this for:** Social wellness nudges. Identifying isolation risk. Knowing when to deliver the most impactful content (morning person gets motivation at 7am, not 10pm).

**Time: 25-35 seconds**

---

### Transition Screen

> **"Now for the real stuff."**
> *"No judgment here — everyone has things that weigh on them. Understanding yours helps Joy show up for you the right way."*
> [Continue]

- Single tap to proceed. No inputs.
- Sets a safe, empathetic tone before sensitive questions.
- **Time: 3-5 seconds**

---

### Screen 7: The Heavy Stuff

**US-1.10:** As a new user, I want to share my biggest stressors so Joy can understand my pain points and avoid adding pressure.

> **"Right now, what feels heaviest?"**
> *(Pick up to 3)*

**Format:** Soft-colored tap chips, muted tones (not bright/clinical), multi-select with max 3.

| Option |
|---|
| Work or career pressure |
| Money or financial stress |
| Relationship struggles |
| Family dynamics |
| Health concerns |
| Loneliness or isolation |
| Feeling stuck or unmotivated |
| Grief or loss |
| Parenting challenges |
| School or academic pressure |
| Uncertainty about the future |
| I'm actually doing okay right now |

**Acceptance Criteria:**
- [ ] Max 3 selections enforced. After 3, remaining chips are visually dimmed. Tapping a 4th shows: "Pick up to 3 — tap one to deselect"
- [ ] "I'm actually doing okay right now" is mutually exclusive — selecting it deselects others
- [ ] Muted color palette on this screen (not bright yellows/greens)
- [ ] No clinical language (no "depression," "anxiety disorder," "symptoms")
- [ ] Minimum 1 selection required

**AI uses this for:** Primary stress-domain signal. Determines which wellness strategies to prioritize. AI avoids casually referencing domains the user flagged as heavy (won't joke about money if "financial stress" is selected).

**Time: 15-20 seconds**

---

### Screen 8: The Small Stuff

**US-1.11:** As a new user, I want to share my daily irritants and how I cope with stress so Joy understands my patterns.

> **"And the little things that get under your skin?"**
> *(Tap the ones that resonate)*

**Format:** Casual-feeling chip select, slightly playful tone, multi-select (no limit).

| Option |
|---|
| Not getting enough sleep |
| Feeling rushed all the time |
| Too much screen time |
| Procrastinating then stressing |
| People not listening |
| Comparing myself to others |
| Skipping meals or eating junk |
| Saying yes when I mean no |
| Mess or clutter around me |
| Overthinking everything |
| Not enough alone time |
| Not enough social time |
| The news or social media |

Then, below on the same screen:

> **"When something bothers you, what do you usually do?"**
> *(Pick the most honest one)*

**Format:** Single-select illustrated cards with relatable, non-judgmental tone.

| Option |
|---|
| I vent to someone |
| I go quiet and internalize |
| I try to fix it immediately |
| I distract myself |
| I get snappy (and then feel bad) |
| I journal or reflect |
| I honestly don't know |

**Acceptance Criteria:**
- [ ] "Small stuff" is multi-select, no minimum, no maximum
- [ ] Coping style is single-select, required
- [ ] Both sections fit on one screen (scrollable if needed)
- [ ] Tone is self-aware and slightly humorous — never clinical
- [ ] "I honestly don't know" is a valid, respected option

**Why this design works (research-backed):**
- "Small stuff" maps to the **Daily Hassles Scale** — recurring irritants predict daily mood better than major life events
- Coping question uses the **CBT ABC model** — captures behavioral consequences of stress
- Combined with Screen 7, this covers the **PSS-4 constructs** (unpredictability, uncontrollability, overwhelm) through conversational chips instead of clinical Likert scales

**AI uses this for:** Daily hassles feed directly into pattern detection ("you always feel low on days you tag 'not enough sleep'"). Coping style determines intervention type — someone who vents needs a listening prompt, someone who internalizes needs an emotional check-in, someone who distracts needs gentle redirection.

**Time: 30-40 seconds**

---

### Screen 9: Make It Yours

**US-1.12:** As a new user, I want to pick a mood icon that feels like me so my daily check-ins feel personal.

> **"Pick a mood icon that feels like you."**
> *"This will be your companion in daily check-ins. Each day you check in, one section fills with color."*

**Format:** Visual icon grid (2x4), large illustrated icons with labels. Single-select.

Each icon is designed with **31 small numbered sections** — one for each day of the month. When the user logs their feeling daily, that day's section fills with the feeling's color. Over a month, the icon gradually fills up like a coloring page.

| Icon | Label | How 31 Sections Work |
|---|---|---|
| Sunflower | Bloom | 31 petals radiating from center |
| Tree with leaves | Grow | A tree trunk with 31 leaves on branches |
| Star | Shine | 31 segments spiraling from center |
| Moon | Rest | 31 sections along its curve and surrounding area |
| Ocean wave | Flow | A wave made of 31 droplet/ripple sections |
| Football | Play | 31 hexagonal patches (like a real football) |
| Butterfly | Transform | Wings divided into 31 mosaic-like sections |
| Jar of hearts | Love | A glass jar containing 31 small hearts |

On selection: icon animates — sections fill one by one cycling through the 6 feeling colors (yellow, blue, gray, red, orange, purple) as a preview of how the Mood Garden will look over a month.

**Acceptance Criteria:**
- [ ] Icon grid shows 8 options in a 2x4 layout
- [ ] Tapping an icon triggers animation: sections fill one by one cycling through 6 feeling colors
- [ ] Only one icon can be selected
- [ ] A brief explanation appears below: "Each day you log a feeling, one section fills with its color. By month's end, you'll see your emotional story."

**AI uses this for:** Icon becomes the user's identity anchor and Mood Garden visual.

**Time: 15-20 seconds**

---

### Screen 10: Disclaimer & Get Started

**US-1.14:** As a new user, I want to understand what Joy is and isn't before I start using it.

> **"You're all set, [name]."**
> *"Joy is a wellness companion, not a medical device. It doesn't diagnose, treat, or replace professional care. If you're ever in crisis, help is always one tap away."*

- Crisis resource links: 988 Suicide & Crisis Lifeline, Crisis Text Line (functional links)
- Checkbox: "I understand Joy is a wellness tool and not a substitute for professional help" (required)
- Large "Start my first check-in" button
- User's chosen mood icon displayed large with a gentle animation

**Acceptance Criteria:**
- [ ] Crisis links open in external browser/dialer
- [ ] Checkbox required to enable the "Start" button
- [ ] "Start" triggers a brief celebration (confetti or icon animation in yellow)
- [ ] All onboarding data saved to database before transition
- [ ] Routes to Home screen with empty Mood Garden, ready for first check-in

**Time: 10-15 seconds**

---

## Summary

| Section | Screens | Time |
|---|---|---|
| Welcome | 1 | 5 sec |
| Basics | 1 | 30-40 sec |
| Daily Routine | 2 | 35-50 sec |
| Hobbies & Joy | 2 | 45-65 sec |
| Transition | 1 | 3-5 sec |
| Triggers & Stress | 2 | 45-60 sec |
| Mood Icon | 1 | 15-20 sec |
| Disclaimer & Start | 1 | 10-15 sec |
| **Total** | **11 screens** | **~3.5 to 4.5 minutes** |

**Typing required:** Name (Screen 2) and one optional 100-char field (Screen 6). Everything else is taps.

---

## Data Model

### users table

| Field | Type | Required | Notes |
|---|---|---|---|
| id | UUID | Yes | Primary key, auto-generated |
| email | String | Yes | From auth |
| name | String | Yes | First name only |
| age | Integer | Yes | |
| gender | String | No | Female, Male, Non-binary, Prefer not to say |
| occupation | String | Yes | |
| work_timings | String | Yes | 9-5, Shift work, Flexible, Freelance, Not working |
| wake_time_range | String | Yes | Before 6am, 6-8am, 8-10am, After 10am |
| work_period | String | Yes | Morning, Afternoon, Evening, Varies, I don't currently |
| wind_down_time | String | Yes | 8pm, 9pm, 10pm, 11pm, After midnight |
| work_days | Array[String] | Yes | e.g., ["Mon","Tue","Wed","Thu","Fri"] |
| regular_rhythms | Array[String] | Yes | From Screen 4 chips |
| exercise_frequency | String | No | Most days, Few times a week, When I remember to (only if exercise selected) |
| happy_activities | Array[String] | Yes | From Screen 5 cards + custom |
| people_comfort | String | Yes | Single-select from Screen 6 |
| favorite_time_of_day | String | Yes | Early morning, Daytime, Evening, Late night |
| favorite_time_reason | String | No | Optional, max 100 chars |
| heavy_stressors | Array[String] | Yes | Max 3, from Screen 7 |
| daily_irritants | Array[String] | No | From Screen 8, no limit |
| coping_style | String | Yes | Single-select from Screen 8 |
| mood_icon | String | Yes | bloom, grow, shine, rest, flow, play, transform, love |
| disclaimer_accepted | Boolean | Yes | Must be true |
| created_at | Timestamp | Yes | |
| updated_at | Timestamp | Yes | |

### happy_moments table (ongoing, post-onboarding)

| Field | Type | Required | Notes |
|---|---|---|---|
| id | UUID | Yes | Primary key |
| user_id | UUID | Yes | Foreign key → users |
| moment | String | Yes | e.g., "cooked pasta for mom" |
| date | Date | Yes | |
| created_at | Timestamp | Yes | |

---

## Edge Cases

| Edge Case | Handling |
|---|---|
| User closes app mid-onboarding | No partial save. Restarts onboarding on next login. |
| Zero chips selected on a required screen | "Next" disabled. Helper text: "Pick at least X to continue" |
| Custom chip text too long | Max 30 chars per chip. Character count shown. |
| "I'm actually doing okay" + other stressors | Mutually exclusive. Selecting it clears other selections. |
| Max selections reached (3 stressors, 6 tags) | Remaining chips dim. Helper: "Tap one to deselect" |
| User under 16 | Block registration: "Joy is designed for users 16 and above." |
| Duplicate email | Error: "This email is already registered. Try logging in instead." |
| Google OAuth fails | Fallback: "Google sign-in didn't work. Try email instead." |
| Slow network on final save | Loading spinner on "Start" button. Retry on failure. Data saved before transition. |

---

## AI Personalization Impact

Every field collected maps to specific AI behavior:

| Data | How AI Uses It |
|---|---|
| Name | Addresses user by name for warmth |
| Occupation + work timings | Knows work context, suggests appropriate activities for the situation |
| Wake/wind-down ranges + work days | Times suggestions correctly (morning tip for early birds, evening for night owls) |
| Regular rhythms | Reinforces existing good habits, gently suggests missing ones |
| Exercise frequency | Calibrates intensity ("try a 5-min walk" for someone who rarely exercises vs. "go for a run" for someone active) |
| Happy activities | Primary source for positive "One Thing" suggestions |
| People comfort style | Shapes social suggestions (solo vs. partner vs. group activities) |
| Favorite time of day + reason | Delivers highest-impact content at the user's peak receptive time |
| Heavy stressors | Avoids triggering topics. Won't joke about money if financial stress is flagged. |
| Daily irritants | Feeds pattern detection over time ("you feel low on days you tag 'not enough sleep'") |
| Coping style | Determines intervention type: venter gets a listening prompt, internalizer gets a check-in, distracter gets gentle redirection |
| Mood icon | Identity anchor in check-ins, Mood Garden, and AI messages |
| Mood icon | Identity anchor — makes daily check-ins and the Mood Garden feel personal |

---

## Design Principles (Research-Backed)

1. **Progressive emotional depth:** Routine → Joy → Stress. Builds trust before vulnerability.
2. **Every question earns its place:** Each input powers a specific AI feature — nothing collected "just in case."
3. **Supported, not fixed (Finch principle):** Language never implies the user is broken. "What feels heaviest?" not "What are your problems?"
4. **Perceived investment (Noom principle):** Each screen makes the user feel "this app is really going to know me."
5. **Show value from question one (Calm principle):** Even the first question (wake time) has a visible effect — the app can show "We'll check in with you around 7:30am."
6. **PSS-4, CBT ABC, and Daily Hassles frameworks** embedded invisibly through conversational chips instead of clinical scales.

---

## Design Specs

*Refer to `/design/design_system.md` for full color tokens, typography, and CSS variables.*

### Color Palette (This Feature)

**Brand:** Warm purple `#8E7AB5` — buttons, progress bar, selected states.
**Background:** Warm cream `#FAF8F5` — all onboarding screens.
**Font:** Nunito Sans (Google Fonts) — rounded, warm, gentle.
**Text:** Primary `#2D2D2D`, Secondary `#5C5C5C`, Tertiary `#8A8A8A`.

### Authentication Screen Layout

```
┌─────────────────────────────┐
│                              │
│                              │
│         [Joy Logo]           │  ← Centered, 80px
│                              │
│      Welcome to Joy          │  ← H1 (26px), #2D2D2D
│  How you live shapes how     │  ← Body (15px), #5C5C5C
│       you feel.              │
│                              │
│ ┌───────────────────────┐   │
│ │    Continue with Google │   │  ← Secondary btn + Google icon
│ └───────────────────────┘   │
│                              │
│         ── or ──             │  ← Divider, #E8E2DC
│                              │
│ ┌───────────────────────┐   │
│ │ Email                  │   │  ← Input, #F7F3EF bg
│ └───────────────────────┘   │
│ ┌───────────────────────┐   │
│ │ Password               │   │  ← Input, #F7F3EF bg
│ └───────────────────────┘   │
│                              │
│ ┌───────────────────────┐   │
│ │      Sign Up           │   │  ← Primary btn, #8E7AB5
│ └───────────────────────┘   │
│                              │
│   Already have an account?   │  ← Body Small, #5C5C5C
│         Log in               │  ← Text btn, #8E7AB5
└─────────────────────────────┘
```

- Background: `#FAF8F5`
- Screen edge margins: 24px
- Input fields: 48px height, `#F7F3EF` bg, `#E8E2DC` border, 12px radius
- Input focused: border changes to `#8E7AB5`
- Buttons: 48px height, 12px radius, full width
- Error messages: `#C4736E` text, `#F9EFEE` background pill

### Onboarding Screen Template

Every question screen follows this layout:

```
┌─────────────────────────────┐
│ ← ━━━━━━━━━━━━━━━━━━━━━━━━ │  ← Progress bar, 4px, #8E7AB5 fill
│                              │
│  Screen header question      │  ← H2 (22px), #2D2D2D, left-aligned
│  Subtitle if needed          │  ← Body (15px), #5C5C5C, 8px below
│                              │
│                              │
│  ┌────┐ ┌────┐ ┌────┐      │
│  │chip│ │chip│ │chip│      │  ← Chips in flex-wrap grid
│  └────┘ └────┘ └────┘      │    8px gap between chips
│  ┌────┐ ┌────┐ ┌────┐      │
│  │chip│ │chip│ │chip│      │
│  └────┘ └────┘ └────┘      │
│                              │
│                              │
│                              │
│ ┌───────────────────────┐   │
│ │        Next            │   │  ← Primary btn, fixed bottom
│ └───────────────────────┘   │    24px from bottom edge
└─────────────────────────────┘
```

- Progress bar: track `#E8E2DC` 4px, fill `#8E7AB5` 4px, radius full
- Progress fill transition: 450ms `cubic-bezier(0.2, 0, 0, 1.2)`
- Back arrow: top left, 24px icon, `#5C5C5C`
- Content starts: 32px below progress bar
- Content to chips: 24px gap
- "Next" button: fixed bottom, 24px from edge, full width minus 48px

### Chip Components

**Unselected chip:**
- Background: `#F7F3EF`
- Border: 1px solid `#E8E2DC`
- Text: `#5C5C5C`, 14px Regular
- Height: 40px, padding: 8px 16px
- Border radius: 9999px (pill shape)

**Selected chip:**
- Background: `#F0ECF6`
- Border: 1.5px solid `#8E7AB5`
- Text: `#8E7AB5`, 14px Medium
- Transition: 200ms `cubic-bezier(0.2, 0, 0, 1)`

**Illustrated chip (Screen 4 — Your Rhythms):**
- Same as above but with 20px icon left of text
- Icon color: `#8A8A8A` unselected, `#8E7AB5` selected

**Dimmed chip (max selections reached):**
- Background: `#F7F3EF` at 50% opacity
- Text: `#B0B0B0`
- Non-interactive

### Illustrated Cards (Screen 5 — What Lights You Up)

```
┌──────────┐  ┌──────────┐
│   📚     │  │   🎧     │
│          │  │          │
│ Reading  │  │  Music   │
│ or       │  │  or      │
│ learning │  │  podcasts │
└──────────┘  └──────────┘
```

- 2-column grid, 12px gap
- Card: `#FFFFFF` bg, 16px radius, shadow `0 1px 3px rgba(0,0,0,0.04)`
- Padding: 16px
- Illustration: 40px, centered
- Label: Body Small (13px), `#2D2D2D`, centered, 8px below icon
- Selected: `#F0ECF6` bg, `#8E7AB5` border 2px, subtle checkmark top-right
- Selection animation: 200ms standard easing

### Time-of-Day Cards (Screen 6)

```
┌──────────────────────┐
│  🌅  Early morning   │
│  before the world    │
│  wakes up            │
└──────────────────────┘
```

- Full-width cards, stacked vertically, 8px gap
- Card: `#FFFFFF` bg, 16px radius
- Illustration: 32px, left-aligned
- Text: Body (15px) title, Body Small (13px) subtitle in `#5C5C5C`
- Selected: `#F0ECF6` bg, `#8E7AB5` left border 3px

### Transition Screen (Before Triggers)

```
┌─────────────────────────────┐
│                              │
│                              │
│                              │
│    Now for the real stuff.   │  ← H1 (26px), #2D2D2D, centered
│                              │
│    No judgment here —        │  ← Body Large (17px), #5C5C5C
│    everyone has things       │    centered, max-width 300px
│    that weigh on them.       │
│                              │
│     ┌──────────────┐        │
│     │   Continue    │        │  ← Secondary btn, centered
│     └──────────────┘        │
│                              │
│                              │
└─────────────────────────────┘
```

- Extra vertical padding: 64px top and bottom
- Creates a deliberate pause — slower page transition (600ms instead of 450ms)
- Background: `#FAF8F5` (same as other screens — no dramatic shift)

### Trigger Chips (Screen 7 — Heavy Stuff)

Same chip component as above but with **muted color palette**:
- Unselected: same as standard chips
- Selected: `#F2EDE8` background (warm linen, not the purple tint), `#5C5C5C` border, `#2D2D2D` text
- Rationale: purple "selected" feels too positive for stressor selection. Warm neutral acknowledges without celebrating.

### Coping Style Cards (Screen 8)

```
┌──────────────────────────┐
│  I vent to someone        │
├──────────────────────────┤
│  I go quiet and           │
│  internalize              │
├──────────────────────────┤
│  I distract myself        │
└──────────────────────────┘
```

- Full-width, stacked, 8px gap
- Card: `#FFFFFF` bg, 12px radius
- Text: Body (15px), `#2D2D2D`
- Padding: 16px
- Selected: `#F0ECF6` bg, `#8E7AB5` left border 3px
- Single-select — only one highlighted at a time

### Icon Picker Grid (Screen 9)

```
┌────────┐ ┌────────┐
│  🌻    │ │  🌳    │
│ Bloom  │ │  Grow  │
├────────┤ ├────────┤
│  ⭐    │ │  🌙    │
│ Shine  │ │  Rest  │
├────────┤ ├────────┤
│  🌊    │ │  ⚽    │
│  Flow  │ │  Play  │
├────────┤ ├────────┤
│  🦋    │ │  🫙❤️  │
│Transform│ │  Love  │
└────────┘ └────────┘
```

- 2x4 grid, 16px gap
- Cell: 150x150px, `#FFFFFF` bg, 16px radius, subtle shadow
- Icon: 80px centered illustration
- Label: Caption (12px), `#5C5C5C`, centered below icon
- Selected: `#F0ECF6` bg, `#8E7AB5` border 2px
- On selection: icon sections fill one-by-one with cycling colors (600ms per color, breathing easing)

### Disclaimer & Get Started (Screen 10)

```
┌─────────────────────────────┐
│                              │
│      [Mood Icon 120px]       │  ← User's chosen icon, in #E8C76E
│                              │
│   You're all set, Manisha.   │  ← H1 (26px), centered
│                              │
│   Joy is a wellness          │  ← Body Small (13px), #5C5C5C
│   companion, not a medical   │    centered, max-width 300px
│   device...                  │
│                              │
│   988 Lifeline | Crisis Text │  ← Text buttons, #8E7AB5
│                              │
│   ☑ I understand Joy is...   │  ← Checkbox 20px, #8E7AB5
│                              │
│ ┌───────────────────────┐   │
│ │ Start my first check-in│   │  ← Primary btn, full width
│ └───────────────────────┘   │
└─────────────────────────────┘
```

- "Start" tap triggers celebration: subtle confetti or icon glow in `#E8C76E`, 1000ms emphasized easing

### Page Transitions (Between Onboarding Screens)

| Direction | Animation | Duration | Easing |
|---|---|---|---|
| Forward (Next) | Current slides left + fades out, new slides in from right + fades in | 450ms | `cubic-bezier(0.2, 0, 0, 1.2)` |
| Back | Current slides right + fades out, new slides in from left + fades in | 350ms | `cubic-bezier(0.0, 0, 0.2, 1)` |
| Transition screen enter | Slow fade in | 600ms | `cubic-bezier(0.0, 0, 0.2, 1)` |

### Chip Stagger Animation

When a screen loads and chips appear:
- Each chip fades in + slides up 8px
- Staggered by 50ms between chips
- Easing: `cubic-bezier(0.0, 0, 0.2, 1)` (decelerate — settling into place)
- Creates a "settling" feel rather than everything appearing at once

### Typography Used in Onboarding

| Element | Token | Size | Weight | Color |
|---|---|---|---|---|
| Welcome hero text | Display | 32px | 700 | `#2D2D2D` |
| Screen questions | H2 | 22px | 600 | `#2D2D2D` |
| Subtitles | Body | 15px | 400 | `#5C5C5C` |
| Onboarding body text | Body Large | 17px | 400 | `#5C5C5C` |
| Chip text | — | 14px | 400/500 | `#5C5C5C` / `#8E7AB5` |
| Card labels | Body Small | 13px | 400 | `#2D2D2D` |
| Helper text | Body Small | 13px | 400 | `#8A8A8A` |
| Button text | — | 15px | 600 | `#FFFFFF` |
| Transition screen header | H1 | 26px | 700 | `#2D2D2D` |
| Disclaimer text | Body Small | 13px | 400 | `#5C5C5C` |
