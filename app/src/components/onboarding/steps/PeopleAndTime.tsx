import { OnboardingData } from '../types'
import SelectCard from '../../ui/SelectCard'
import InputField from '../../ui/InputField'
import Button from '../../ui/Button'
import styles from './shared.module.css'

const PEOPLE = [
  { label: 'A close friend or two', icon: '👫' },
  { label: 'My partner or spouse', icon: '💑' },
  { label: 'My family', icon: '👨‍👩‍👧' },
  { label: 'My pet(s)', icon: '🐕' },
  { label: 'Honestly, myself', icon: '🧘' },
  { label: 'A mix — depends on the day', icon: '🔄' },
]

const TIMES = [
  { label: 'Early morning', subtitle: 'Before the world wakes up', icon: '🌅' },
  { label: 'Daytime', subtitle: "When I'm in my groove", icon: '☀️' },
  { label: 'Evening', subtitle: 'When I can finally relax', icon: '🌇' },
  { label: 'Late night', subtitle: "When it's quiet and mine", icon: '🌙' },
]

interface PeopleAndTimeProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function PeopleAndTime({ data, onChange, onNext }: PeopleAndTimeProps) {
  const canProceed = data.people_comfort && data.favorite_time_of_day

  return (
    <>
      <h2 className={styles.heading}>Who do you feel most yourself around?</h2>

      <div className={styles.cardStack}>
        {PEOPLE.map(p => (
          <SelectCard
            key={p.label}
            label={p.label}
            icon={p.icon}
            selected={data.people_comfort === p.label}
            onClick={() => onChange({ people_comfort: p.label })}
          />
        ))}
      </div>

      <div className={styles.section}>
        <h2 className={styles.heading}>When's your favorite part of the day?</h2>
        <div className={styles.cardStack}>
          {TIMES.map(t => (
            <SelectCard
              key={t.label}
              label={t.label}
              subtitle={t.subtitle}
              icon={t.icon}
              selected={data.favorite_time_of_day === t.label}
              onClick={() => onChange({ favorite_time_of_day: t.label })}
            />
          ))}
        </div>
      </div>

      {data.favorite_time_of_day && (
        <div className={styles.section}>
          <InputField
            placeholder="What makes that time special? (optional)"
            value={data.favorite_time_reason}
            onChange={e => onChange({ favorite_time_reason: e.target.value })}
            maxLength={100}
          />
        </div>
      )}

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>Next</Button>
      </div>
    </>
  )
}
