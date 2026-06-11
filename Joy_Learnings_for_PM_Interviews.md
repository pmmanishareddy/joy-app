# Joy Learnings for PM Interviews

## How AI Integration Works in a Consumer App

These are the technical concepts behind building Joy's AI-powered "One Thing" feature — useful for AI Product Manager interviews.

---

## 1. What is an AI API?

Think of it like a restaurant. You don't cook the food (train the AI model) — you just send an order (a request) and get a dish back (a response).

```
You send:    "Here's what the user said, here are the rules, give me a suggestion"
AI returns:  "Take a 15-minute walk outside — no phone, just notice what you see."
```

Companies like Anthropic (Claude) and OpenAI (ChatGPT) host these AI models and let you call them via an API. You pay per call — fractions of a cent each.

---

## 2. Architecture: Why You Never Call AI From the Client

The AI call should **never happen from the client** — that would expose your API key in JavaScript. Anyone could find it and make unlimited calls on your bill.

Instead, use a **serverless function** (Supabase Edge Function) as a secure middleman:

```
  BAD: Call AI directly from phone
  ┌──────────┐          ┌──────────┐
  │ App      │──────────│ Claude   │
  │ (React)  │  API key  │ API      │
  │ key in   │  exposed! │          │
  │ JS code! │          │          │
  └──────────┘          └──────────┘
  Anyone can find the key in your app's
  JavaScript and make unlimited calls on YOUR bill.

  GOOD: Go through a server function
  ┌──────────┐     ┌──────────────┐     ┌──────────┐
  │ App      │────>│ Edge Function│────>│ Claude   │
  │ (React)  │     │ (server)     │     │ API      │
  │ no key   │     │ key is safe  │     │          │
  │ needed   │     │ checks auth  │     │          │
  └──────────┘     │ rate limits  │     └──────────┘
                   └──────────────┘
  Key is stored as a server secret.
  Function verifies the user is logged in.
  You can add rate limiting (max 5 calls/day).
```

---

## 3. The Full Request Flow

```
┌─ USER'S PHONE ───────────────────────────────────────┐
│                                                        │
│  Joy App (React)                                       │
│                                                        │
│  User types: "I'm stressed about work"                 │
│  Selects feeling chip: Stressed                        │
│                                                        │
│  ┌──────────────────────────────────┐                  │
│  │  LAYER 1: Crisis Keyword Check   │  Instant,        │
│  │  "suicide"? "kill myself"?       │  no API call     │
│  │  Runs BEFORE anything else       │                  │
│  └──────────────┬───────────────────┘                  │
│            Crisis? ──YES──> Show crisis resources       │
│                 │           (never calls AI)            │
│                NO                                      │
│                 │                                      │
│  Sends request to Supabase Edge Function               │
└─────────────────┼──────────────────────────────────────┘
                  │  HTTPS (encrypted)
                  v
┌─ SUPABASE (Backend) ────────────────────────────────────┐
│                                                          │
│  Edge Function: suggest-one-thing                        │
│                                                          │
│  1. Verify user is logged in (JWT check)                │
│  2. Fetch user's profile from database                   │
│     (interests, stressors, coping style...)              │
│  3. Build the AI prompt (system prompt + user context)   │
│  4. Call Claude API                                      │
│  5. Parse the response into structured JSON              │
│  6. Return to the app                                    │
│                                                          │
│  API key lives HERE (never on the phone)                │
└──────────────────┬───────────────────────────────────────┘
                   │  HTTPS (encrypted)
                   v
┌─ AI PROVIDER (Anthropic / OpenAI) ──────────────────────┐
│                                                          │
│  Receives: System prompt (rules) + User message (data)   │
│                                                          │
│  Returns:                                                │
│  {                                                       │
│    "crisis": false,                                      │
│    "suggestion": "Go for a 20-min hike — leave your      │
│      phone behind.",                                     │
│    "why": "You love hiking and your body needs to burn   │
│      off that work tension.",                            │
│    "est_minutes": 20                                     │
│  }                                                       │
│                                                          │
│  Cost: ~$0.001 per call (Claude Haiku)                   │
└──────────────────────────────────────────────────────────┘
```

---

## 4. The System Prompt — The PM's Most Important Tool

The system prompt is the instructions that tell the AI how to behave **every single time** it's called. The user never sees it. This is where your product sense matters most.

**What it contains:**

- **Identity:** "You are Joy's One Thing engine — a warm, thoughtful friend who suggests one small action to help someone feel better."
- **Rules:** One thing only. Specific not generic. Achievable today. Under 30 minutes. Warm but not preachy. Never diagnose.
- **Personalization instructions:** Use their interests. Respect their schedule. Match their coping style. Avoid their known stressors.
- **Safety (Layer 2):** If the input signals crisis, even implicitly ("I can't do this anymore"), return `{ crisis: true }` instead of a suggestion.
- **Output format:** Return valid JSON with specific fields.

**Why it matters:**
The AI model is powerful but generic. Your system prompt shapes it into your product's personality. Bad prompt = generic suggestions. Good prompt = suggestions that feel like they came from a friend who knows you.

---

## 5. How Personalization Works (Without Training)

### The key insight: You don't train a model per user. You build better context per user.

```
  Training = Teaching a chef new cuisines
  (expensive, permanent, affects all diners)

  Context = Giving a great chef your dietary
  preferences before they cook for you
  (cheap, per-meal, affects only you)

  We do the second one. The chef (Claude) is
  already world-class. We just give them better
  notes about this specific diner.
```

### What the user's profile data does:

| Onboarding Data | How AI Uses It |
|---|---|
| happy_activities: ["hiking", "cooking"] | Suggests hiking instead of generic "go for a walk" |
| heavy_stressors: ["work deadlines"] | AVOIDS suggesting things related to work pressure |
| coping_style: "action-oriented" | Suggests doing tasks, not meditating |
| exercise_frequency: "3-4x/week" | Leans into physical suggestions |
| work_timings: "nights" | Doesn't suggest morning walks at 2am |

This is what makes Joy personal, not generic. A meditation app says "meditate." Joy says "Go cook that pasta recipe you've been saving — the chopping will get you out of your head."

---

## 6. The Four Levels of AI Personalization

### Level 1: Context Stuffing (v1 — what we build first)

Every call, we send the user's onboarding profile alongside their input. The AI has no memory between calls — it reads the profile fresh each time.

**Sent to AI:** Current input + feeling chip + static profile data
**Limitation:** Only knows onboarding data. Doesn't know what worked last week.

### Level 2: Enriched Context (v2 — after users have data)

As the user builds history, we query recent data and include it:

```
  User message to AI now includes:

  Current: "I'm anxious about tomorrow"
  Feeling: anxious

  -- Profile (from onboarding) --
  Likes: hiking, cooking
  Coping: action-oriented

  -- Recent mood pattern (last 7 days) --
  Stressed > Stressed > Anxious (trending down)

  -- What worked recently --
  Completed: walking, journaling, cooking
  Skipped/replaced: calling people, meditation
```

The AI now knows: "This person actually DOES the physical suggestions but skips the social ones."

### Level 3: AI Summary Layer (v3 — after 1+ month of data)

Raw history gets too large to send every call (token limits + cost). Solution: a background job periodically summarizes the user's patterns.

```
  Background job reads 30 days of data and produces:

  {
    "mood_trend": "anxious on weekdays, calmer on weekends",
    "stress_pattern": "spikes Sunday night before work week",
    "effective_actions": ["walking", "cooking", "journaling"],
    "ineffective_actions": ["meditation", "social tasks"],
    "completion_rate": "71%",
    "best_time": "afternoon suggestions completed more often",
    "notes": "fewer stressed days this month than last"
  }
```

This compact summary (~200 tokens) replaces raw history (~3,000 tokens). Same quality, 15x cheaper per call.

### Level 4: Fine-Tuning (NOT recommended for Joy)

Actual model training — creating a custom model version from thousands of examples. Problems: expensive ($100s+), can't do per-user, privacy nightmare, and unnecessary. Context stuffing (Levels 1-3) achieves the same personalization for consumer apps.

**Interview insight:** Most consumer AI apps use Levels 1-3, not fine-tuning. Fine-tuning is for changing a model's style/domain, not for per-user personalization.

---

## 7. The AI Summary Background Job

### What it is

Code that runs automatically on a schedule (not triggered by the user), summarizes a user's history into a compact profile, and saves it back to the database.

### How it works

```
  Trigger: Every ~7 new entries (smart, not time-based)

  Step 1: Query database
    - Last 30 days of moods
    - Last 30 days of one-thing entries (accepted, completed, skipped)
    - Last 30 days of journal entries

  Step 2: Build prompt for Claude
    "Summarize this user's patterns into compact JSON.
     Include: mood trends, what works, what doesn't,
     recurring stressors, best times of day."

  Step 3: Call Claude API
    Claude reads 30 days of data, returns structured summary

  Step 4: Save summary to profiles table
    UPDATE profiles SET ai_summary = '{...}'
    WHERE id = user_id
```

### Where it runs (3 options with Supabase)

| Option | How | Pros | Cons |
|---|---|---|---|
| pg_cron (database scheduler) | SQL triggers Edge Function on schedule | Built into Supabase | Slightly complex setup |
| External cron (GitHub Actions, cron-job.org) | HTTP call hits Edge Function URL | Simple to set up | External dependency |
| Database webhook (recommended) | Trigger fires after Nth new entry | Only runs when there's new data, no wasted calls | Requires counting logic |

### Privacy model

The summary job sees raw data (it runs inside Supabase), but only **compressed patterns** leave your infrastructure when sent to Claude during suggestion calls. Raw journal entries, mood notes, and personal details never go to the AI API.

```
  SENT to Claude (per suggestion call):     NEVER sent:
  - Current input text                       - Name, email, age
  - Selected feeling                         - Raw mood notes
  - Coping style, interests                  - Raw journal entries
  - AI summary (patterns only)               - Location, device info
  - Time of day
```

### Cost

- Per user per summary run: ~$0.005 - $0.01 (Claude Haiku)
- 100 active users: ~$0.50 - $1.00/week
- Only runs for users with new data

---

## 8. Two-Layer Safety System

### Why two layers?

```
  Layer 1 catches obvious keywords instantly (free, fast)
  Layer 2 catches nuanced signals that keywords miss
  Both exist because: false positives are acceptable,
  false negatives are not.
```

### Layer 1: Client-side keyword scan

- Runs instantly in the browser before any API call
- Scans for phrases: "suicide", "kill myself", "want to die", "hurt myself", etc.
- If matched: show crisis resources immediately, never call the AI
- No cost, no latency

### Layer 2: AI-level detection

- System prompt instructs AI to detect implicit crisis signals
- Catches things keywords miss: "I can't do this anymore", "what's the point"
- If detected: AI returns `{ crisis: true }` instead of a suggestion
- Costs one API call, but catches what Layer 1 misses

### Crisis response

When either layer triggers:
1. Do NOT generate a suggestion
2. Do NOT attempt to counsel or diagnose
3. Show crisis resources (988 Lifeline, Crisis Text Line)
4. Do NOT save the user's text
5. Do NOT log it to analytics

---

## 9. Cost Breakdown

### Per suggestion call

| Provider | Model | Cost per call |
|---|---|---|
| Anthropic | Claude Haiku | ~$0.001 |
| Anthropic | Claude Sonnet | ~$0.015 |
| OpenAI | GPT-4o-mini | ~$0.003 |

### At scale

100 users, 2 suggestions/day each:
- Claude Haiku: 200 calls x $0.001 = **$0.20/day = $6/month**
- GPT-4o-mini: 200 calls x $0.003 = **$0.60/day = $18/month**

### Summary job cost (Level 3)

- Per user per run: ~$0.005 - $0.01
- 100 active users, weekly: ~$2-4/month

### Total estimated cost at 100 users: ~$8-10/month

---

## 10. Key Interview Talking Points

1. **"How do you personalize AI for individual users?"**
   Context enrichment, not fine-tuning. Send relevant user history and patterns with each API call. The model stays the same; the context gets richer over time.

2. **"How do you handle safety in an AI product?"**
   Defense in depth — client-side keyword screening (fast, free) plus AI-level nuance detection (slower, catches implicit signals). When in doubt, show resources rather than risk missing someone in crisis.

3. **"Where does the API key live?"**
   Never on the client. Always in a server-side function (Edge Function, Lambda, etc.) that validates the user's auth token before making the AI call.

4. **"How do you control AI behavior?"**
   System prompts. They define the AI's personality, rules, output format, and safety boundaries. Writing a good system prompt is the PM's most important AI skill.

5. **"How do you manage cost?"**
   Start with the cheapest capable model (Haiku). Compress context with summary layers instead of sending raw history. Use token-efficient prompts. Rate limit per user.

6. **"What's the difference between fine-tuning and prompt engineering?"**
   Fine-tuning changes the model (expensive, permanent, affects all users). Prompt engineering changes what you tell the model (cheap, per-call, per-user). Most consumer apps only need prompt engineering.

7. **"How do you measure if the AI is working?"**
   Completion rate (did users do the suggested action?), acceptance rate (did they tap "I'll do this" vs "try another"?), and qualitative feedback. Track what categories of suggestions get completed vs skipped to improve the system prompt over time.

---

## 11. Roadmap: What to Build and When

```
  v1 (NOW):   Profile context + current input → AI suggestion
              No history needed. Ship it.

  v2 (2+ weeks of user data):
              Add "what worked / what didn't" from recent entries
              Query last 7 one-thing entries directly (no summary job)

  v3 (1+ month of user data):
              Build the summary background job
              Compress 30 days into a compact profile
              Send summary instead of raw history

  Don't build the summary job until you need it.
  You need users generating data first.
```
