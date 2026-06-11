import styles from './SelectCard.module.css'

interface SelectCardProps {
  label: string
  subtitle?: string
  icon?: string
  selected?: boolean
  onClick?: () => void
}

export default function SelectCard({ label, subtitle, icon, selected = false, onClick }: SelectCardProps) {
  return (
    <button
      type="button"
      className={`${styles.card} ${selected ? styles.selected : ''}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <div className={styles.text}>
        <span className={styles.label}>{label}</span>
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
    </button>
  )
}
