import { useNavigate } from 'react-router-dom'
import type { OneThingEntry } from '../../types/oneThing'
import styles from './FeatureCards.module.css'

const CARDS = [
  { icon: '✨', title: 'One Thing', desc: 'The one thing to do right now', path: '/one-thing' },
  { icon: '📝', title: 'Journal', desc: 'Write about your day', path: '/journal' },
  { icon: '🪷', title: 'Breathe', desc: 'Calm your mind', path: '/breathe' },
  { icon: '💛', title: 'Happy Moments', desc: 'What made you smile?', path: '/happy-moments' },
]

interface FeatureCardsProps {
  oneThingEntry?: OneThingEntry | null
  oneThingCompleted?: number
}

export default function FeatureCards({ oneThingEntry, oneThingCompleted = 0 }: FeatureCardsProps) {
  const navigate = useNavigate()

  const getOneThingDesc = () => {
    if (oneThingCompleted > 0 && !oneThingEntry) return 'Done for today'
    if (!oneThingEntry) return 'The one thing to do right now'
    if (oneThingEntry.status === 'completed') return 'Done for today'
    const text = oneThingEntry.suggestion
    return text.length > 50 ? text.slice(0, 50) + '...' : text
  }

  const getOneThingIcon = () => {
    if (oneThingCompleted > 0 && !oneThingEntry) return '✅'
    if (oneThingEntry?.status === 'completed') return '✅'
    if (oneThingEntry?.status === 'active') return '🎯'
    return '✨'
  }

  return (
    <div className={styles.grid}>
      {CARDS.map(c => {
        const isOneThing = c.title === 'One Thing'
        const icon = isOneThing ? getOneThingIcon() : c.icon
        const desc = isOneThing ? getOneThingDesc() : c.desc
        const isActive = isOneThing && oneThingEntry?.status === 'active'

        return (
          <div
            key={c.title}
            className={`${styles.card} ${isActive ? styles.cardActive : ''}`}
            style={{ cursor: c.path ? 'pointer' : 'default' }}
            onClick={() => c.path && navigate(c.path)}
          >
            <span className={styles.icon}>{icon}</span>
            <span className={styles.title}>{c.title}</span>
            <span className={styles.desc}>{desc}</span>
          </div>
        )
      })}
    </div>
  )
}
