# Feature 4: Journal

## Overview

The journal is Joy's space for longer reflection. It's not a clinical diary or a productivity tool — it's a warm, personal notebook where the user can write freely, use prompts for inspiration, and express themselves with color and stickers.

Every entry starts with one word — a word that captures the day. Then the user writes as much or as little as they want.

**Goal:** Make journaling feel like opening a beautiful notebook, not filling out a form.

---

## User Flow

### 1. Entry Point
- User taps the "Journal" card on the home dashboard
- Opens the **Journal List** screen (monthly view of entries)

### 2. Journal List (Monthly View)

This is the landing screen for the journal feature.

**Layout:**
- **Month selector** at the top — shows current month/year (e.g., "June 2026")
  - Left/right arrows to navigate between months
  - Tap month name to open a month/year picker for quick jumping
- **Entry list** — all journal entries for the selected month, sorted newest first
  - Each entry card shows:
    - **Date** (e.g., "June 11, Wednesday")
    - **One-word header** — the word the user chose for that day
    - **Preview** — first 1-2 lines of the entry text (truncated)
    - Sticker indicator if the entry contains stickers (small sticker icon)
  - Tap an entry → opens it in the editor for viewing/editing

**Empty State** (no entries for the month):
- Gentle illustration or the orchid logo
- Text: "No entries this month yet."
- Subtext: "Your story starts whenever you're ready."
- Prominent "Start writing" button

**Add Entry Button:**
- Floating action button (bottom-right) or a prominent button at the top
- Tapping it opens the editor with today's date pre-selected

### 3. Journal Editor

The editor is where the magic happens. It should feel personal and expressive.

**Header Section:**
- **Date selector** — defaults to today, but user can tap to pick any date
  - Date picker should be clean and minimal (calendar dropdown)
  - If an entry already exists for the selected date, load it for editing
- **One-word prompt** — large text input at the top
  - Placeholder: "One word for today..."
  - This becomes the entry's title/header
  - Large, display font (Cormorant Garamond)
  - Single line, no wrapping

**Writing Area:**
- Large, generous textarea/rich-text area
- Light purple background (`--joy-primary-light` / `#F0ECF6`) so colored text is visible
- Placeholder: "What's on your mind?"
- No character limit — let them write

**Toolbar (bottom of editor or floating above keyboard):**

1. **Journal Prompts** — button that opens a prompt picker
   - Categories with pre-written prompts:
     - **Wellness:** "What did you do for yourself today?", "How does your body feel right now?", "What's one thing you're grateful for today?"
     - **Success:** "What went well today?", "What's something you're proud of recently?", "What's a small win you almost overlooked?"
     - **Health:** "How did you sleep last night?", "What did you eat that made you feel good?", "Did you move your body today? How did it feel?"
     - **Self Love:** "What would you tell your best friend if they felt like you do?", "Write one thing you like about yourself.", "What boundary did you set or wish you had set today?"
   - Tapping a prompt inserts it into the editor as styled text (italic or different color) — the user writes their response below it
   - User can insert multiple prompts in one entry

2. **Text Color** — color picker for text
   - Preset palette (6-8 colors that look good on light purple):
     - Default dark (`#2D2D2D`)
     - Deep purple (`#6B5B8A`)
     - Rose (`#C97B7B`)
     - Teal (`#5A8A7A`)
     - Golden (`#B8963E`)
     - Ocean blue (`#5B7EA8`)
     - Coral (`#C4736E`)
     - Forest (`#5A7A5A`)
   - Selected color applies to new text from that point forward
   - Visual: small colored circles in a row

3. **Stickers** — sticker picker
   - Fun, cute stickers for emotional expression
   - Categories:
     - **Feelings:** happy face, sad face, heart eyes, crying, angry, peaceful, tired, excited
     - **Nature:** flower, sun, moon, star, rainbow, cloud, leaf, butterfly
     - **Comfort:** coffee cup, blanket, book, music note, candle, bath, cookie, hug
     - **Celebration:** party popper, sparkles, trophy, high five, clap, fire, crown, diamond
   - Stickers insert inline in the text at cursor position
   - Rendered as emoji or small SVG illustrations

**Save behavior:**
- Auto-save as the user types (debounced, every 2-3 seconds of inactivity)
- No explicit "save" button needed — but show a subtle "Saved" indicator
- Back button returns to the journal list

---

## Data Model

### `journal_entries` table

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | Primary key |
| user_id | uuid | FK to profiles |
| date | date | One entry per date per user |
| word_of_day | text | The one-word header (nullable — user might skip) |
| content | jsonb | Rich text content (stores formatted text, colors, stickers) |
| plain_text | text | Plain text extraction for search/preview |
| has_stickers | boolean | Quick flag for list view indicator |
| created_at | timestamptz | |
| updated_at | timestamptz | |

- `unique(user_id, date)` — one entry per day
- RLS: users can only read/write their own entries
- `content` stores a structured JSON representation of the rich text (text runs with color, sticker positions, prompt markers)

---

## Journal Prompts (Default Set)

### Wellness
1. "What did you do for yourself today?"
2. "How does your body feel right now?"
3. "What's one thing you're grateful for today?"
4. "What made you feel calm or at peace recently?"

### Success
1. "What went well today?"
2. "What's something you're proud of recently?"
3. "What's a small win you almost overlooked?"
4. "What skill or strength did you use today?"

### Health
1. "How did you sleep last night?"
2. "What did you eat that made you feel good?"
3. "Did you move your body today? How did it feel?"
4. "What's one healthy choice you made today?"

### Self Love
1. "What would you tell your best friend if they felt like you do?"
2. "Write one thing you like about yourself."
3. "What boundary did you set or wish you had set today?"
4. "How did you show yourself kindness today?"

---

## Sticker Set

### Feelings (8)
😊 😢 😍 😭 😤 😌 😴 🤩

### Nature (8)
🌸 ☀️ 🌙 ⭐ 🌈 ☁️ 🍃 🦋

### Comfort (8)
☕ 🧸 📖 🎵 🕯️ 🛁 🍪 🤗

### Celebration (8)
🎉 ✨ 🏆 🙌 👏 🔥 👑 💎

---

## Text Color Palette

All colors chosen to be readable on light purple (`#F0ECF6`) background:

| Color | Hex | Name |
|-------|-----|------|
| Default | `#2D2D2D` | Charcoal |
| Purple | `#6B5B8A` | Deep Purple |
| Rose | `#C97B7B` | Dusty Rose |
| Teal | `#5A8A7A` | Sage Teal |
| Gold | `#B8963E` | Warm Gold |
| Blue | `#5B7EA8` | Ocean Blue |
| Coral | `#C4736E` | Soft Coral |
| Green | `#5A7A5A` | Forest Green |

---

## Design Notes

### Visual Style
- Journal list uses the same cosmic background as home (consistency)
- Editor uses light purple background (`#F0ECF6`) for the writing area
- Cards in the list view: white/glassmorphic, matching existing card styles
- The one-word header should feel special — large display font, centered
- Toolbar should be minimal and not distract from writing

### Tone
- Empty state: encouraging, not guilt-inducing
- No streaks, no "days missed" counters
- If a user writes one sentence, that's enough. If they write a page, great.
- The prompts are invitations, not assignments

### Transitions
- Home → Journal list: standard navigation
- List → Editor: slide in from right
- Date picker: dropdown/modal overlay

---

## Connection to Other Features

- **Mood Check-in:** Tapping a filled day in the mood garden that has a journal entry navigates to that entry. Days without entries show the mood detail card with an option to "Write about this day" (links to journal editor with that date pre-selected).
- **One Thing:** The "Write about it" button on the completed One Thing screen could open the journal editor for today.
- **Future:** AI insights from journal entries (sentiment trends, recurring themes) — not in scope now.

---

## Out of Scope (For Now)
- AI-powered journal analysis or reflections
- Photo/image attachments in entries
- Voice-to-text journaling
- Sharing or exporting entries
- Search across journal entries
- Tags or categories for entries
- Custom sticker uploads
- **Letter to Self** — write a letter to your future (or past) self, sealed and delivered on a chosen date. A reflective, emotional feature that builds on journaling.
