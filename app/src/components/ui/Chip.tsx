import styles from './Chip.module.css'

interface ChipProps {
  label: string
  selected?: boolean
  dimmed?: boolean
  icon?: string
  onClick?: () => void
}

export default function Chip({ label, selected = false, dimmed = false, icon, onClick }: ChipProps) {
  return (
    <button
      type="button"
      className={`${styles.chip} ${selected ? styles.selected : ''} ${dimmed ? styles.dimmed : ''}`}
      onClick={onClick}
      disabled={dimmed}
      aria-pressed={selected}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {label}
    </button>
  )
}
