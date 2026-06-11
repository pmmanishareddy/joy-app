import { useState } from 'react'
import BottomSheet from '../ui/BottomSheet'
import Button from '../ui/Button'
import { FEELINGS, FEELING_COLORS, FEELING_NAMES } from '../../types/mood'
import type { Feeling } from '../../types/mood'
import styles from './FeelingSheet.module.css'

interface FeelingSheetProps {
  open: boolean
  onClose: () => void
  onSave: (feeling: Feeling, note: string) => void
}

export default function FeelingSheet({ open, onClose, onSave }: FeelingSheetProps) {
  const [selected, setSelected] = useState<Feeling | null>(null)
  const [note, setNote] = useState('')

  const handleSave = () => {
    if (!selected) return
    onSave(selected, note)
    setSelected(null)
    setNote('')
  }

  const handleClose = () => {
    onClose()
    setSelected(null)
    setNote('')
  }

  return (
    <BottomSheet open={open} onClose={handleClose}>
      <div className={styles.header}>
        <div className={styles.title}>How are you feeling?</div>
        <button className={styles.close} onClick={handleClose} aria-label="Close">&times;</button>
      </div>
      <div className={styles.feelingRow}>
        {FEELINGS.map(f => (
          <button
            key={f}
            type="button"
            className={`${styles.feelingCircle} ${selected === f ? styles.selected : ''}`}
            onClick={() => setSelected(f)}
          >
            <div
              className={styles.dot}
              style={{
                background: FEELING_COLORS[f],
                boxShadow: selected === f ? `0 0 16px 4px ${FEELING_COLORS[f]}44` : 'none',
              }}
            />
            <span className={styles.label}>{FEELING_NAMES[f]}</span>
          </button>
        ))}
      </div>
      <input
        className={styles.noteInput}
        type="text"
        placeholder="Anything you want to remember about today?"
        maxLength={140}
        value={note}
        onChange={e => setNote(e.target.value)}
      />
      <Button variant="primary" fullWidth disabled={!selected} onClick={handleSave}>
        Done
      </Button>
    </BottomSheet>
  )
}
