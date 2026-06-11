import Button from '../../ui/Button'
import styles from './shared.module.css'

interface TransitionProps {
  onNext: () => void
}

export default function Transition({ onNext }: TransitionProps) {
  return (
    <div className={styles.transitionPage}>
      <h1 className={styles.transitionTitle}>Now for the real stuff.</h1>
      <p className={styles.transitionSubtitle}>
        No judgment here — everyone has things that weigh on them.
        Understanding yours helps Joy show up for you the right way.
      </p>
      <Button variant="secondary" onClick={onNext}>Continue</Button>
    </div>
  )
}
