export type Feeling = 'happy' | 'sad' | 'neutral' | 'angry' | 'stressed' | 'anxious'

export interface MoodEntry {
  id: string
  user_id: string
  date: string
  feeling: Feeling
  note: string
  created_at: string
  updated_at: string
}

export const FEELING_COLORS: Record<Feeling, string> = {
  happy: '#F0C75E',
  sad: '#B088C8',
  neutral: '#E8A0BF',
  angry: '#E07272',
  stressed: '#E8945A',
  anxious: '#7BA4CF',
}

export const FEELING_NAMES: Record<Feeling, string> = {
  happy: 'Happy',
  sad: 'Sad',
  neutral: 'Neutral',
  angry: 'Angry',
  stressed: 'Stressed',
  anxious: 'Anxious',
}

export const FEELINGS: Feeling[] = ['happy', 'sad', 'neutral', 'angry', 'stressed', 'anxious']
