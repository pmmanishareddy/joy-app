# Feature 3: One Thing

## Overview

One Thing is Joy's AI-powered daily action feature. Instead of a self-care checklist, Joy gives you **one small, doable action** tailored to exactly how you're feeling right now.

The user opens One Thing, describes what's going on in their own words, and Joy responds with a single personalized suggestion — something specific, actionable, and achievable today.

**Goal:** Turn a vague "I don't feel great" into one clear next step.

---

## User Flow

### 1. Entry Point
- User taps the "One Thing" card on the home dashboard
- Opens the One Thing screen (full page, not a bottom sheet)

### 2. How Are You Feeling? (Input)
- Screen opens with a warm prompt: **"What's going on today?"**
- Subtext: "Tell me as much or as little as you'd like."
- Large free-text input area (textarea, not a single line)
  - Placeholder: "I'm feeling overwhelmed with work..." or similar rotating examples
  - Min: no minimum (but AI needs at least a few words to be useful)
  - Max: 500 characters
  - Character counter shown near the limit
- Below the text area: **"Suggest my one thing"** button (primary, full width)
- Optional: mood feeling chips above the textarea for quick context (same 6 feelings from mood check-in). User can tap one AND write text, or just write.

### 3. AI Processing (Loading State)
- Button transitions to loading state
- Gentle animation while waiting (e.g., a breathing dot or soft pulse)
- Typical response time: 1-3 seconds

### 4. The Suggestion (Output)
- The suggestion card appears with a gentle reveal animation (fade up + scale)
- Card contains:
  - **The One Thing** — a single, specific action (1-2 sentences max)
    - Example: "Take a 15-minute walk outside right now — no phone, just notice what you see."
    - Example: "Write down three things that went right this week, even small ones."
    - Example: "Call your mom. You mentioned she lights you up."
  - **Why this?** — one short line explaining the reasoning (helps build trust in the AI)
    - Example: "Movement helps when stress feels physical."
    - Example: "Connection with people you love shifts perspective."
  - **Estimated time** — how long it takes (e.g., "~15 min", "~5 min", "~2 min")
- Below the card, two actions:
  - **"I'll do this"** — accepts the suggestion, saves it as today's One Thing
  - **"Try another"** — gets a different suggestion (max 3 per session to prevent infinite scrolling)
  - **"I'll write my own"** — opens a small input to type a custom One Thing

### 5. Active One Thing (Saved State)
- Once accepted, the One Thing card on the home dashboard updates:
  - Shows the suggestion text (truncated)
  - Subtle checkmark or progress indicator
  - Card style changes to indicate "active" (e.g., glow border, filled state)
- One Thing per day. If user already has one for today:
  - Opening One Thing shows today's active suggestion
  - Option to mark as done: **"I did it"** button
  - Option to replace: **"Change my one thing"** (re-enters the flow)

### 6. Completion
- When user marks "I did it":
  - Brief celebration moment (confetti particle burst or gentle glow)
  - Toast: "Nice. That counts."
  - Card on dashboard shows completed state (checkmark, muted style)
- Completion is optional — no guilt, no nagging. If the day passes without marking done, it simply fades. No "you missed it" notifications.

---

## AI Behavior Guidelines

### Personalization Sources
The AI should draw from the user's onboarding data to personalize suggestions:
- **What lights them up** — suggest activities aligned with their stated interests
- **Their people** — suggest reaching out to specific relationship types they mentioned
- **Work timings** — don't suggest a walk at 2am if they work nights; be time-aware
- **Exercise habits** — if they exercise regularly, lean into physical suggestions; if not, keep it gentle
- **Stressors** — avoid suggesting things that touch their known pain points
- **Coping style** — match tone to how they handle difficulty (action-oriented vs. reflective)

### Suggestion Quality Rules
- **Specific, not generic.** "Take a 10-minute walk in your neighborhood" not "Try to get some exercise"
- **Achievable today.** Nothing that requires planning, purchasing, or other people's schedules
- **One thing only.** Never a list. Never "and also try..."
- **Time-bound.** Include a rough duration. Under 30 minutes.
- **Warm but not preachy.** Tone: a thoughtful friend, not a therapist
- **No diagnosis, no medical advice.** Never say "you might have..." or "you should talk to a doctor about..."

### Suggestion Categories (for variety)
- **Movement** — walk, stretch, dance, yoga
- **Connection** — call/text someone, write a note, hug someone
- **Expression** — journal, draw, sing, make something
- **Sensory** — cook something, take a bath, go outside, listen to music
- **Rest** — nap, breathe, sit somewhere quiet, put the phone down
- **Accomplishment** — do one small task, clean one surface, send one email

---

## Safety & Crisis Detection

### THIS IS CRITICAL. Non-negotiable.

When a user describes how they're feeling, they may disclose crisis-level content. Joy must handle this safely.

### Trigger Detection (Two Layers)

**Layer 1: Client-side keyword screening (immediate, before AI call)**
Scan user input for high-risk phrases before sending to the AI:
- Direct mentions: "suicide", "kill myself", "end my life", "want to die", "don't want to be here"
- Self-harm: "hurt myself", "cutting", "self-harm", "harming myself"
- Harm to others: "hurt someone", "kill someone", "harm someone"
- Hopelessness at extremes: "no reason to live", "better off dead", "everyone would be better without me"

This is a first-pass safety net. It should err on the side of caution — false positives are acceptable (showing crisis resources to someone who doesn't need them is far better than missing someone who does).

**Layer 2: AI-level detection (nuanced, contextual)**
The AI system prompt must include instructions to:
- Detect implicit crisis signals that keyword matching would miss
- Examples: "I can't do this anymore", "I'm so tired of everything", "what's the point"
- When detected: do NOT generate a suggestion. Instead, return a structured crisis response.

### Crisis Response (What Happens When Triggered)

When either layer detects crisis content:

1. **Do NOT generate a One Thing suggestion.** Never respond to crisis with a productivity tip.
2. **Do NOT attempt to counsel, diagnose, or talk them through it.** Joy is not a therapist.
3. **Show the crisis support screen immediately:**

   **Screen content:**
   - Warm, non-alarming header: **"I hear you. You're not alone."**
   - Subtext: "What you're feeling matters, and there are people who can help right now."
   - **988 Suicide & Crisis Lifeline** — tap to call (tel:988)
   - **Crisis Text Line** — tap to text (sms:741741, body: "HELLO")
   - **988 Chat** — link to 988lifeline.org/chat
   - Subtle note: "Joy is a wellness tool, not a crisis service. These resources have trained professionals available 24/7."
   - **"Go back"** button to return to home (not back to the One Thing input)

4. **Do NOT save the user's crisis text as a One Thing entry.** Discard it.
5. **Do NOT show the crisis screen as a popup/modal** — it should feel like a natural, full-screen transition, not an alarm.
6. **Logging:** Do not log the user's crisis text to any analytics, recommendations, or history. Privacy above all.

### Edge Cases
- User types something ambiguous ("I'm so done"): AI layer should handle with nuanced judgment. If uncertain, lean toward showing resources.
- User repeatedly triggers crisis detection: Do not block them from using the app. Always show resources. Never lock them out.
- User writes about past crisis ("I used to be suicidal but I'm doing better"): AI should recognize this as past tense and respond appropriately — acknowledge progress, don't trigger crisis screen.

---

## Data Model

### `one_thing_entries` table

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| user_id | uuid | FK to profiles |
| date | date | One per user per day |
| user_input | text | What the user described (encrypted at rest) |
| suggestion | text | The AI-generated suggestion |
| why | text | The reasoning line |
| est_minutes | integer | Estimated time |
| status | text | 'active', 'completed', 'replaced' |
| completed_at | timestamptz | When marked done (nullable) |
| created_at | timestamptz | |
| updated_at | timestamptz | |

- `unique(user_id, date)` — one active One Thing per day
- When user replaces: update existing row's status to 'replaced', create new row
- RLS: users can only read/write their own entries

### AI Request/Response
- **Do NOT store the raw AI conversation** (prompt + response). Only store the extracted suggestion, why, and est_minutes.
- **Do NOT send user's mood history to the AI.** Send only: current input text, onboarding profile data (interests, stressors, coping style), and the current feeling chip if selected. Minimal context, maximum privacy.

---

## Design Notes

### Visual Style
- Full-page screen with the cosmic background (consistent with home)
- The textarea input area should feel like a safe, open space — generous padding, large text, no clutter
- The suggestion card should feel like a gift: soft glow, gentle entrance animation, premium feel
- Color: use the app's purple accent. The suggestion card could have a subtle gradient border.

### Transitions
- Home → One Thing: slide up or fade transition
- Input → Loading: button morphs to loader
- Loading → Suggestion: card fades in from below
- Accepting → Home: gentle dismiss, dashboard card updates

### Tone of UI Copy
- Warm, casual, zero pressure
- Never "you should" or "you need to"
- More "here's an idea" and "what if you..."
- Completion: "Nice. That counts." not "Great job! You're doing amazing!"

---

## Out of Scope (For Now)
- History of past One Things (future feature: patterns, streaks)
- Sharing One Things with friends
- AI learning from what the user accepts/rejects (future personalization layer)
- Push notifications for reminders ("Did you do your one thing?")
- Multiple One Things per day
