import { OnboardingData } from '../types'
import Button from '../../ui/Button'
import styles from './shared.module.css'
import cardStyles from './LightsYouUp.module.css'

const ACTIVITIES = [
  { label: 'Reading or learning', icon: '📚' },
  { label: 'Music or podcasts', icon: '🎧' },
  { label: 'Being outdoors', icon: '⛰️' },
  { label: 'Cooking or baking', icon: '🍲' },
  { label: 'Gaming', icon: '🎮' },
  { label: 'Art or crafting', icon: '🎨' },
  { label: 'Sports or fitness', icon: '🏃' },
  { label: 'Writing or journaling', icon: '📝' },
  { label: 'Hanging out with people', icon: '👥' },
  { label: 'Animals or pets', icon: '🐾' },
  { label: 'Gardening or plants', icon: '🪴' },
  { label: 'Movies or TV', icon: '🍿' },
  { label: 'Dancing', icon: '💃' },
  { label: 'Volunteering or helping', icon: '🤝' },
  { label: 'Exploring new places', icon: '🧭' },
]

interface LightsYouUpProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function LightsYouUp({ data, onChange, onNext }: LightsYouUpProps) {
  const toggle = (label: string) => {
    const arr = data.happy_activities.includes(label)
      ? data.happy_activities.filter(x => x !== label)
      : [...data.happy_activities, label]
    onChange({ happy_activities: arr })
  }

  const canProceed = data.happy_activities.length >= 3

  return (
    <>
      <h2 className={styles.heading}>What makes you feel most like yourself?</h2>
      <p className={styles.subheading}>Pick as many as you want</p>

      <div className={cardStyles.grid}>
        {ACTIVITIES.map(a => (
          <button
            key={a.label}
            type="button"
            className={`${cardStyles.card} ${data.happy_activities.includes(a.label) ? cardStyles.selected : ''}`}
            onClick={() => toggle(a.label)}
          >
            <span className={cardStyles.icon}>{a.icon}</span>
            <span className={cardStyles.label}>{a.label}</span>
            {data.happy_activities.includes(a.label) && <span className={cardStyles.check}>✓</span>}
          </button>
        ))}
      </div>

      {!canProceed && data.happy_activities.length > 0 && (
        <p className={styles.helper}>Pick at least 3 to continue</p>
      )}

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
