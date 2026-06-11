import { useNavigate } from 'react-router-dom'

interface OrchidLogoProps {
  size?: number
}

export default function OrchidLogo({ size = 80 }: OrchidLogoProps) {
  const navigate = useNavigate()

  return (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 100 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      onClick={() => navigate('/')}
      style={{ cursor: 'pointer', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id="ol-pg" x1="30%" y1="0%" x2="70%" y2="100%">
          <stop offset="0%" stopColor="#D4C4E8" />
          <stop offset="100%" stopColor="#A48BBE" />
        </linearGradient>
        <linearGradient id="ol-pd" x1="30%" y1="0%" x2="70%" y2="100%">
          <stop offset="0%" stopColor="#B89ED0" />
          <stop offset="100%" stopColor="#8E7AB5" />
        </linearGradient>
        <linearGradient id="ol-sg" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#7EA87A" />
          <stop offset="100%" stopColor="#5A8A56" />
        </linearGradient>
        <radialGradient id="ol-gw" cx="50%" cy="42%" r="45%">
          <stop offset="0%" stopColor="#C4B0DC" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#C4B0DC" stopOpacity="0" />
        </radialGradient>
        <filter id="ol-sf">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="50" cy="44" rx="38" ry="35" fill="url(#ol-gw)" />
      <path d="M 50 72 C 49 82, 47 92, 48 106" stroke="url(#ol-sg)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M 48 90 C 40 86, 32 85, 28 88 C 32 91, 40 91, 48 90 Z" fill="#7EA87A" opacity="0.7" />
      <ellipse cx="50" cy="24" rx="16" ry="20" fill="url(#ol-pg)" filter="url(#ol-sf)" />
      <ellipse cx="50" cy="24" rx="16" ry="20" transform="rotate(-65, 50, 46)" fill="url(#ol-pg)" filter="url(#ol-sf)" />
      <ellipse cx="50" cy="24" rx="16" ry="20" transform="rotate(65, 50, 46)" fill="url(#ol-pg)" filter="url(#ol-sf)" />
      <ellipse cx="50" cy="24" rx="14" ry="18" transform="rotate(-130, 50, 46)" fill="url(#ol-pd)" filter="url(#ol-sf)" />
      <ellipse cx="50" cy="24" rx="14" ry="18" transform="rotate(130, 50, 46)" fill="url(#ol-pd)" filter="url(#ol-sf)" />
      <circle cx="50" cy="46" r="8" fill="#E8DCF0" />
      <circle cx="50" cy="46" r="5" fill="#D4C4E8" />
      <circle cx="48" cy="44" r="1.5" fill="#C9A86C" opacity="0.8" />
      <circle cx="52" cy="44" r="1.5" fill="#C9A86C" opacity="0.8" />
      <circle cx="50" cy="48" r="1.5" fill="#C9A86C" opacity="0.8" />
    </svg>
  )
}
