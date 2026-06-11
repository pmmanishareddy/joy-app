import { useMemo } from 'react'
import { FEELING_COLORS } from '../../types/mood'
import type { MoodEntry } from '../../types/mood'
import styles from './SunflowerSVG.module.css'

interface SunflowerSVGProps {
  moodMap: Record<number, MoodEntry>
  onPetalClick: (day: number) => void
}

const CX = 180
const CY = 180
const INNER_R = 48
const GOLDEN_ANGLE = 137.508

function seededRand(seed: number) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

function getDayLetter(day: number) {
  const d = new Date(new Date().getFullYear(), new Date().getMonth(), day)
  return 'SMTWTFS'[d.getDay()]
}

interface DayState {
  isFilled: boolean
  isToday: boolean
  isFuture: boolean
  fill: string
  opacity: number
  stroke: string
  textFill: string
  letterFill: string
  pulse: boolean
}

function dayState(day: number, today: number, moodMap: Record<number, MoodEntry>): DayState {
  const isFilled = !!moodMap[day]
  const isToday = day === today
  const isFuture = day > today
  let fill = 'rgba(255,255,255,0.08)'
  let opacity = 1
  let stroke = 'rgba(200,180,230,0.3)'
  let textFill = 'rgba(220,210,240,0.85)'
  let letterFill = 'rgba(200,190,220,0.6)'

  if (isFilled) {
    fill = FEELING_COLORS[moodMap[day].feeling]
    stroke = 'rgba(255,255,255,0.15)'
    textFill = 'rgba(255,255,255,0.95)'
    letterFill = 'rgba(255,255,255,0.7)'
  } else if (isToday) {
    fill = 'rgba(255,255,255,0.15)'
    stroke = '#8E7AB5'
    textFill = 'rgba(240,230,255,0.95)'
    letterFill = 'rgba(220,210,240,0.7)'
  } else if (isFuture) {
    opacity = 0.35
    stroke = 'rgba(200,180,230,0.15)'
    textFill = 'rgba(200,190,220,0.5)'
    letterFill = 'rgba(200,190,220,0.35)'
  }

  return { isFilled, isToday, isFuture, fill, opacity, stroke, textFill, letterFill, pulse: isToday && !isFilled }
}

interface PetalData {
  day: number
  angle: number
  petalLen: number
  petalW: number
  baseR: number
  isOdd: boolean
}

export default function SunflowerSVG({ moodMap, onPetalClick }: SunflowerSVGProps) {
  const today = new Date().getDate()
  const daysInMonth = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate()

  const { seeds, sortedPetals, petalGradients } = useMemo(() => {
    const seedList: { cx: number; cy: number; r: number; fill: string }[] = []
    for (let i = 0; i < 100; i++) {
      const r = Math.sqrt(i) * 4.6
      const theta = i * GOLDEN_ANGLE * (Math.PI / 180)
      const sx = CX + r * Math.cos(theta)
      const sy = CY + r * Math.sin(theta)
      if (Math.sqrt((sx - CX) ** 2 + (sy - CY) ** 2) > 44) continue
      seedList.push({
        cx: +sx.toFixed(1),
        cy: +sy.toFixed(1),
        r: +(1.0 + i * 0.018).toFixed(1),
        fill: i % 3 === 0 ? 'rgba(218,180,90,0.5)' : 'rgba(140,100,40,0.4)',
      })
    }

    const ringData: PetalData[] = []
    for (let day = 1; day <= daysInMonth; day++) {
      const angle = ((day - 1) / daysInMonth) * 360 - 90
      const isOdd = day % 2 === 1
      ringData.push({
        day,
        angle,
        petalLen: isOdd ? 78 : 88,
        petalW: isOdd ? 30 : 26,
        baseR: INNER_R - 2,
        isOdd,
      })
    }

    const sorted = [
      ...ringData.filter(p => !p.isOdd),
      ...ringData.filter(p => p.isOdd),
    ]

    const grads: { id: string; color: string }[] = []
    for (let day = 1; day <= daysInMonth; day++) {
      if (moodMap[day]) {
        grads.push({ id: `pg${day}`, color: FEELING_COLORS[moodMap[day].feeling] })
      }
    }

    return { seeds: seedList, sortedPetals: sorted, petalGradients: grads }
  }, [daysInMonth, moodMap])

  return (
    <svg viewBox="0 0 360 360" className={styles.svg}>
      <defs>
        <radialGradient id="sfCenter" cx="0.42" cy="0.38">
          <stop offset="0%" stopColor="#7A6030" />
          <stop offset="30%" stopColor="#5C4420" />
          <stop offset="65%" stopColor="#3D2E15" />
          <stop offset="100%" stopColor="#221808" />
        </radialGradient>

        <filter id="flowerShadow" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="rgba(0,0,0,0.35)" />
        </filter>

        <radialGradient id="petalBaseShadow">
          <stop offset="60%" stopColor="black" stopOpacity="0" />
          <stop offset="82%" stopColor="black" stopOpacity="0.25" />
          <stop offset="100%" stopColor="black" stopOpacity="0.45" />
        </radialGradient>

        <radialGradient id="centerHighlight" cx="0.4" cy="0.35">
          <stop offset="0%" stopColor="rgba(255,220,140,0.3)" />
          <stop offset="40%" stopColor="rgba(255,200,100,0.08)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>

        <g id="sfSeeds">
          {seeds.map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} fill={s.fill} />
          ))}
        </g>

        {petalGradients.map(g => (
          <linearGradient key={g.id} id={g.id} x1="0.5" y1="1" x2="0.5" y2="0">
            <stop offset="0%" stopColor={g.color} stopOpacity="0.45" />
            <stop offset="30%" stopColor={g.color} stopOpacity="0.95" />
            <stop offset="55%" stopColor={g.color} stopOpacity="1" />
            <stop offset="80%" stopColor={g.color} stopOpacity="0.88" />
            <stop offset="100%" stopColor={g.color} stopOpacity="0.55" />
          </linearGradient>
        ))}
      </defs>

      <g filter="url(#flowerShadow)">
        {sortedPetals.map(({ day, angle, petalLen, petalW, baseR }, idx) => {
          const s = dayState(day, today, moodMap)
          const rot = angle + 90

          const r0 = seededRand(day)
          const h = petalLen * (0.93 + r0 * 0.14)
          const maxW = petalW * (0.9 + seededRand(day * 2) * 0.2)
          const asym = (seededRand(day * 5) - 0.5) * maxW * 0.18

          const tipY = CY - baseR - h
          const baseY = CY - baseR + 4
          const baseW = maxW * 0.22
          const tipRound = maxW * (0.25 + seededRand(day * 9) * 0.15)

          const bellyPct = 0.55 + seededRand(day * 13) * 0.1
          const bellyY = baseY - h * bellyPct
          const bellyWL = maxW * 0.5 + asym
          const bellyWR = maxW * 0.5 - asym

          const wobL = (seededRand(day * 17) - 0.5) * 3
          const wobR = (seededRand(day * 19) - 0.5) * 3
          const tipOff = (seededRand(day * 23) - 0.5) * 2.5

          const pathD = [
            `M ${CX - baseW} ${baseY}`,
            `C ${CX - baseW * 1.5} ${baseY - h * 0.12}, ${CX - bellyWL + wobL} ${bellyY + h * 0.18}, ${CX - bellyWL} ${bellyY}`,
            `C ${CX - bellyWL * 0.92} ${bellyY - h * 0.16}, ${CX - tipRound} ${tipY + h * 0.06}, ${CX + tipOff} ${tipY}`,
            `C ${CX + tipRound} ${tipY + h * 0.06}, ${CX + bellyWR * 0.92} ${bellyY - h * 0.16}, ${CX + bellyWR} ${bellyY + wobR}`,
            `C ${CX + bellyWR - wobR} ${bellyY + h * 0.18}, ${CX + baseW * 1.5} ${baseY - h * 0.12}, ${CX + baseW} ${baseY}`,
            `Q ${CX} ${baseY + 4}, ${CX - baseW} ${baseY} Z`,
          ].join(' ')

          const petalAngleDeg = (angle + 90 + 360) % 360
          const angleDiff = Math.abs(((petalAngleDeg - 315 + 540) % 360) - 180)
          const lightFactor = 1 - angleDiff / 180

          const isLong = petalLen > 80
          const textY = isLong ? bellyY - h * 0.08 : bellyY + h * 0.06
          const letterY = isLong ? bellyY + h * 0.08 : bellyY + h * 0.22

          return (
            <g
              key={day}
              className={styles.petalGroup}
              style={{
                '--base-rot': `${rot}deg`,
                '--sway-dur': `${3.5 + seededRand(day * 3) * 4}s`,
                '--sway-delay': `${idx * -0.2}s`,
                '--sway-amt': `${1.5 + seededRand(day * 7) * 2}deg`,
              } as React.CSSProperties}
              data-day={day}
              cursor={s.isFuture ? 'default' : 'pointer'}
              onClick={() => !s.isFuture && onPetalClick(day)}
            >
              <path
                d={pathD}
                fill={s.isFilled ? `url(#pg${day})` : s.fill}
                fillOpacity={s.isFilled ? 1 : s.opacity}
                stroke={s.stroke}
                strokeWidth="0.4"
                className={`${styles.petalPath} ${s.pulse ? styles.todayPulse : ''}`}
              />

              {lightFactor > 0.3 && (
                <path
                  d={`M ${CX + tipOff - 1} ${tipY + h * 0.1} Q ${CX - bellyWL * 0.22} ${bellyY + h * 0.02}, ${CX - baseW * 0.3} ${baseY - h * 0.1}`}
                  stroke={`rgba(255,255,255,${(0.08 + lightFactor * 0.18).toFixed(2)})`}
                  strokeWidth={1 + lightFactor * 1.2}
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              {lightFactor < 0.6 && (
                <path
                  d={`M ${CX + tipOff + 1} ${tipY + h * 0.12} Q ${CX + bellyWR * 0.6} ${bellyY + h * 0.03}, ${CX + baseW * 0.8} ${baseY - h * 0.06}`}
                  stroke={`rgba(0,0,0,${(0.04 + (1 - lightFactor) * 0.12).toFixed(2)})`}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              <text
                x={CX}
                y={textY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9"
                fill={s.textFill}
                className={styles.petalText}
                transform={`rotate(${-rot},${CX},${textY})`}
              >
                {day}
              </text>
              <text
                x={CX}
                y={letterY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="7"
                fill={s.letterFill}
                className={styles.petalDayLetter}
                transform={`rotate(${-rot},${CX},${letterY})`}
              >
                {getDayLetter(day)}
              </text>
            </g>
          )
        })}

        {/* Center: shadow ring, glow, disc, seeds, highlight, rim */}
        <circle cx={CX} cy={CY} r={INNER_R + 8} fill="url(#petalBaseShadow)" />
        <circle
          cx={CX} cy={CY} r={INNER_R + 3}
          fill="none" stroke="rgba(160,120,40,0.2)" strokeWidth="6"
          className={styles.centerGlow}
        />
        <circle
          cx={CX} cy={CY} r={INNER_R}
          fill="url(#sfCenter)"
          className={styles.sunflowerCenter}
        />
        <use href="#sfSeeds" className={styles.seedGroup} />
        <circle cx={CX} cy={CY} r={INNER_R - 2} fill="url(#centerHighlight)" />
        <circle cx={CX} cy={CY} r={INNER_R} fill="none" stroke="rgba(180,140,50,0.25)" strokeWidth="1.2" />
      </g>
    </svg>
  )
}
