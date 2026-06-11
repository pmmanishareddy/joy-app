import { useState } from 'react'
import styles from './DatePickerModal.module.css'

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December']
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

interface DatePickerModalProps {
  open: boolean
  onClose: () => void
  onPick: (date: string) => void
  selectedDate: string
  entryDates: string[]
}

export default function DatePickerModal({ open, onClose, onPick, selectedDate, entryDates }: DatePickerModalProps) {
  const sel = new Date(selectedDate + 'T00:00:00')
  const [month, setMonth] = useState(sel.getMonth())
  const [year, setYear] = useState(sel.getFullYear())

  if (!open) return null

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`

  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const prevDays = new Date(year, month, 0).getDate()

  const changeMonth = (delta: number) => {
    let m = month + delta
    let y = year
    if (m > 11) { m = 0; y++ }
    if (m < 0) { m = 11; y-- }
    setMonth(m)
    setYear(y)
  }

  const pick = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    onPick(dateStr)
  }

  const cells: { day: number; current: boolean }[] = []
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: prevDays - i, current: false })
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, current: true })
  }
  const remaining = (7 - (cells.length % 7)) % 7
  for (let i = 1; i <= remaining; i++) {
    cells.push({ day: i, current: false })
  }

  return (
    <div className={styles.overlay} onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className={styles.modal}>
        <div className={styles.calHeader}>
          <button className={styles.calArrow} onClick={() => changeMonth(-1)}>&#8249;</button>
          <span className={styles.calTitle}>{MONTHS[month]} {year}</span>
          <button className={styles.calArrow} onClick={() => changeMonth(1)}>&#8250;</button>
        </div>
        <div className={styles.daysHeader}>
          {DAYS.map(d => <span key={d} className={styles.dayLabel}>{d}</span>)}
        </div>
        <div className={styles.grid}>
          {cells.map((cell, i) => {
            if (!cell.current) {
              return <div key={i} className={`${styles.day} ${styles.otherMonth}`}>{cell.day}</div>
            }
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(cell.day).padStart(2, '0')}`
            const isToday = dateStr === todayStr
            const isSelected = dateStr === selectedDate
            const hasEntry = entryDates.includes(dateStr)
            return (
              <div
                key={i}
                className={`${styles.day} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''} ${hasEntry ? styles.hasEntry : ''}`}
                onClick={() => pick(cell.day)}
              >
                {cell.day}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
