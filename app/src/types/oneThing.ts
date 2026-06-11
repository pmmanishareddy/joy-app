import type { Feeling } from './mood'

export interface OneThingEntry {
  id: string
  user_id: string
  date: string
  user_input: string
  feeling: Feeling | null
  suggestion: string
  why: string
  est_minutes: number
  status: 'active' | 'completed' | 'replaced'
  is_custom: boolean
  completed_at: string | null
  created_at: string
  updated_at: string
}

export interface OneThingSuggestion {
  suggestion: string
  why: string
  est_minutes: number
  tags: Feeling[]
}

export const OT_DEMO_SUGGESTIONS: OneThingSuggestion[] = [
  { suggestion: 'Take a 15-minute walk outside right now — no phone, just notice what you see.', why: 'Movement helps when stress feels physical. Fresh air resets your nervous system.', est_minutes: 15, tags: ['stressed', 'anxious', 'angry'] },
  { suggestion: 'Write down three things that went right this week, even small ones.', why: "Gratitude interrupts the negativity loop. It doesn't fix things, but it shifts the lens.", est_minutes: 5, tags: ['sad', 'anxious', 'neutral'] },
  { suggestion: 'Text someone you\'ve been thinking about. Just a "hey, thinking of you."', why: 'Connection with people you care about shifts perspective. One message can change a day.', est_minutes: 2, tags: ['sad', 'neutral', 'happy'] },
  { suggestion: 'Put on a song you love and do nothing else but listen to it. Really listen.', why: 'Music activates emotional processing. Giving it your full attention is a micro-meditation.', est_minutes: 4, tags: ['stressed', 'sad', 'anxious'] },
  { suggestion: 'Pick one surface in your space and clean just that. Nothing else.', why: 'A small win in your environment creates a sense of control when everything feels chaotic.', est_minutes: 10, tags: ['stressed', 'anxious', 'neutral'] },
  { suggestion: 'Step outside and take five deep breaths. Count each one.', why: "Your body is holding tension. Five intentional breaths tell it that right now, you're safe.", est_minutes: 2, tags: ['anxious', 'angry', 'stressed'] },
  { suggestion: "Write a one-paragraph journal entry about how today feels. Don't filter it.", why: "Putting feelings into words reduces their intensity. It's called affect labeling.", est_minutes: 5, tags: ['sad', 'anxious', 'angry'] },
  { suggestion: 'Cook or make yourself something warm to drink. Be present while you do it.', why: 'Engaging your senses — warmth, smell, taste — grounds you in the present moment.', est_minutes: 10, tags: ['sad', 'neutral', 'stressed'] },
  { suggestion: 'Do a 5-minute stretch. Focus on your neck, shoulders, and back.', why: 'Emotional tension lives in the body. Stretching is the fastest way to release it.', est_minutes: 5, tags: ['stressed', 'angry', 'anxious'] },
  { suggestion: "Open your notes app and write one thing you're proud of this month.", why: 'When you feel low, your brain forgets progress. This puts it back on the record.', est_minutes: 3, tags: ['sad', 'neutral'] },
  { suggestion: 'Put your phone in another room for 30 minutes. See what happens.', why: 'Digital noise amplifies anxiety. A short break lets your mind settle to its natural pace.', est_minutes: 30, tags: ['anxious', 'stressed'] },
  { suggestion: "Draw or doodle something — anything. It doesn't have to be good.", why: "Creative expression bypasses the analytical mind. It's a release valve for emotions.", est_minutes: 10, tags: ['sad', 'stressed', 'neutral'] },
  { suggestion: 'Find a quiet spot, close your eyes, and just sit for two minutes. No agenda.', why: "Stillness isn't doing nothing. It's letting your mind catch up with your body.", est_minutes: 2, tags: ['anxious', 'stressed', 'angry'] },
  { suggestion: 'Think of someone who made you smile recently. Send them a thank you.', why: 'Expressing gratitude to others strengthens your own emotional state. It goes both ways.', est_minutes: 3, tags: ['happy', 'neutral', 'sad'] },
  { suggestion: 'Dance to one song. Any song. Alone, badly, joyfully.', why: "Movement + music + play. It's impossible to stay in your head when your body is moving.", est_minutes: 4, tags: ['sad', 'stressed', 'neutral', 'happy'] },
  { suggestion: "Write down what made today good. Be specific — you'll want to remember this on a harder day.", why: 'Happy moments fade fast. Writing them down turns a feeling into a memory you can revisit.', est_minutes: 3, tags: ['happy'] },
  { suggestion: 'Share your good news with someone who will genuinely celebrate with you.', why: 'Joy shared is joy doubled. Telling someone amplifies the feeling and deepens the connection.', est_minutes: 2, tags: ['happy'] },
  { suggestion: 'Tackle that one thing you\'ve been putting off. Your energy is high right now — ride it.', why: 'Good moods come with momentum. Using that energy on a nagging task turns one win into two.', est_minutes: 15, tags: ['happy'] },
  { suggestion: 'Take a photo or voice note right now. Capture what this moment feels like.', why: 'Future you will want proof that days like this exist. This is that proof.', est_minutes: 1, tags: ['happy'] },
]

export const OT_AFFIRMATIONS = [
  'One small step is still a step.',
  'You are allowed to take it slow.',
  'Showing up is enough.',
  'Gentle with yourself today.',
  'You are doing more than you think.',
  'This moment is yours.',
  'Breathe. You are here.',
  'Progress, not perfection.',
  'Small things matter deeply.',
  'You deserve kindness today.',
  'Be soft with where you are.',
  'There is no wrong way to feel.',
]
