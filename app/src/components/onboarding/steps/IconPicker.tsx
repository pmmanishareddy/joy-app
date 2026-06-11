import { ReactNode } from 'react'
import { OnboardingData } from '../types'
import Button from '../../ui/Button'
import JarHeartsIcon from '../../ui/JarHeartsIcon'
import styles from './shared.module.css'
import iconStyles from './IconPicker.module.css'

const ICONS: { id: string; label: string; icon: ReactNode }[] = [
  { id: 'bloom', label: 'Bloom', icon: <span className={iconStyles.emoji}>🌻</span> },
  { id: 'grow', label: 'Grow', icon: <span className={iconStyles.emoji}>🌳</span> },
  { id: 'transform', label: 'Transform', icon: <span className={iconStyles.emoji}>🦋</span> },
  { id: 'love', label: 'Love', icon: <JarHeartsIcon size={56} /> },
]

interface IconPickerProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function IconPicker({ data, onChange, onNext }: IconPickerProps) {
  return (
    <>
      <h2 className={styles.heading}>Pick a mood icon that feels like you.</h2>
      <p className={styles.subheading}>
        This will be your companion in daily check-ins. Each day you check in, one section fills with color.
      </p>

      <div className={iconStyles.grid}>
        {ICONS.map(ic => (
          <button
            key={ic.id}
            type="button"
            className={`${iconStyles.cell} ${data.mood_icon === ic.id ? iconStyles.selected : ''}`}
            onClick={() => onChange({ mood_icon: ic.id })}
          >
            {ic.icon}
            <span className={iconStyles.label}>{ic.label}</span>
          </button>
        ))}
      </div>

      {data.mood_icon && (
        <p className={styles.helper} style={{ textAlign: 'center', marginTop: 16 }}>
          Each day you log a feeling, one section fills with its color. By month's end, you'll see your emotional story.
        </p>
      )}

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!data.mood_icon} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
