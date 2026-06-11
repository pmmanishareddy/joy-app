import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useProfile } from '../hooks/useProfile'
import { useMoodEntries } from '../hooks/useMoodEntries'
import { useOneThing } from '../hooks/useOneThing'
import HomeBackground from '../components/home/HomeBackground'
import MoodGarden from '../components/mood/MoodGarden'
import FeelingSheet from '../components/mood/FeelingSheet'
import DetailSheet from '../components/mood/DetailSheet'
import FeatureCards from '../components/home/FeatureCards'
import MicroToast from '../components/ui/MicroToast'
import OrchidLogo from '../components/ui/OrchidLogo'
import type { Feeling } from '../types/mood'
import styles from './HomePage.module.css'

const TOAST_MESSAGES = [
  'Noted. You showed up today.',
  'Logged. One step at a time.',
  'Saved. You are building a picture.',
  'Captured. This moment matters.',
  'Tracked. Consistency is care.',
]

export default function HomePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { profile } = useProfile(user?.id)
  const { moodMap, streakCount, saveEntry, deleteEntry: deleteMoodEntry, updateEntry: updateMoodEntry } = useMoodEntries(user?.id)
  const { todayEntry: oneThingEntry, completedCount: oneThingCompleted } = useOneThing(user?.id)

  const [feelingOpen, setFeelingOpen] = useState(false)
  const [detailOpen, setDetailOpen] = useState(false)
  const [selectedDay, setSelectedDay] = useState<number | null>(null)
  const [toast, setToast] = useState<string | null>(null)

  const today = new Date().getDate()

  const handlePetalClick = (day: number) => {
    if (day > today) return
    if (moodMap[day]) {
      setSelectedDay(day)
      setDetailOpen(true)
    } else {
      setSelectedDay(day)
      setFeelingOpen(true)
    }
  }

  const handleSave = async (feeling: Feeling, note: string) => {
    const now = new Date()
    const day = selectedDay ?? today
    const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    await saveEntry(date, feeling, note)
    setFeelingOpen(false)
    setToast(TOAST_MESSAGES[Math.floor(Math.random() * TOAST_MESSAGES.length)])
  }

  const clearToast = useCallback(() => setToast(null), [])

  return (
    <div className={styles.page}>
      <HomeBackground />
      <div className={styles.content}>
        <div className={styles.spacer} />
        <div className={styles.topRow}>
          <div className={styles.greeting}>
            <h2>
              I'm here, <span className={styles.name}>{profile?.name || 'friend'}</span> <OrchidLogo size={28} />
            </h2>
          </div>
          <button className={styles.settingsBtn} onClick={() => navigate('/settings')}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
          </button>
        </div>
        <MoodGarden
          moodMap={moodMap}
          streakCount={streakCount}
          onPetalClick={handlePetalClick}
          onLogMood={() => { setSelectedDay(today); setFeelingOpen(true) }}
        />
        <FeatureCards oneThingEntry={oneThingEntry} oneThingCompleted={oneThingCompleted} />
      </div>
      <FeelingSheet
        open={feelingOpen}
        onClose={() => setFeelingOpen(false)}
        onSave={handleSave}
      />
      <DetailSheet
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        entry={selectedDay ? moodMap[selectedDay] ?? null : null}
        onDelete={deleteMoodEntry}
        onUpdate={updateMoodEntry}
      />
      <MicroToast message={toast} onDone={clearToast} />
    </div>
  )
}
