import { OnboardingData } from '../types'
import Chip from '../../ui/Chip'
import Button from '../../ui/Button'
import styles from './shared.module.css'

const STRESSORS = [
  'Work or career pressure',
  'Money or financial stress',
  'Relationship struggles',
  'Family dynamics',
  'Health concerns',
  'Loneliness or isolation',
  'Feeling stuck or unmotivated',
  'Grief or loss',
  'Parenting challenges',
  'School or academic pressure',
  'Uncertainty about the future',
  "I'm actually doing okay right now",
]

const OKAY = "I'm actually doing okay right now"

interface HeavyStuffProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function HeavyStuff({ data, onChange, onNext }: HeavyStuffProps) {
  const toggle = (s: string) => {
    if (s === OKAY) {
      onChange({ heavy_stressors: data.heavy_stressors.includes(OKAY) ? [] : [OKAY] })
      return
    }
    if (data.heavy_stressors.includes(s)) {
      onChange({ heavy_stressors: data.heavy_stressors.filter(x => x !== s) })
      return
    }
    const without = data.heavy_stressors.filter(x => x !== OKAY)
    if (without.length >= 3) return
    onChange({ heavy_stressors: [...without, s] })
  }

  const atMax = data.heavy_stressors.filter(x => x !== OKAY).length >= 3
  const canProceed = data.heavy_stressors.length >= 1

  return (
    <>
      <h2 className={styles.heading}>Right now, what feels heaviest?</h2>
      <p className={styles.subheading}>Pick up to 3</p>

      <div className={styles.chipGrid}>
        {STRESSORS.map(s => {
          const selected = data.heavy_stressors.includes(s)
          const dimmed = !selected && atMax && s !== OKAY
          return (
            <Chip key={s} label={s} selected={selected} dimmed={dimmed} onClick={() => toggle(s)} />
          )
        })}
      </div>

      {atMax && (
        <p className={styles.helper}>Tap one to deselect if you want to change</p>
      )}

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
