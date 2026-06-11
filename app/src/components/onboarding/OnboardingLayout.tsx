import { ReactNode } from 'react'
import ProgressBar from '../ui/ProgressBar'
import styles from './OnboardingLayout.module.css'

interface OnboardingLayoutProps {
  step: number
  totalSteps: number
  onBack?: () => void
  children: ReactNode
}

export default function OnboardingLayout({ step, totalSteps, onBack, children }: OnboardingLayoutProps) {
  return (
    <div className={styles.page}>
      <div className={styles.topBar}>
        {onBack && (
          <button type="button" className={styles.backBtn} onClick={onBack} aria-label="Go back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <div className={styles.progressWrapper}>
          <ProgressBar current={step} total={totalSteps} />
        </div>
      </div>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
}
