import { useEffect, useState } from 'react'
import styles from './MicroToast.module.css'

interface MicroToastProps {
  message: string | null
  onDone: () => void
}

export default function MicroToast({ message, onDone }: MicroToastProps) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!message) return
    setShow(true)
    const t = setTimeout(() => {
      setShow(false)
      setTimeout(onDone, 400)
    }, 2500)
    return () => clearTimeout(t)
  }, [message, onDone])

  if (!message) return null

  return (
    <div className={`${styles.toast} ${show ? styles.show : ''}`}>
      {message}
    </div>
  )
}
