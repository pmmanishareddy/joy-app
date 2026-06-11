export type PhaseType = 'inhale' | 'hold' | 'exhale'

export interface Phase {
  name: string
  duration: number
  type: PhaseType
}

export interface Technique {
  name: string
  pattern: string
  phases: Phase[]
  desc: string
  voice: Record<PhaseType, string[]>
}

export interface BreatheSession {
  id: string
  user_id: string
  technique: string
  duration_seconds: number
  cycles: number
  created_at: string
}

export const TECHNIQUES: Record<string, Technique> = {
  '4-7-8': {
    name: 'Calming Breath',
    pattern: '4-7-8',
    phases: [
      { name: 'Breathe in', duration: 4, type: 'inhale' },
      { name: 'Hold', duration: 7, type: 'hold' },
      { name: 'Let it go', duration: 8, type: 'exhale' },
    ],
    desc: 'Long exhale activates your calm. Best for winding down.',
    voice: {
      inhale: ['Slowly breathe in', 'Inhale'],
      hold: ['Hold it there for a second', 'Stay there for a second'],
      exhale: ['Gently breathe out through your mouth, feel the relaxation', 'Breathe out slowly through your mouth, feel your body relax', 'Exhale slowly through your mouth'],
    },
  },
  belly: {
    name: 'Belly Breathing',
    pattern: '4-2-6',
    phases: [
      { name: 'Breathe into your belly', duration: 4, type: 'inhale' },
      { name: 'Hold', duration: 2, type: 'hold' },
      { name: 'Slowly breathe out', duration: 6, type: 'exhale' },
    ],
    desc: 'Place your right hand on your belly and left on your chest. Breathe deep into your stomach.',
    voice: {
      inhale: ['Slowly breathe in, feel your belly rise', 'Breathe in, notice your stomach expand'],
      hold: ['Hold it there for a second', 'Stay there for a second'],
      exhale: ['Gently breathe out through your mouth, feel your belly fall', 'Breathe out slowly through your mouth, feel your body relax', 'Exhale slowly through your mouth'],
    },
  },
  cooling: {
    name: 'Cooling Breath',
    pattern: '4-2-6',
    phases: [
      { name: 'Breathe in', duration: 4, type: 'inhale' },
      { name: 'Pause', duration: 2, type: 'hold' },
      { name: 'Release slowly', duration: 6, type: 'exhale' },
    ],
    desc: 'Extended exhale releases tension. Good for frustration.',
    voice: {
      inhale: ['Slowly breathe in', 'Inhale'],
      hold: ['Hold it there for a second', 'Stay there for a second'],
      exhale: ['Gently breathe out through your mouth, feel the relaxation', 'Breathe out slowly through your mouth, feel your body relax', 'Exhale slowly through your mouth'],
    },
  },
  soothing: {
    name: 'Soothing Breath',
    pattern: '4-4-6',
    phases: [
      { name: 'Breathe in', duration: 4, type: 'inhale' },
      { name: 'Hold gently', duration: 4, type: 'hold' },
      { name: 'Soften and exhale', duration: 6, type: 'exhale' },
    ],
    desc: 'Gentle and nurturing. Wraps you in calm when things feel heavy.',
    voice: {
      inhale: ['Slowly breathe in', 'Inhale'],
      hold: ['Hold it there for a second', 'Stay there for a second'],
      exhale: ['Gently breathe out through your mouth, feel the relaxation', 'Breathe out slowly through your mouth, feel your body relax', 'Exhale slowly through your mouth'],
    },
  },
}

export const MOOD_TECHNIQUE_MAP: Record<string, string> = {
  anxious: '4-7-8',
  stressed: 'belly',
  angry: 'cooling',
  sad: 'soothing',
  happy: '4-7-8',
  neutral: '4-7-8',
}

export const DURATIONS = [1, 2, 3, 5]

export const CYCLE_BRIDGES = [
  "Let's do it one more time",
  'Once more',
  'And again',
  'One more time',
]

export const VOICE_CONFIG = {
  breathRate: 0.25,
  talkRate: 0.42,
  introRate: 0.45,
  pitch: 1.05,
  volume: 0.4,
  preferredVoice: 'Karen',
}

export const INTRO_TEXT = 'Close your eyes, and let your shoulders drop. Release the tension in your jaw.'
export const BELLY_INTRO = 'Place your right hand on your belly, and your left hand on your chest.'
export const CLOSING_TEXT = 'That was really lovely. Just notice how your body feels right now. You gave yourself something really nice today.'
