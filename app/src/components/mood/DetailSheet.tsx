import { useState, useEffect } from 'react'
import BottomSheet from '../ui/BottomSheet'
import ConfirmDialog from '../ui/ConfirmDialog'
import { FEELINGS, FEELING_COLORS, FEELING_NAMES } from '../../types/mood'
import type { Feeling, MoodEntry } from '../../types/mood'
import styles from './DetailSheet.module.css'

interface DetailSheetProps {
  open: boolean
  onClose: () => void
  entry: MoodEntry | null
  onDelete?: (id: string) => void
  onUpdate?: (id: string, feeling: Feeling, note: string) => void
}

export default function DetailSheet({ open, onClose, entry, onDelete, onUpdate }: DetailSheetProps) {
  const [editing, setEditing] = useState(false)
  const [editFeeling, setEditFeeling] = useState<Feeling | null>(null)
  const [editNote, setEditNote] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(false)

  useEffect(() => {
    if (entry && open) {
      setEditFeeling(entry.feeling)
      setEditNote(entry.note || '')
      setEditing(false)
      setConfirmDelete(false)
    }
  }, [entry, open])

  if (!entry) return null

  const date = new Date(entry.date + 'T00:00:00')
  const formatted = date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  const handleClose = () => {
    setEditing(false)
    setConfirmDelete(false)
    onClose()
  }

  const handleSaveEdit = () => {
    if (onUpdate && editFeeling) {
      onUpdate(entry.id, editFeeling, editNote)
      setEditing(false)
    }
  }

  const handleDelete = () => {
    if (onDelete) {
      onDelete(entry.id)
      setConfirmDelete(false)
      onClose()
    }
  }

  return (
    <>
      <BottomSheet open={open} onClose={handleClose}>
        <div className={styles.header}>
          <div className={styles.date}>{formatted}</div>
          <button className={styles.closeBtn} onClick={handleClose} aria-label="Close">&times;</button>
        </div>

        {editing ? (
          <>
            <div className={styles.editLabel}>How were you feeling?</div>
            <div className={styles.feelingRow}>
              {FEELINGS.map(f => (
                <button
                  key={f}
                  type="button"
                  className={`${styles.feelingCircle} ${editFeeling === f ? styles.selected : ''}`}
                  onClick={() => setEditFeeling(f)}
                >
                  <div
                    className={styles.dot}
                    style={{
                      background: FEELING_COLORS[f],
                      boxShadow: editFeeling === f ? `0 0 16px 4px ${FEELING_COLORS[f]}44` : 'none',
                    }}
                  />
                  <span className={styles.feelingLabel}>{FEELING_NAMES[f]}</span>
                </button>
              ))}
            </div>
            <input
              className={styles.noteInput}
              type="text"
              placeholder="Anything you want to remember about today?"
              maxLength={140}
              value={editNote}
              onChange={e => setEditNote(e.target.value)}
            />
            <div className={styles.editActions}>
              <button className={styles.cancelBtn} onClick={() => setEditing(false)}>Cancel</button>
              <button className={styles.saveBtn} onClick={handleSaveEdit} disabled={!editFeeling}>Save</button>
            </div>
          </>
        ) : (
          <>
            <div className={styles.feeling}>
              <div
                className={styles.viewDot}
                style={{ background: FEELING_COLORS[entry.feeling] }}
              />
              <span className={styles.viewLabel}>{FEELING_NAMES[entry.feeling]}</span>
            </div>
            {entry.note && <div className={styles.note}>{entry.note}</div>}
            <div className={styles.actions}>
              {onUpdate && (
                <button className={styles.editBtn} onClick={() => setEditing(true)}>
                  Edit
                </button>
              )}
              {onDelete && (
                <button className={styles.deleteBtn} onClick={() => setConfirmDelete(true)}>
                  Delete
                </button>
              )}
            </div>
          </>
        )}
      </BottomSheet>

      <ConfirmDialog
        open={confirmDelete}
        icon="🌻"
        title="Delete this entry?"
        message="This mood entry will be removed from your garden. This can't be undone."
        confirmLabel="Delete"
        cancelLabel="Keep it"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(false)}
      />
    </>
  )
}
