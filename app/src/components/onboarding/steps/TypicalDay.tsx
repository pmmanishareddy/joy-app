import { OnboardingData } from '../types'
import Chip from '../../ui/Chip'
import Button from '../../ui/Button'
import styles from './shared.module.css'

const WAKE_TIMES = ['Before 6am', '6-8am', '8-10am', 'After 10am']
const WORK_PERIODS = ['Morning', 'Afternoon', 'Evening', 'Varies', "I don't currently"]
const WIND_DOWN = ['8pm', '9pm', '10pm', '11pm', 'After midnight']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

interface TypicalDayProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function TypicalDay({ data, onChange, onNext }: TypicalDayProps) {
  const toggleDay = (d: string) => {
    const days = data.work_days.includes(d)
      ? data.work_days.filter(x => x !== d)
      : [...data.work_days, d]
    onChange({ work_days: days })
  }

  const canProceed = data.wake_time_range && data.work_period && data.wind_down_time && data.work_days.length > 0

  return (
    <>
      <h2 className={styles.heading}>What does a typical day look like?</h2>

      <div className={styles.section}>
        <label className={styles.label}>I wake up around...</label>
        <div className={styles.chipGrid}>
          {WAKE_TIMES.map(t => (
            <Chip key={t} label={t} selected={data.wake_time_range === t} onClick={() => onChange({ wake_time_range: t })} />
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>I work or study...</label>
        <div className={styles.chipGrid}>
          {WORK_PERIODS.map(p => (
            <Chip key={p} label={p} selected={data.work_period === p} onClick={() => onChange({ work_period: p })} />
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>I wind down around...</label>
        <div className={styles.chipGrid}>
          {WIND_DOWN.map(t => (
            <Chip key={t} label={t} selected={data.wind_down_time === t} onClick={() => onChange({ wind_down_time: t })} />
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>My work/study days</label>
        <div className={styles.chipGrid}>
          {DAYS.map(d => (
            <Chip key={d} label={d} selected={data.work_days.includes(d)} onClick={() => toggleDay(d)} />
          ))}
        </div>
      </div>

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
