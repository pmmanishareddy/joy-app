import { OnboardingData } from '../types'
import Chip from '../../ui/Chip'
import Button from '../../ui/Button'
import styles from './shared.module.css'

const RHYTHMS = [
  { label: 'Morning routine', icon: '🌅' },
  { label: 'Cooking meals', icon: '🍳' },
  { label: 'Exercise or movement', icon: '👟' },
  { label: 'Time with family', icon: '🏠' },
  { label: 'Catching up with friends', icon: '💬' },
  { label: 'Commuting', icon: '🚗' },
  { label: 'Creative time', icon: '🎨' },
  { label: 'Alone time', icon: '🎧' },
  { label: 'Meditation or prayer', icon: '🧘' },
  { label: 'Late-night scrolling', icon: '📱' },
]

const EXERCISE_FREQ = ['Most days', 'A few times a week', 'When I remember to']

interface RhythmsProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function Rhythms({ data, onChange, onNext }: RhythmsProps) {
  const toggle = (label: string) => {
    const arr = data.regular_rhythms.includes(label)
      ? data.regular_rhythms.filter(x => x !== label)
      : [...data.regular_rhythms, label]
    onChange({ regular_rhythms: arr })
  }

  const showExercise = data.regular_rhythms.includes('Exercise or movement')
  const canProceed = data.regular_rhythms.length >= 2

  return (
    <>
      <h2 className={styles.heading}>Which of these are part of your regular rhythm?</h2>
      <p className={styles.subheading}>Tap all that apply</p>

      <div className={styles.chipGrid}>
        {RHYTHMS.map(r => (
          <Chip key={r.label} label={r.label} icon={r.icon} selected={data.regular_rhythms.includes(r.label)} onClick={() => toggle(r.label)} />
        ))}
      </div>

      {showExercise && (
        <div className={styles.section}>
          <label className={styles.label}>How often?</label>
          <div className={styles.chipGrid}>
            {EXERCISE_FREQ.map(f => (
              <Chip key={f} label={f} selected={data.exercise_frequency === f} onClick={() => onChange({ exercise_frequency: f })} />
            ))}
          </div>
        </div>
      )}

      {!canProceed && data.regular_rhythms.length > 0 && (
        <p className={styles.helper}>Pick at least 2 to continue</p>
      )}

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
