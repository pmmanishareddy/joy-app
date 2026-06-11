import { ReactNode } from 'react'
import { OnboardingData } from '../types'
import Button from '../../ui/Button'
import JarHeartsIcon from '../../ui/JarHeartsIcon'
import styles from './Disclaimer.module.css'
import sharedStyles from './shared.module.css'

interface DisclaimerProps {
  data: OnboardingData
  onChange: (patch: Partial<OnboardingData>) => void
  onSubmit: () => void
  loading: boolean
}

const EMOJI_ICONS: Record<string, string> = {
  bloom: '🌻', grow: '🌳', shine: '⭐', rest: '🌙',
  flow: '🌊', play: '⚽', transform: '🦋',
}

function MoodIconDisplay({ icon }: { icon: string }) {
  if (icon === 'love') return <JarHeartsIcon size={100} />
  return <>{EMOJI_ICONS[icon] || '🌻'}</>
}

export default function Disclaimer({ data, onChange, onSubmit, loading }: DisclaimerProps) {
  return (
    <div className={styles.page}>
      <div className={styles.iconDisplay}>
        <MoodIconDisplay icon={data.mood_icon} />
      </div>

      <h1 className={styles.title}>You're all set, {data.name}.</h1>

      <p className={styles.body}>
        Joy is a wellness companion, not a medical device.
        It doesn't diagnose, treat, or replace professional care.
        If you're ever in crisis, help is always one tap away.
      </p>

      <div className={styles.links}>
        <a href="tel:988" className={styles.crisisLink}>988 Lifeline</a>
        <span className={styles.linkDivider}>|</span>
        <a href="sms:741741" className={styles.crisisLink}>Crisis Text Line</a>
      </div>

      <label className={styles.checkbox}>
        <input
          type="checkbox"
          checked={data.disclaimer_accepted}
          onChange={e => onChange({ disclaimer_accepted: e.target.checked })}
        />
        <span className={styles.checkmark} />
        <span className={styles.checkLabel}>
          I understand Joy is a wellness tool and not a substitute for professional help
        </span>
      </label>

      <div className={sharedStyles.bottomBtn}>
        <Button variant="primary" fullWidth disabled={!data.disclaimer_accepted} loading={loading} onClick={onSubmit}>
          Start my first check-in
        </Button>
      </div>
    </div>
  )
}
