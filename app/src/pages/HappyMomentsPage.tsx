import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useHappyMoments } from '../hooks/useHappyMoments'
import HomeBackground from '../components/home/HomeBackground'
import OrchidLogo from '../components/ui/OrchidLogo'
import ConfirmDialog from '../components/ui/ConfirmDialog'
import BotanicalFooter from '../components/oneThing/BotanicalFooter'
import styles from './HappyMomentsPage.module.css'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

function formatDateLabel(dateStr: string, todayStr: string): string {
  const d = new Date(dateStr)
  const dStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  if (dStr === todayStr) return 'Today'
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`
  if (dStr === yStr) return 'Yesterday'
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`
}

function formatTime(dateStr: string): string {
  const d = new Date(dateStr)
  const h = d.getHours()
  const m = String(d.getMinutes()).padStart(2, '0')
  const ampm = h >= 12 ? 'PM' : 'AM'
  return `${h % 12 || 12}:${m} ${ampm}`
}

export default function HappyMomentsPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { moments, loading, addMoment, deleteMoment } = useHappyMoments(user?.id)
  const [editorOpen, setEditorOpen] = useState(false)
  const [text, setText] = useState('')
  const [saving, setSaving] = useState(false)
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const todayStr = (() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  })()

  useEffect(() => {
    if (editorOpen && textareaRef.current) {
      textareaRef.current.focus()
    }
  }, [editorOpen])

  const handleSave = async () => {
    if (!text.trim() || saving) return
    setSaving(true)
    await addMoment(text)
    setText('')
    setSaving(false)
    setEditorOpen(false)
  }

  const handleClose = () => {
    setText('')
    setEditorOpen(false)
  }

  return (
    <div className={styles.page}>
      <HomeBackground />
      <div className={styles.content}>
        <div className={styles.header}>
          <button className={styles.back} onClick={() => navigate('/')}>&#8592;</button>
          <span className={styles.title}>Happy Moments</span>
          <div className={styles.headerSpacer} />
          <OrchidLogo size={36} />
        </div>

        {loading ? (
          <div className={styles.empty}>
            <div className={styles.emptyText}>Loading...</div>
          </div>
        ) : moments.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>💛</div>
            <div className={styles.emptyTitle}>No happy moments yet</div>
            <div className={styles.emptyText}>
              Start collecting the little things that made you smile. They add up.
            </div>
          </div>
        ) : (
          <div className={styles.list}>
            {moments.map(m => (
              <div key={m.id} className={styles.momentCard}>
                <span className={styles.momentIcon}>💛</span>
                <span className={styles.momentText}>{m.moment}</span>
                <div className={styles.momentMeta}>
                  <span className={styles.momentDate}>{formatDateLabel(m.created_at, todayStr)}</span>
                  <span className={styles.momentTime}>{formatTime(m.created_at)}</span>
                </div>
                <button className={styles.momentDelete} onClick={() => setDeleteId(m.id)}>×</button>
              </div>
            ))}
          </div>
        )}

        <BotanicalFooter visible={!loading} showAffirmation={false} />

        <div className={styles.fabWrap}>
          <button className={styles.fab} onClick={() => setEditorOpen(true)}>
            + Log what made you happy
          </button>
        </div>
      </div>

      {editorOpen && (
        <div className={styles.editorOverlay} onClick={handleClose}>
          <div className={styles.editorCard} onClick={e => e.stopPropagation()}>
            <div className={styles.editorLabel}>What made you happy?</div>
            <textarea
              ref={textareaRef}
              className={styles.editorTextarea}
              value={text}
              onChange={e => setText(e.target.value)}
              placeholder="A warm cup of coffee, a kind word from a stranger..."
              maxLength={300}
            />
            <div className={styles.editorActions}>
              <button className={styles.editorClose} onClick={handleClose}>Close</button>
              <button
                className={styles.editorSave}
                onClick={handleSave}
                disabled={!text.trim() || saving}
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={!!deleteId}
        icon="🌻"
        title="Delete this entry?"
        message="This mood entry will be removed from your garden. This can't be undone."
        confirmLabel="Delete"
        cancelLabel="Keep it"
        onConfirm={() => {
          if (deleteId) {
            deleteMoment(deleteId)
            setDeleteId(null)
          }
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
