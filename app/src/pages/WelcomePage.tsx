import { useNavigate } from 'react-router-dom'
import HomeBackground from '../components/home/HomeBackground'
import OrchidLogo from '../components/ui/OrchidLogo'
import BotanicalFooter from '../components/oneThing/BotanicalFooter'
import styles from './WelcomePage.module.css'

interface WelcomePageProps {
  onComplete?: () => void
}

export default function WelcomePage({ onComplete }: WelcomePageProps) {
  const navigate = useNavigate()

  const handleBegin = () => {
    localStorage.setItem('joy_welcome_seen', '1')
    if (onComplete) onComplete()
    else navigate('/')
  }

  const handleSkip = () => {
    localStorage.setItem('joy_welcome_seen', '1')
    if (onComplete) onComplete()
    else navigate('/')
  }

  return (
    <div className={styles.page}>
      <HomeBackground />
      <div className={styles.content}>
        <button className={styles.skip} onClick={handleSkip}>Skip</button>

        <div className={styles.logoArea}>
          <OrchidLogo size={72} />
          <h1 className={styles.appName}>Joy</h1>
        </div>

        <div className={styles.lines}>
          <p className={styles.line} style={{ animationDelay: '200ms' }}>
            I'm Joy. Think of me as a quiet companion —<br />
            one who pays attention.
          </p>

          <p className={styles.line} style={{ animationDelay: '600ms' }}>
            I notice your <span className={styles.accent}>moods</span>.
            I hold your <span className={styles.accent}>thoughts</span>.
            I remember what makes you <span className={styles.accent}>smile</span>.
          </p>

          <p className={styles.line} style={{ animationDelay: '1000ms' }}>
            The more you share — a feeling logged, a journal entry,
            a happy moment captured — the closer I get to understanding
            what truly lifts <em>you</em> up.
          </p>

          <p className={styles.line} style={{ animationDelay: '1400ms' }}>
            Over time, I'll learn your patterns. Your rhythms.
            Your story. And I'll gently suggest the
            <span className={styles.accent}> one thing</span> that
            might make today a little better.
          </p>

          <p className={styles.line} style={{ animationDelay: '1800ms' }}>
            No scores. No judgment. Just a friend
            who grows wiser with every day you show up.
          </p>
        </div>

        <div className={styles.cta} style={{ animationDelay: '2200ms' }}>
          <button className={styles.beginBtn} onClick={handleBegin}>
            I'm ready
          </button>
        </div>

        <div className={styles.footer}>
          <BotanicalFooter visible showAffirmation={false} />
        </div>
      </div>
    </div>
  )
}
