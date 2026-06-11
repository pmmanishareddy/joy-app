interface JarHeartsIconProps {
  size?: number
}

export default function JarHeartsIcon({ size = 56 }: JarHeartsIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Jar body */}
      <path d="M18 22C18 22 16 24 16 28V52C16 55.3 18.7 58 22 58H42C45.3 58 48 55.3 48 52V28C48 24 46 22 46 22" fill="rgba(200,190,230,0.15)" stroke="rgba(160,140,200,0.6)" strokeWidth="2" strokeLinecap="round"/>
      {/* Jar neck */}
      <path d="M20 22V18C20 16.9 20.9 16 22 16H42C43.1 16 44 16.9 44 18V22" stroke="rgba(160,140,200,0.6)" strokeWidth="2" strokeLinecap="round"/>
      {/* Lid */}
      <rect x="18" y="12" width="28" height="5" rx="2" fill="rgba(160,140,200,0.4)" stroke="rgba(160,140,200,0.6)" strokeWidth="1.5"/>
      {/* Lid knob */}
      <rect x="29" y="8" width="6" height="5" rx="2" fill="rgba(160,140,200,0.4)" stroke="rgba(160,140,200,0.6)" strokeWidth="1.5"/>
      {/* Heart 1 - top center */}
      <path d="M32 32C32 32 27 27 27 30C27 33 32 36 32 36C32 36 37 33 37 30C37 27 32 32 32 32Z" fill="#E07272" opacity="0.9"/>
      {/* Heart 2 - bottom left */}
      <path d="M26 42C26 42 22 38 22 40.5C22 43 26 45.5 26 45.5C26 45.5 30 43 30 40.5C30 38 26 42 26 42Z" fill="#F0C75E" opacity="0.85"/>
      {/* Heart 3 - bottom right */}
      <path d="M38 41C38 41 34 37 34 39.5C34 42 38 44.5 38 44.5C38 44.5 42 42 42 39.5C42 37 38 41 38 41Z" fill="#B088C8" opacity="0.85"/>
      {/* Heart 4 - middle left */}
      <path d="M24 32C24 32 21 29 21 31C21 33 24 35 24 35C24 35 27 33 27 31C27 29 24 32 24 32Z" fill="#E8A0BF" opacity="0.8"/>
      {/* Heart 5 - middle right */}
      <path d="M40 33C40 33 37 30 37 32C37 34 40 36 40 36C40 36 43 34 43 32C43 30 40 33 40 33Z" fill="#E8945A" opacity="0.8"/>
      {/* Heart 6 - bottom center */}
      <path d="M32 48C32 48 28 44.5 28 46.5C28 48.5 32 51 32 51C32 51 36 48.5 36 46.5C36 44.5 32 48 32 48Z" fill="#D4A0D4" opacity="0.7"/>
      {/* Shine line */}
      <path d="M20 26V40" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.25"/>
    </svg>
  )
}
