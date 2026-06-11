export interface JournalEntry {
  id: string
  user_id: string
  date: string
  word_of_day: string | null
  content: JournalBlock[]
  plain_text: string
  has_stickers: boolean
  created_at: string
  updated_at: string
}

export interface JournalBlock {
  type: 'text' | 'prompt' | 'sticker'
  value: string
  color?: string
}

export const JOURNAL_PROMPTS: Record<string, string[]> = {
  Wellness: [
    'What did you do for yourself today?',
    'How does your body feel right now?',
    "What's one thing you're grateful for today?",
    'What made you feel calm or at peace recently?',
  ],
  Success: [
    'What went well today?',
    "What's something you're proud of recently?",
    "What's a small win you almost overlooked?",
    'What skill or strength did you use today?',
  ],
  Health: [
    'How did you sleep last night?',
    'What did you eat that made you feel good?',
    'Did you move your body today? How did it feel?',
    "What's one healthy choice you made today?",
  ],
  'Self Love': [
    'What would you tell your best friend if they felt like you do?',
    'Write one thing you like about yourself.',
    'What boundary did you set or wish you had set today?',
    'How did you show yourself kindness today?',
  ],
}

export const JOURNAL_COLORS = [
  { hex: '#2D2D2D', name: 'Charcoal' },
  { hex: '#6B5B8A', name: 'Deep Purple' },
  { hex: '#C97B7B', name: 'Dusty Rose' },
  { hex: '#5A8A7A', name: 'Sage Teal' },
  { hex: '#B8963E', name: 'Warm Gold' },
  { hex: '#5B7EA8', name: 'Ocean Blue' },
  { hex: '#C4736E', name: 'Soft Coral' },
  { hex: '#5A7A5A', name: 'Forest Green' },
]

export const JOURNAL_STICKERS: Record<string, string[]> = {
  Feelings: ['😊', '😢', '😍', '😭', '😤', '😌', '😴', '🤩'],
  Nature: ['🌸', '☀️', '🌙', '⭐', '🌈', '☁️', '🍃', '🦋'],
  Comfort: ['☕', '🧸', '📖', '🎵', '🕯️', '🛁', '🍪', '🤗'],
  Vibes: ['🎉', '✨', '🏆', '🙌', '👏', '🔥', '👑', '💎'],
}
