import { ReactNode, useEffect, useState } from 'react'
import styles from './BottomSheet.module.css'

interface BottomSheetProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export default function BottomSheet({ open, onClose, children }: BottomSheetProps) {
  const [visible, setVisible] = useState(false)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (open) {
      setVisible(true)
      requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    } else {
      setAnimate(false)
      const t = setTimeout(() => setVisible(false), 400)
      return () => clearTimeout(t)
    }
  }, [open])

  if (!visible) return null

  return (
    <>
      <div
        className={`${styles.backdrop} ${animate ? styles.show : ''}`}
        onClick={onClose}
      />
      <div className={`${styles.sheet} ${animate ? styles.open : ''}`}>
        <div className={styles.handle} />
        {children}
      </div>
    </>
  )
}
