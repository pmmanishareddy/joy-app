import OrchidLogo from '../../ui/OrchidLogo'
import Button from '../../ui/Button'
import styles from './Welcome.module.css'

interface WelcomeProps {
  onNext: () => void
}

export default function Welcome({ onNext }: WelcomeProps) {
  return (
    <div className={styles.page}>
      <div className={styles.center}>
        <OrchidLogo size={120} />
        <h1 className={styles.title}>Hi there. Welcome to Joy.</h1>
        <p className={styles.subtitle}>
          We'd love to learn a little about you so we can make this feel like yours.
          This takes about 4 minutes — and every answer helps us personalize your experience.
        </p>
      </div>
      <div className={styles.bottom}>
        <Button variant="primary" fullWidth onClick={onNext}>
          Let's go
        </Button>
      </div>
    </div>
  )
}
