import { useState, useCallback, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useJournal } from '../hooks/useJournal'
import HomeBackground from '../components/home/HomeBackground'
import OrchidLogo from '../components/ui/OrchidLogo'
import JournalEditor from '../components/journal/JournalEditor'
import DatePickerModal from '../components/journal/DatePickerModal'
import type { JournalEntry } from '../types/journal'
import styles from './JournalPage.module.css'

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export default function JournalPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const {
    entries,
    weekLabel,
    loading,
    saving,
    fetchWeek,
    getEntry,
    autoSave,
    flushSave,
    changeWeek,
    jumpToDate,
    deleteEntry: deleteJournalEntry,
  } = useJournal(user?.id)

  const [searchParams, setSearchParams] = useSearchParams()
  const [editorOpen, setEditorOpen] = useState(false)
  const [editorDate, setEditorDate] = useState('')
  const [editorEntry, setEditorEntry] = useState<JournalEntry | null>(null)
  const [datePickerOpen, setDatePickerOpen] = useState(false)
  const [datePickerContext, setDatePickerContext] = useState<'list' | 'editor'>('list')
  const [prefillText, setPrefillText] = useState<string | null>(null)

  const todayStr = (() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  })()

  const openEditor = useCallback(async (date: string) => {
    setEditorDate(date)
    const entry = await getEntry(date)
    setEditorEntry(entry)
    setEditorOpen(true)
  }, [getEntry])

  const closeEditor = useCallback(async () => {
    setEditorOpen(false)
    setEditorEntry(null)
    setPrefillText(null)
    await fetchWeek()
  }, [fetchWeek])

  const handleDatePick = useCallback((date: string) => {
    setDatePickerOpen(false)
    if (datePickerContext === 'list') {
      jumpToDate(date)
    } else {
      setEditorDate(date)
      getEntry(date).then(e => setEditorEntry(e))
    }
  }, [datePickerContext, jumpToDate, getEntry])

  const openListDatePicker = () => {
    setDatePickerContext('list')
    setDatePickerOpen(true)
  }

  const openEditorDatePicker = () => {
    setDatePickerContext('editor')
    setDatePickerOpen(true)
  }

  useEffect(() => {
    const prompt = searchParams.get('prompt')
    if (prompt && !editorOpen) {
      setPrefillText(prompt)
      setSearchParams({}, { replace: true })
      openEditor(todayStr)
    }
  }, [searchParams, editorOpen, openEditor, todayStr, setSearchParams])

  const entryDates = entries.map(e => e.date)

  if (editorOpen) {
    return (
      <>
        <JournalEditor
          date={editorDate}
          entry={editorEntry}
          saving={saving}
          onBack={closeEditor}
          onDateClick={openEditorDatePicker}
          autoSave={autoSave}
          flushSave={flushSave}
          prefillText={prefillText}
          onDelete={deleteJournalEntry}
        />
        <DatePickerModal
          open={datePickerOpen}
          onClose={() => setDatePickerOpen(false)}
          onPick={handleDatePick}
          selectedDate={editorDate}
          entryDates={entryDates}
        />
      </>
    )
  }

  return (
    <div className={styles.page}>
      <HomeBackground />
      <div className={styles.content}>
        <div className={styles.header}>
          <button className={styles.back} onClick={() => navigate('/')}>&#8592;</button>
          <span className={styles.title}>Journal</span>
          <div className={styles.headerSpacer} />
          <OrchidLogo size={36} />
        </div>

        <div className={styles.weekSelector}>
          <button className={styles.weekArrow} onClick={() => changeWeek(-1)}>&#8249;</button>
          <span className={styles.weekLabel} onClick={openListDatePicker}>{weekLabel}</span>
          <button className={styles.weekArrow} onClick={() => changeWeek(1)}>&#8250;</button>
          <button className={styles.calBtn} onClick={openListDatePicker}>📅</button>
        </div>

        <div className={styles.entries}>
          {loading ? (
            <div className={styles.empty}>
              <p className={styles.emptySubtext}>Loading...</p>
            </div>
          ) : entries.length === 0 ? (
            <div className={styles.empty}>
              <h3 className={styles.emptyTitle}>No entries this week.</h3>
              <p className={styles.emptySubtext}>Your story starts whenever you're ready.</p>
            </div>
          ) : (
            entries.map(entry => {
              const d = new Date(entry.date + 'T00:00:00')
              const isToday = entry.date === todayStr
              return (
                <div
                  key={entry.id}
                  className={`${styles.entryCard} ${isToday ? styles.entryToday : ''}`}
                  onClick={() => openEditor(entry.date)}
                >
                  <div className={styles.dayCol}>
                    <span className={styles.dayName}>{DAYS_SHORT[d.getDay()]}</span>
                    <span className={`${styles.dayNum} ${isToday ? styles.dayNumToday : ''}`}>{d.getDate()}</span>
                  </div>
                  <div className={styles.divider} />
                  <div className={styles.entryBody}>
                    <div className={styles.entryWord}>{entry.word_of_day}</div>
                    <div className={styles.entryPreview}>{entry.plain_text}</div>
                  </div>
                  {entry.has_stickers && <span className={styles.stickerDot}>✨</span>}
                </div>
              )
            })
          )}
        </div>

        <div className={styles.fabWrap}>
          <button className={styles.fab} onClick={() => openEditor(todayStr)}>+</button>
        </div>
      </div>

      <DatePickerModal
        open={datePickerOpen}
        onClose={() => setDatePickerOpen(false)}
        onPick={handleDatePick}
        selectedDate={todayStr}
        entryDates={entryDates}
      />
    </div>
  )
}
