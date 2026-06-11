import { useRef, useEffect, useCallback } from 'react'
import styles from './ScrollPicker.module.css'

interface ScrollPickerProps {
  values: number[]
  value: number
  onChange: (v: number) => void
  label?: string
}

const ITEM_HEIGHT = 40

export default function ScrollPicker({ values, value, onChange, label }: ScrollPickerProps) {
  const listRef = useRef<HTMLDivElement>(null)
  const isScrolling = useRef(false)

  const scrollToValue = useCallback((v: number, smooth = true) => {
    const idx = values.indexOf(v)
    if (idx === -1 || !listRef.current) return
    listRef.current.scrollTo({
      top: idx * ITEM_HEIGHT,
      behavior: smooth ? 'smooth' : 'instant',
    })
  }, [values])

  useEffect(() => {
    scrollToValue(value, false)
  }, [scrollToValue, value])

  const handleScroll = () => {
    if (!listRef.current) return
    if (isScrolling.current) return
    const idx = Math.round(listRef.current.scrollTop / ITEM_HEIGHT)
    const clamped = Math.max(0, Math.min(idx, values.length - 1))
    if (values[clamped] !== value) {
      onChange(values[clamped])
    }
  }

  const handleScrollEnd = () => {
    if (!listRef.current) return
    const idx = Math.round(listRef.current.scrollTop / ITEM_HEIGHT)
    const clamped = Math.max(0, Math.min(idx, values.length - 1))
    isScrolling.current = true
    listRef.current.scrollTo({
      top: clamped * ITEM_HEIGHT,
      behavior: 'smooth',
    })
    setTimeout(() => { isScrolling.current = false }, 200)
    onChange(values[clamped])
  }

  return (
    <div className={styles.wrapper}>
      {label && <span className={styles.label}>{label}</span>}
      <div className={styles.viewport}>
        <div className={styles.highlight} />
        <div
          ref={listRef}
          className={styles.list}
          onScroll={handleScroll}
          onTouchEnd={handleScrollEnd}
          onMouseUp={handleScrollEnd}
        >
          <div style={{ height: ITEM_HEIGHT * 2 }} />
          {values.map(v => (
            <div
              key={v}
              className={`${styles.item} ${v === value ? styles.active : ''}`}
              style={{ height: ITEM_HEIGHT }}
            >
              {v}
            </div>
          ))}
          <div style={{ height: ITEM_HEIGHT * 2 }} />
        </div>
      </div>
    </div>
  )
}
