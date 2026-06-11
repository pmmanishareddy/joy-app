import { useMemo } from 'react'
import styles from './HomeBackground.module.css'

function getTimeOfDay() {
  const h = new Date().getHours()
  if (h >= 5 && h < 12) return 'morning'
  if (h >= 12 && h < 17) return 'afternoon'
  if (h >= 17 && h < 21) return 'evening'
  return 'night'
}

export default function HomeBackground() {
  const tod = getTimeOfDay()

  const particles = useMemo(() => {
    const items: { size: number; left: string; bottom: string; color: string; dur: string; delay: string; drift: string }[] = []
    const colors = ['rgba(200,180,230,0.5)', 'rgba(180,160,220,0.4)', 'rgba(220,200,240,0.3)', 'rgba(160,140,200,0.35)']
    for (let i = 0; i < 20; i++) {
      items.push({
        size: 2 + Math.random() * 3,
        left: `${Math.random() * 100}%`,
        bottom: `${-10 + Math.random() * 30}%`,
        color: colors[i % colors.length],
        dur: `${12 + Math.random() * 18}s`,
        delay: `${Math.random() * 15}s`,
        drift: `${(Math.random() - 0.5) * 80}px`,
      })
    }
    return items
  }, [])

  const shimmers = useMemo(() => {
    const items: { left: string; top: string; color: string; dur: string; delay: string }[] = []
    for (let i = 0; i < 10; i++) {
      items.push({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        color: `rgba(200,180,240,${0.3 + Math.random() * 0.4})`,
        dur: `${3 + Math.random() * 4}s`,
        delay: `${Math.random() * 5}s`,
      })
    }
    return items
  }, [])

  return (
    <div className={`${styles.bg} ${styles[tod]}`}>
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />
      <div className={`${styles.orb} ${styles.orb4}`} />
      <div className={`${styles.orb} ${styles.orb5}`} />
      <div className={`${styles.orb} ${styles.orb6}`} />
      <div className={styles.grain} />
      <div className={styles.particles}>
        {particles.map((p, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{
              width: p.size,
              height: p.size,
              left: p.left,
              bottom: p.bottom,
              background: p.color,
              animationDuration: p.dur,
              animationDelay: p.delay,
              '--drift': p.drift,
            } as React.CSSProperties}
          />
        ))}
        {shimmers.map((s, i) => (
          <div
            key={`s${i}`}
            className={styles.shimmer}
            style={{
              left: s.left,
              top: s.top,
              background: s.color,
              animationDuration: s.dur,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>
    </div>
  )
}
