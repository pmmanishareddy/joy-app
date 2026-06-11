import { useMemo } from 'react'
import { OT_AFFIRMATIONS } from '../../types/oneThing'
import styles from './BotanicalFooter.module.css'

interface BotanicalFooterProps {
  visible: boolean
  showAffirmation?: boolean
}

export default function BotanicalFooter({ visible, showAffirmation = true }: BotanicalFooterProps) {
  const affirmation = useMemo(
    () => OT_AFFIRMATIONS[Math.floor(Math.random() * OT_AFFIRMATIONS.length)],
    []
  )

  if (!visible) return null

  return (
    <div className={styles.footer}>
      {showAffirmation && <p className={styles.affirmation}>{affirmation}</p>}
      <div className={styles.flowersWrap}>
        <svg viewBox="0 0 340 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pink rose, left-center */}
          <g className={styles.sway1}>
            <path d="M95 138 Q92 105 96 62" stroke="#5A9E6A" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
            <path d="M94 90 Q82 82 76 74" stroke="#5A9E6A" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
            <ellipse cx="74" cy="72" rx="5" ry="3.5" fill="#4D8B5A" transform="rotate(-30 74 72)"/>
            <path d="M94 76 Q104 70 110 64" stroke="#5A9E6A" strokeWidth="1" fill="none" strokeLinecap="round"/>
            <ellipse cx="112" cy="62" rx="4.5" ry="3" fill="#4D8B5A" transform="rotate(20 112 62)"/>
            <circle cx="96" cy="56" r="9" fill="rgba(240,130,160,0.7)"/>
            <circle cx="92" cy="52" r="7.5" fill="rgba(245,150,175,0.75)"/>
            <circle cx="100" cy="52" r="7" fill="rgba(235,120,150,0.65)"/>
            <circle cx="96" cy="48" r="6.5" fill="rgba(250,165,185,0.8)"/>
            <circle cx="94" cy="54" r="5" fill="rgba(255,180,195,0.85)"/>
            <circle cx="98" cy="50" r="4" fill="rgba(255,195,210,0.9)"/>
            <circle cx="96" cy="52" r="2.5" fill="rgba(255,210,220,0.95)"/>
          </g>

          {/* Golden sunflower, far left */}
          <g className={styles.sway2}>
            <path d="M42 138 Q45 110 40 80" stroke="#5D9E5A" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
            <path d="M43 105 Q35 98 30 92" stroke="#5D9E5A" strokeWidth="1" fill="none" strokeLinecap="round"/>
            <ellipse cx="28" cy="90" rx="4.5" ry="3" fill="#4D8B5A" transform="rotate(-35 28 90)"/>
            <ellipse cx="40" cy="72" rx="2.5" ry="7" fill="rgba(245,200,70,0.8)"/>
            <ellipse cx="40" cy="72" rx="7" ry="2.5" fill="rgba(245,200,70,0.8)"/>
            <ellipse cx="40" cy="72" rx="2.5" ry="7" fill="rgba(240,190,55,0.7)" transform="rotate(45 40 72)"/>
            <ellipse cx="40" cy="72" rx="2.5" ry="7" fill="rgba(240,190,55,0.7)" transform="rotate(-45 40 72)"/>
            <ellipse cx="40" cy="72" rx="2" ry="6.5" fill="rgba(250,210,80,0.6)" transform="rotate(22 40 72)"/>
            <ellipse cx="40" cy="72" rx="2" ry="6.5" fill="rgba(250,210,80,0.6)" transform="rotate(-22 40 72)"/>
            <ellipse cx="40" cy="72" rx="2" ry="6.5" fill="rgba(250,210,80,0.6)" transform="rotate(67 40 72)"/>
            <ellipse cx="40" cy="72" rx="2" ry="6.5" fill="rgba(250,210,80,0.6)" transform="rotate(-67 40 72)"/>
            <circle cx="40" cy="72" r="4" fill="rgba(120,80,30,0.85)"/>
            <circle cx="40" cy="72" r="2.8" fill="rgba(90,60,20,0.9)"/>
          </g>

          {/* Coral tulip, right */}
          <g className={styles.sway3}>
            <path d="M240 138 Q237 90 244 50" stroke="#4E8E58" strokeWidth="2" fill="none" strokeLinecap="round"/>
            <path d="M239 100 Q250 92 258 84" stroke="#4E8E58" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
            <ellipse cx="260" cy="82" rx="5" ry="3" fill="#4D8B5A" transform="rotate(18 260 82)"/>
            <path d="M240 78 Q230 70 224 62" stroke="#4E8E58" strokeWidth="1" fill="none" strokeLinecap="round"/>
            <ellipse cx="222" cy="60" rx="4.5" ry="3" fill="#4D8B5A" transform="rotate(-25 222 60)"/>
            <ellipse cx="240" cy="42" rx="5.5" ry="12" fill="rgba(240,120,90,0.75)" transform="rotate(-8 240 42)"/>
            <ellipse cx="248" cy="44" rx="5" ry="11" fill="rgba(245,135,100,0.7)" transform="rotate(10 248 44)"/>
            <ellipse cx="236" cy="44" rx="5" ry="11" fill="rgba(235,110,80,0.7)" transform="rotate(-10 236 44)"/>
            <ellipse cx="244" cy="38" rx="4" ry="9" fill="rgba(250,150,115,0.65)" transform="rotate(3 244 38)"/>
            <ellipse cx="242" cy="48" rx="3.5" ry="6" fill="rgba(255,165,130,0.5)"/>
          </g>

          {/* Purple lavender cluster, center-right */}
          <g className={styles.sway4}>
            <path d="M175 138 Q172 108 178 75" stroke="#5A9E6A" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M174 100 Q166 94 160 88" stroke="#5A9E6A" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
            <ellipse cx="158" cy="86" rx="4" ry="2.5" fill="#4D8B5A" transform="rotate(-30 158 86)"/>
            <circle cx="178" cy="73" r="2.8" fill="rgba(160,120,210,0.85)"/>
            <circle cx="176" cy="68" r="2.5" fill="rgba(170,130,220,0.8)"/>
            <circle cx="179" cy="63" r="2.2" fill="rgba(180,140,225,0.75)"/>
            <circle cx="177" cy="58" r="2" fill="rgba(185,145,230,0.7)"/>
            <circle cx="178" cy="54" r="1.8" fill="rgba(190,150,235,0.65)"/>
            <circle cx="177" cy="50" r="1.5" fill="rgba(195,155,240,0.55)"/>
          </g>

          {/* Blue forget-me-nots, far right */}
          <g className={styles.sway5}>
            <path d="M285 138 Q288 108 282 78" stroke="#5A9E6A" strokeWidth="1.3" fill="none" strokeLinecap="round"/>
            <path d="M284 105 Q292 98 298 92" stroke="#5A9E6A" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
            <ellipse cx="300" cy="90" rx="4" ry="2.5" fill="#4D8B5A" transform="rotate(20 300 90)"/>
            <circle cx="282" cy="74" r="5" fill="rgba(120,180,240,0.75)"/>
            <circle cx="282" cy="74" r="2.5" fill="rgba(255,240,140,0.8)"/>
            <circle cx="276" cy="68" r="4" fill="rgba(130,185,245,0.65)"/>
            <circle cx="276" cy="68" r="2" fill="rgba(255,240,140,0.7)"/>
            <circle cx="288" cy="68" r="4.5" fill="rgba(110,175,235,0.7)"/>
            <circle cx="288" cy="68" r="2.2" fill="rgba(255,240,140,0.75)"/>
            <circle cx="280" cy="62" r="3.5" fill="rgba(140,190,250,0.55)"/>
            <circle cx="280" cy="62" r="1.8" fill="rgba(255,240,140,0.6)"/>
          </g>

          {/* Grass blades */}
          <path d="M120 138 Q117 118 122 100" stroke="rgba(80,150,90,0.4)" strokeWidth="1" fill="none" strokeLinecap="round"/>
          <path d="M140 138 Q143 120 138 106" stroke="rgba(70,140,80,0.35)" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M205 138 Q202 122 207 108" stroke="rgba(80,150,90,0.35)" strokeWidth="0.9" fill="none" strokeLinecap="round"/>
          <path d="M260 138 Q263 124 258 112" stroke="rgba(70,140,80,0.3)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          <path d="M65 138 Q62 120 68 106" stroke="rgba(80,150,90,0.3)" strokeWidth="0.8" fill="none" strokeLinecap="round"/>
          <path d="M310 138 Q308 124 312 112" stroke="rgba(70,140,80,0.25)" strokeWidth="0.7" fill="none" strokeLinecap="round"/>
          <path d="M20 138 Q22 122 18 110" stroke="rgba(70,140,80,0.25)" strokeWidth="0.7" fill="none" strokeLinecap="round"/>

          {/* Fireflies */}
          <circle className={styles.firefly} cx="115" cy="58" r="2" fill="rgba(255,230,120,0.7)"/>
          <circle className={`${styles.firefly} ${styles.firefly2}`} cx="210" cy="40" r="1.5" fill="rgba(255,200,240,0.65)"/>
          <circle className={`${styles.firefly} ${styles.firefly3}`} cx="155" cy="68" r="1.8" fill="rgba(255,230,120,0.6)"/>
        </svg>
      </div>
    </div>
  )
}
