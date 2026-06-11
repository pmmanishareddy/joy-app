export interface OnboardingData {
  name: string
  age: number
  gender: string
  occupation: string
  work_timings: string
  wake_time_range: string
  work_period: string
  wind_down_time: string
  work_days: string[]
  regular_rhythms: string[]
  exercise_frequency: string
  happy_activities: string[]
  people_comfort: string
  favorite_time_of_day: string
  favorite_time_reason: string
  heavy_stressors: string[]
  daily_irritants: string[]
  coping_style: string
  mood_icon: string
  disclaimer_accepted: boolean
}

export const INITIAL_DATA: OnboardingData = {
  name: '',
  age: 0,
  gender: '',
  occupation: '',
  work_timings: '',
  wake_time_range: '',
  work_period: '',
  wind_down_time: '',
  work_days: [],
  regular_rhythms: [],
  exercise_frequency: '',
  happy_activities: [],
  people_comfort: '',
  favorite_time_of_day: '',
  favorite_time_reason: '',
  heavy_stressors: [],
  daily_irritants: [],
  coping_style: '',
  mood_icon: '',
  disclaimer_accepted: false,
}
