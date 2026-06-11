# Joy — Product Requirements Document

**Version:** 2.0
**Date:** June 6, 2026
**Author:** Manisha

---

## What is Joy?

Joy is a lifestyle-focused mental health web app. It helps people feel better through daily habits — you check in, get a personalized tip based on how you're feeling, journal your thoughts, and practice breathing when you need to instantly calm your nervous system.

Joy doesn't replace therapy. Joy is the friend who's always there — the one who knows what calms you down, what lifts you up, and what to say when you're having a rough day.

Built with Claude API. Designed as a portfolio project showcasing AI product management, responsible AI design, and end-to-end product execution.

---

## Core Philosophy

**How you live shapes how you feel.**

Exercise, nutrition, sleep, mindfulness, and social connection have a measurable impact on mental health. Joy puts the science behind lifestyle changes into a simple daily experience.

---

## Target User

Adults aged 22-35 experiencing everyday stress, mild anxiety, or low mood who want a self-directed tool — not one that claims to solve all your problems, but one that helps you navigate through days easier.

Joy doesn't track your activities. It tracks your feelings — and makes you self-aware about what triggers you, what makes you happy, and how to create more joy in your life.

---

## Features

### 1. Profile Setup

A short onboarding flow (5 screens) that powers all personalization.

**Collects:**
- Name, age, occupation, relationships
- Daily routine (morning person vs. night owl, work schedule — work days and off days)
- Hobbies and things that bring them joy
- What triggers stress or low mood
- What activities usually help them feel better

**"What Made Me Happy Today" — ongoing learning feature:**
Users can add things that made them happy on any given day (e.g., "cooked pasta for mom," "walked in the rain," "called Priya"). Over time, the AI learns these patterns and suggests similar activities when mood is low. This turns the profile from a static form into a living document that grows with the user.

**How it's used:** Every AI-generated tip references this data. A teacher who loves cooking gets different suggestions than a developer who loves hiking. This is what makes Joy feel personal, not generic.

**PM skill shown:** User research thinking, personalization strategy, data-informed AI design.

---

### 2. Mood Check-in

Fast, personal, and visual — nothing about this feels generic.

**Personalized Mood Icon:**
During onboarding, the user picks an icon that resonates with them — a flower, a football, a tree leaf, a star, a sun, a heart. This becomes *their* mood symbol throughout the app. It's not a generic emoji face. It's theirs.

**4 Moods, 4 Colors:**
Instead of a clinical 1-5 scale, Joy uses 4 moods mapped to colors:

| Mood | Color | Meaning |
|---|---|---|
| Great | Bright yellow | Energized, happy, grateful |
| Good | Soft green | Calm, okay, steady |
| Low | Muted blue | Tired, sad, off |
| Rough | Deep purple | Anxious, overwhelmed, drained |

The user taps their mood → their chosen icon fills with that color. One tap.

**Personal Factor Tags:**
Instead of generic chips (sleep, work, exercise), users build their own factor library during onboarding and over time. A student's factors look different from a parent's:

- Student: *exams, roommate, late night, gym, called mom*
- Parent: *kids, no sleep, work deadline, date night, morning walk*
- Default starter set provided, but users add, rename, and remove freely

**Monthly Mood Garden:**
The dashboard shows a calendar-style grid where each day is the user's chosen icon colored by that day's mood. A month of flowers — some yellow, some green, some blue — tells your emotional story at a glance. This is Joy's signature visual.

- Tap any icon to see that day's factors and journal entry
- Patterns become visible without charts: "I can see my Mondays are always blue"
- Shareable — users can screenshot their mood garden (no personal data exposed, just colors)

**Data powers:** AI "One Thing" tips, journal prompts, mood dashboard, and the personalization engine.

**PM skill shown:** Emotional design, personalization beyond functionality, creating a signature visual identity for the product.

---

### 3. AI "One Thing"

The hero feature. Inspired by *The ONE Thing* by Gary Keller — the idea that extraordinary results come from narrowing your focus to the single most important action. Joy applies this to emotional wellness: instead of a list of suggestions, the AI gives you your **one thing** — the single most impactful action you can take right now to feel better. Available anytime from the main navigation — not buried behind a mood check-in.

**How it works:**
- "One Thing" is a primary menu item, always one tap away
- User taps it → optionally describes how they're feeling (text or quick-select), or skips and lets the AI use their latest mood data
- AI generates one personalized tip using profile, mood history, journal patterns, and time of day
- Tip is specific: not "try meditation" but "Put on your running shoes and do a 15-minute jog — you told us running resets your mood"
- "Try another" button available (max 3 per session)

**Why it's a standalone feature, not post-check-in:**
Users don't always want to log their mood first. Sometimes you just need help *right now*. Making "One Thing" its own entry point means it's accessible in the moment of need — during a panic at work, a sleepless night, or a lonely Sunday afternoon. The AI still uses your latest mood data in the background even if you skip the check-in.

**Constraints (deliberate):**
- One tip, not a conversation — this is a "One Thing" engine, not a chatbot
- No open-ended back-and-forth — avoids the therapy-replacement trap
- Always suggests lifestyle actions (movement, food, breathing, social, rest) — never clinical interventions

**PM skill shown:** AI product design, prompt engineering, responsible AI guardrails, reducing friction to the core value moment.

---

## How AI Personalization Works

This is Joy's core differentiator. The AI doesn't just respond to what you say right now — it builds an evolving understanding of who you are, and gets better the more you use it.

### Layer 1: Static Profile (Day 1)

When a user signs up, the profile captures their baseline identity — routine, triggers, hobbies, support network. On day 1, a user who says "I'm feeling anxious" gets a tip grounded in what they told us:

> *"You mentioned cooking helps you unwind. Try making something simple tonight — even a 20-minute recipe can shift your focus."*

This is already better than any generic app. But it's just the starting point.

### Layer 2: Mood History Context (Week 1+)

Every mood check-in (score + tagged factors + notes) is stored. When the AI generates a tip, it receives the last 7 days of mood data as context. This means:

- It knows your mood has been dropping since Tuesday
- It knows you tagged "work" as a factor 4 out of 5 days
- It knows you felt better on the one day you tagged "exercise"
- It can say: *"Work's been heavy this week. Last Thursday you went for a run and rated your mood a 4 — can you fit one in today?"*

The AI connects what helped before to what's happening now.

### Layer 3: Journal Pattern Analysis (Week 2+)

After 7+ journal entries, the AI begins analyzing writing patterns — not just mood scores, but the words and themes the user writes about. This adds a layer of understanding that mood scores alone can't capture:

- Recurring themes (e.g., mentions of a specific relationship, workload, loneliness)
- Emotional language shifts (e.g., more negative self-talk on weekends)
- Correlations between journal content and mood scores (e.g., entries mentioning gratitude correlate with higher mood the next day)

These patterns feed back into the "One Thing" engine. A tip on day 30 is informed by 30 days of mood data, journal themes, and what suggestions the user actually acted on.

### Layer 4: Feedback Loop — Learning What Works (Ongoing)

The post-tip interaction closes the loop:

- After receiving a "One Thing," the user's next mood check-in tells us if their mood improved
- If a user consistently improves after tips involving exercise, the AI weights exercise suggestions higher
- If breathing exercises never move the needle for a specific user, the AI suggests them less
- The "Try another" button is implicit negative feedback — the AI learns which tip categories get skipped

**This is not fine-tuning the model.** The AI itself doesn't change. What changes is the **context window** — the data we pass to Claude API grows richer and more specific over time. The prompt engineering handles the intelligence; the accumulating user data handles the personalization.

### How This Looks in Practice

**Day 1 (profile only):**
> User: "I'm feeling stressed"
> Joy: "You mentioned being outdoors helps you — try a 10-minute walk around your neighborhood."

**Day 14 (profile + mood history + journal):**
> User: "I'm feeling stressed"
> Joy: "Your journal mentions your team deadline is this Friday, and your mood has dipped the last 3 afternoons. Last week you felt better after calling your sister — maybe reach out to her tonight?"

**Day 30 (profile + mood history + journal + feedback loop):**
> User: "I'm feeling stressed"
> Joy: "Work deadlines have been your #1 stress trigger this month, and your mood recovers fastest after social connection — not exercise (which you've tried 4 times with no mood lift). Text your friend Priya — chatting with close friends has improved your mood 80% of the time."

Same question, three completely different answers. That's the personalization engine.

### What Data Feeds Into Each AI Call

| Data Source | When Available | What It Adds |
|---|---|---|
| Profile | Day 1 | Identity, routine, triggers, hobbies, support network |
| "What Made Me Happy" entries | Day 1+ | Growing list of specific things that brought joy — AI suggests similar activities |
| Mood history (last 7 days) | Day 2+ | Recent mood trend, tagged factors, time-of-day patterns |
| Mood history (last 30 days) | Day 8+ | Longer-term patterns, weekly cycles, factor correlations |
| Journal themes | Day 14+ (7+ entries) | Recurring triggers, emotional language, gratitude patterns |
| Tip effectiveness | Day 7+ | Which tip categories lead to mood improvement for this user |
| Breathing session data | Day 3+ | Whether breathing exercises actually help this specific user |

### Prompt Architecture

Every AI call to Claude uses a structured system prompt:

```
SYSTEM PROMPT STRUCTURE:
├── Role: "You are Joy, a lifestyle wellness companion..."
├── Rules: No medical advice, no diagnoses, one tip only, lifestyle actions only
├── User Profile: {name, routine, triggers, hobbies, support people}
├── Happy Moments: {user's "What Made Me Happy" entries — specific joy triggers}
├── Mood Context: {last 7-30 days of check-ins with scores + factors}
├── Journal Themes: {AI-extracted patterns from recent entries}
├── Tip History: {what was suggested recently + mood change after}
└── Current State: {today's mood score, tagged factors, time of day}
```

The system prompt grows richer over time, but the model and the rules stay the same. More data in = more personal output.

**PM skill shown:** AI product strategy, context window design, feedback loop architecture, progressive personalization, prompt engineering at a systems level — not just writing one prompt but designing how data flows into AI over time.

---

### 4. Journal

A simple, clean writing space with AI-powered reflection.

**Daily journaling:**
- Free-text entry with a minimal editor
- Optional AI-generated prompt to get started (e.g., "What's one thing that went well today?" or "What drained your energy this week?")
- Prompts rotate daily and adapt based on recent mood trends — if mood has been low, prompts lean toward gratitude and wins; if mood is stable, prompts lean toward reflection and growth
- Entries are private and stored in user's database

**AI pattern analysis (after 7+ entries):**
- "Insights" tab surfaces patterns the user might not notice
- Examples: "You tend to feel anxious on Sunday evenings" or "Your mood improves on days you mention exercise"
- Correlates journal themes with mood check-in data
- Refreshes weekly with new observations as more data accumulates
- These patterns also feed into the "One Thing" engine (see AI Personalization section above)

**Design principle:** Feels like a notebook, not a form. The AI analysis lives on a separate tab — it never interrupts the writing experience. Prompts guide toward reflection and understanding, not just venting.

**PM skill shown:** AI-augmented UX (AI enhances but doesn't replace the core experience), data product thinking, pattern recognition as a feature.

---

### 5. Breathing Exercise

Guided 4-7-8 breathing with a polished visual experience.

**Flow:**
- Choose duration: 1 min, 3 min, or 5 min
- Animated circle expands (inhale 4s), holds (7s), contracts (exhale 8s)
- Gentle color transitions during each phase
- Cycle count displayed
- Post-session: "How do you feel now?" quick mood check (feeds back into mood tracker)

**Why this matters in the portfolio:** Demonstrates you can build a polished, delightful UI feature that doesn't need AI. Not everything should be AI-powered — knowing when NOT to use AI is a PM skill.

**PM skill shown:** UX craft, knowing when AI isn't the answer, attention to detail.

---

### 6. Mood Dashboard

Your emotional story, told visually.

**Mood Garden (primary view):**
- Monthly calendar grid — each day shows your chosen icon in that day's mood color
- At a glance: "My April was mostly green with a rough purple stretch mid-month"
- Tap any day to expand: see factors, notes, and journal entry
- Scroll back through previous months

**Insights (secondary view):**
- Factor breakdown: "On days you tagged 'morning walk,' your mood was yellow 70% of the time"
- Pattern cards: "Your Mondays are mostly blue — your weekends are mostly yellow"
- Journal insight cards (from Feature 4) displayed here
- Streak counter: consecutive days of check-ins

**PM skill shown:** Emotional data visualization, turning raw data into a personal narrative, creating a shareable signature visual.

---

## Disclaimers & Safety

Built into the product from day one, not bolted on:

- Onboarding disclaimer: "Joy is a wellness tool, not a medical device. It does not replace professional care."
- "Get professional help" link visible on every screen
- Crisis resources (988 Lifeline, Crisis Text Line) always one tap away
- AI tips always include: "This is a suggestion, not medical advice"
- If mood is consistently low (3+ days), AI proactively suggests professional support

**PM skill shown:** Responsible AI, regulatory awareness, ethical product design.

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend | Next.js + Tailwind CSS | Fast to build, great for portfolio (deployed and shareable) |
| AI | Claude API (Sonnet) | Powers "One Thing" tips, journal prompts, and pattern analysis |
| Database | Supabase (PostgreSQL) | Auth, storage, real-time — free tier is generous |
| Hosting | Vercel | Free, instant deploys, custom domain support |
| Auth | Supabase Auth | Email/password, no social login needed for v1 |

---

## Information Architecture

```
Joy
├── Onboarding
│   ├── Profile setup (5 screens)
│   ├── Pick your mood icon (flower, football, leaf, star, etc.)
│   └── Set your personal factor tags
├── Home
│   ├── Mood Check-in (tap icon → pick color → tag factors)
│   ├── Monthly Mood Garden (calendar of colored icons)
│   └── Streak counter
├── One Thing (primary nav item — always accessible)
│   ├── Optional: describe how you're feeling
│   └── AI generates one personalized tip
├── Journal
│   ├── Write (today's entry + AI prompt)
│   └── Insights (AI pattern analysis)
├── Breathe
│   └── 4-7-8 Exercise (duration picker → guided session → post-session check)
├── Dashboard
│   ├── Mood Garden (monthly view)
│   ├── Factor Correlations
│   └── Journal Insights
└── Profile
    ├── Edit Profile & Preferences
    ├── Customize mood icon & factor tags
    ├── Crisis Resources
    └── About / Disclaimer
```

---

## User Flows

**Flow 1: Daily Check-in (core loop, under 30 seconds)**
1. Open app → Home screen
2. Tap your mood icon → it fills with your mood color (yellow/green/blue/purple)
3. Tag 1-3 personal factors → optional one-line note → save
4. Your icon appears in today's slot on the Mood Garden. Streak increments.

**Flow 2: Journaling (3-5 minutes)**
1. Tap Journal → see today's AI-generated prompt
2. Write freely (or skip prompt and free-write)
3. Save → entry stored, available in Insights after 7+ entries

**Flow 3: Need Help Now (under 1 minute)**
1. Tap "One Thing" from home screen — anytime, no check-in required
2. Optionally describe what's going on, or skip
3. Read your one personalized action → optionally try another (max 3)

**Flow 4: Breathing (1-5 minutes)**
1. Tap Breathe → pick duration
2. Follow animated guide
3. Post-session mood check → feeds into dashboard

---

## What's Built vs. What's in the PRD

This is a portfolio project. Not everything needs to be coded — some features are better demonstrated as product artifacts.

| Feature | Built | Documented in PRD only |
|---|---|---|
| Profile setup + "What Made Me Happy" | Yes | |
| Mood check-in | Yes | |
| AI "One Thing" + personalization engine | Yes | |
| Journal + AI insights | Yes | |
| Breathing exercise | Yes | |
| Mood dashboard | Yes | |
| AI feedback loop (tip effectiveness tracking) | Yes | |
| Disclaimers & safety | Yes | |
| Smart notifications | | Yes — designed but not built (shows roadmap thinking) |
| Food recommendations | | Yes — researched, specified, deferred to v2 |
| Community features | | Yes — designed, deferred to v2 |
| Sleep tracking integration | | Yes — specified, requires native app (v3) |
| Daily checklist | | Yes — specified, deferred to v2 |

---

## Features Designed for v2 (Not Built)

These are included in the PRD to demonstrate roadmap thinking and prioritization.

**Smart Notifications:** Context-aware nudges ("It's 2pm — you usually feel stressed now. Try breathing."). Max 2/day, user-controlled timing, learns from engagement patterns.

**Daily Checklist:** Evidence-based lifestyle habits (exercise 20+ min, nutritious meal, 7+ hours sleep, time outdoors, social connection, mindfulness). Customizable. Adapts based on mood correlations.

**Food for Mental Health:** Science-backed suggestions with citations and allergy warnings. Not a diet app — mood-focused nutrition guidance only.

**Community & Social Proof:** Anonymous mood sharing, accountability buddies, weekly challenges. No profiles, no feeds, no social media dynamics.

**Sleep Tracking Integration:** Auto-import from Apple Health / Google Fit. Correlate with next-day mood. Requires native app — planned for v3.

---

## Key Metrics

| Metric | What It Measures |
|---|---|
| Check-ins per user per week | Core engagement — is the daily loop working? |
| "One Thing" tap-through rate | Is the AI feature compelling enough to use? |
| Journal entries per user per week | Are users forming a writing habit? |
| Breathing sessions completed | Is the non-AI feature pulling its weight? |
| Day 1 → Day 7 return rate | Early retention signal |
| Dashboard views per week | Are users finding value in their data? |

---

## PM Skills Demonstrated

| Skill | Where in this project |
|---|---|
| Market research | Competitive analysis of 9 apps, market sizing, scientific evidence review |
| Product vision | "Lifestyle changes" philosophy, opinionated positioning |
| PRD writing | This document — features, constraints, roadmap, metrics, risks |
| AI product design | 4-layer personalization engine, prompt architecture, context window design, feedback loops |
| Prompt engineering | Structured system prompt that grows richer with user data over time — not a static prompt |
| AI personalization strategy | Progressive personalization: static profile → mood history → journal patterns → effectiveness feedback |
| Prioritization | 6 features built, 5 designed but deferred with clear reasoning |
| UX design | Information architecture, user flows, friction reduction |
| Data product thinking | Mood correlations, journal pattern analysis, tip effectiveness tracking, dashboard design |
| Responsible AI | Crisis routing, disclaimers, hard refusal guardrails, knowing when to constrain AI |
| Technical execution | Built and deployed a working PWA using Claude API and Claude Code |
| Stakeholder communication | Case study, PRD, demo video |

---

## Competitive Positioning

**Calm** is for sleep. **Headspace** is for meditation. **Wysa** is for therapy. **Joy** is for the person who believes how you live shapes how you feel.
