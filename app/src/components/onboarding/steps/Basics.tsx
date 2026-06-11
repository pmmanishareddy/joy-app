import { useEffect, useRef } from 'react'
import { OnboardingData } from '../types'
import InputField from '../../ui/InputField'
import Chip from '../../ui/Chip'
import Button from '../../ui/Button'
import styles from './shared.module.css'

const GENDERS = ['Female', 'Male', 'Non-binary', 'Prefer not to say']
const OCCUPATIONS = ['Student', 'Engineer', 'Teacher', 'Designer', 'Healthcare', 'Sales', 'Homemaker', 'Freelancer', 'Other']
const WORK_TIMINGS = ['9-5', 'Shift work', 'Flexible', 'Freelance', 'Not working']
const AGE_RANGES: { label: string; value: number }[] = [
  { label: '18-24', value: 21 },
  { label: '25-34', value: 30 },
  { label: '35-44', value: 40 },
  { label: '45-54', value: 50 },
  { label: '55-64', value: 60 },
  { label: '65+', value: 70 },
]

interface BasicsProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onNext: () => void
}

export default function Basics({ data, onChange, onNext }: BasicsProps) {
  const nameRef = useRef<HTMLInputElement>(null)
  useEffect(() => { nameRef.current?.focus() }, [])

  const handleNameChange = (value: string) => {
    const alpha = value.replace(/[^a-zA-Z\s]/g, '')
    onChange({ name: alpha })
  }

  const canProceed = data.name.trim() && data.age && data.occupation && data.work_timings

  return (
    <>
      <h2 className={styles.heading}>First, the basics.</h2>

      <div className={styles.section}>
        <InputField
          ref={nameRef}
          placeholder="Your first name"
          value={data.name}
          onChange={e => handleNameChange(e.target.value)}
          maxLength={30}
          autoComplete="given-name"
        />
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Age range</label>
        <div className={styles.chipGrid}>
          {AGE_RANGES.map(a => (
            <Chip key={a.label} label={a.label} selected={data.age === a.value} onClick={() => onChange({ age: a.value })} />
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Gender <span className={styles.optional}>(optional)</span></label>
        <div className={styles.chipGrid}>
          {GENDERS.map(g => (
            <Chip key={g} label={g} selected={data.gender === g} onClick={() => onChange({ gender: data.gender === g ? '' : g })} />
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <label className={styles.label}>What do you do?</label>
        <div className={styles.chipGrid}>
          {OCCUPATIONS.map(o => (
            <Chip
              key={o}
              label={o}
              selected={o === 'Other' ? data.occupation !== '' && !OCCUPATIONS.slice(0, -1).includes(data.occupation) : data.occupation === o}
              onClick={() => onChange({ occupation: o === 'Other' ? 'Other' : o })}
            />
          ))}
        </div>
        {data.occupation !== '' && !OCCUPATIONS.slice(0, -1).includes(data.occupation) && (
          <div style={{ marginTop: 8 }}>
            <InputField
              placeholder="What do you do?"
              value={data.occupation === 'Other' ? '' : data.occupation}
              onChange={e => onChange({ occupation: e.target.value || 'Other' })}
              maxLength={50}
            />
          </div>
        )}
      </div>

      <div className={styles.section}>
        <label className={styles.label}>Work timings</label>
        <div className={styles.chipGrid}>
          {WORK_TIMINGS.map(w => (
            <Chip key={w} label={w} selected={data.work_timings === w} onClick={() => onChange({ work_timings: w })} />
          ))}
        </div>
      </div>

      <div className={styles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!canProceed} onClick={onNext}>
          Next
        </Button>
      </div>
    </>
  )
}
