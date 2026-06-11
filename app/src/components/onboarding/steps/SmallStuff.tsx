import { OnboardingData } from '../types'
import Chip from '../../ui/Chip'
import SelectCard from '../../ui/SelectCard'
import Button from '../../ui/Button'
import styles from './shared.module.css'

const IRRITANTS = [
  'Not getting enough sleep',
  'Feeling rushed all the time',
  'Too much screen time',
  'Procrastinating then stressing',
  'People not listening',
  'Comparing myself to others',
  'Skipping meals or eating junk',
  'Saying yes when I mean no',
  'Mess or clutter around me',
  'Overthinking everything',
  'Not enough alone time',
  'Not enough social time',
  'The news or social media',
]

const COPING = [
  'I vent to someone',
  'I go quiet and internalize',
  'I try to fix it immediately',
  'I distract myself',
  'I get snappy (and then feel bad)',
  'I journal or reflect',
  "I honestly don't know",
]

interface SmallStuffProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function SmallStuff({ data, onChange, onNext }: SmallStuffProps) {
  const toggleIrritant = (i: string) => {
    const arr = data.daily_irritants.includes(i)
      ? data.daily_irritants.filter(x => x !== i)
      : [...data.daily_irritants, i]
    onChange({ daily_irritants: arr })
  }

  const canProceed = data.coping_style !== ''

  return (
    <>
      <h2 className={styles.heading}>And the little things that get under your skin?</h2>
      <p className={styles.subheading}>Tap the ones that resonate</p>

      <div className={styles.chipGrid}>
        {IRRITANTS.map(i => (
          <Chip key={i} label={i} selected={data.daily_irritants.includes(i)} onClick={() => toggleIrritant(i)} />
        ))}
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>When something bothers you, what do you usually do?</h2>
        <p className={styles.subheading}>Pick the most honest one</p>
        <div className={styles.cardStack}>
          {COPING.map(c => (
            <SelectCard key={c} label={c} selected={data.coping_style === c} onClick={() => onChange({ coping_style: c })} />
          ))}
        </div>
      </div>

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
