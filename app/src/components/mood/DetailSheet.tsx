import BottomSheet from '../ui/BottomSheet'
import Button from '../ui/Button'
import { FEELING_COLORS, FEELING_NAMES } from '../../types/mood'
import type { MoodEntry } from '../../types/mood'
import styles from './DetailSheet.module.css'

interface DetailSheetProps {
  open: boolean
  onClose: () => void
  entry: MoodEntry | null
}

export default function DetailSheet({ open, onClose, entry }: DetailSheetProps) {
  if (!entry) return null

  const date = new Date(entry.date + 'T00:00:00')
  const formatted = date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })

  return (
    <BottomSheet open={open} onClose={onClose}>
      <div className={styles.date}>{formatted}</div>
      <div className={styles.feeling}>
        <div
          className={styles.dot}
          style={{ background: FEELING_COLORS[entry.feeling] }}
        />
        <span className={styles.feelingLabel}>{FEELING_NAMES[entry.feeling]}</span>
      </div>
      {entry.note && <div className={styles.note}>{entry.note}</div>}
      <Button variant="secondary" fullWidth onClick={onClose}>
        Close
      </Button>
    </BottomSheet>
  )
}
