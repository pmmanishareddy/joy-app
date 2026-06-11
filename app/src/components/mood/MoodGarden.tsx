import SunflowerSVG from './SunflowerSVG'
import type { MoodEntry } from '../../types/mood'
import styles from './MoodGarden.module.css'

interface MoodGardenProps {
  moodMap: Record<number, MoodEntry>
  streakCount: number
  onPetalClick: (day: number) => void
  onLogMood: () => void
}

export default function MoodGarden({ moodMap, streakCount, onPetalClick, onLogMood }: MoodGardenProps) {
  const now = new Date()
  const today = now.getDate()
  const monthName = now.toLocaleDateString('en-US', { month: 'long' })
  const year = now.getFullYear()
  const todayLogged = !!moodMap[today]

  let streakText = ''
  if (streakCount > 0) {
    streakText = `Day ${streakCount}`
    if (streakCount >= 30) streakText += ' — full month!'
    else if (streakCount >= 14) streakText += ' — two weeks strong'
    else if (streakCount >= 7) streakText += ' — one week!'
  }

  return (
    <div className={styles.container}>
      <div className={styles.icon}>
        <SunflowerSVG moodMap={moodMap} onPetalClick={onPetalClick} />
      </div>
      <div className={styles.monthLabel}>{monthName} {year}</div>
      {streakCount > 0 && (
        <div className={`${styles.streak} ${streakCount >= 7 ? styles.milestone : ''}`}>
          🔥 {streakText}
        </div>
      )}
      {!todayLogged && (
        <button className={styles.logMoodBtn} onClick={onLogMood}>
          Log today's mood
        </button>
      )}
    </div>
  )
}
