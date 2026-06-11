import { useState, useRef, useCallback, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  TECHNIQUES, DURATIONS, MOOD_TECHNIQUE_MAP, CYCLE_BRIDGES,
  VOICE_CONFIG, INTRO_TEXT, BELLY_INTRO, CLOSING_TEXT,
  type PhaseType,
} from '../types/breathe'
import { useBreatheSessions } from '../hooks/useBreatheSessions'
import { useMoodEntries } from '../hooks/useMoodEntries'
import { useAuth } from '../hooks/useAuth'
import HomeBackground from '../components/home/HomeBackground'
import OrchidLogo from '../components/ui/OrchidLogo'
import BotanicalFooter from '../components/oneThing/BotanicalFooter'
import styles from './BreathePage.module.css'

type Screen = 'pick' | 'session' | 'complete'

const MOOD_NAMES: Record<string, string> = {
  anxious: 'anxious', stressed: 'stressed', angry: 'frustrated',
  sad: 'low', happy: 'good', neutral: 'neutral',
}

function speak(text: string, rate?: number, audioCtx?: AudioContext | null): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) { resolve(); return }
    speechSynthesis.cancel()
    const utt = new SpeechSynthesisUtterance(text)
    utt.rate = rate || VOICE_CONFIG.breathRate
    utt.pitch = VOICE_CONFIG.pitch
    utt.volume = VOICE_CONFIG.volume
    const voices = speechSynthesis.getVoices()
    const preferred = voices.find(v => v.name === VOICE_CONFIG.preferredVoice)
      || voices.find(v => v.name.includes(VOICE_CONFIG.preferredVoice))
      || voices.find(v => v.name.includes('Samantha'))
      || voices.find(v => v.lang.startsWith('en') && v.localService)
    if (preferred) utt.voice = preferred
    utt.onend = () => {
      // iOS suspends AudioContext when SpeechSynthesis takes over audio session
      if (audioCtx && audioCtx.state !== 'running') audioCtx.resume()
      resolve()
    }
    utt.onerror = () => {
      if (audioCtx && audioCtx.state !== 'running') audioCtx.resume()
      resolve()
    }
    speechSynthesis.speak(utt)
  })
}

function createReverb(ctx: AudioContext) {
  const len = ctx.sampleRate * 3.5
  const buf = ctx.createBuffer(2, len, ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch)
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5)
    }
  }
  const conv = ctx.createConvolver()
  conv.buffer = buf
  return conv
}

function playPianoNote(ctx: AudioContext, gain: GainNode, reverb: ConvolverNode, freq: number, time: number, vol: number) {
  const fundamental = ctx.createOscillator()
  fundamental.type = 'sine'
  fundamental.frequency.setValueAtTime(freq, time)
  const octave = ctx.createOscillator()
  octave.type = 'sine'
  octave.frequency.setValueAtTime(freq * 2, time)

  const noteGain = ctx.createGain()
  noteGain.gain.setValueAtTime(0, time)
  noteGain.gain.linearRampToValueAtTime(vol, time + 0.08)
  noteGain.gain.exponentialRampToValueAtTime(0.001, time + 5)

  const octGain = ctx.createGain()
  octGain.gain.setValueAtTime(vol * 0.15, time)
  octGain.gain.exponentialRampToValueAtTime(0.001, time + 3.5)

  fundamental.connect(noteGain)
  octave.connect(octGain)
  noteGain.connect(gain)
  octGain.connect(gain)
  noteGain.connect(reverb)

  fundamental.start(time)
  octave.start(time)
  fundamental.stop(time + 6)
  octave.stop(time + 5)
}

export default function BreathePage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { moodMap } = useMoodEntries(user?.id)
  const { saveSession } = useBreatheSessions()

  const todayMood = (() => {
    const day = new Date().getDate()
    const entry = moodMap[day]
    return entry?.feeling || null
  })()

  const recommended = todayMood ? (MOOD_TECHNIQUE_MAP[todayMood] || '4-7-8') : '4-7-8'

  const [screen, setScreen] = useState<Screen>('pick')
  const [selectedTechnique, setSelectedTechnique] = useState(recommended)
  const [duration, setDuration] = useState(2)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [musicEnabled, setMusicEnabled] = useState(true)
  const voiceRef = useRef(true)
  const musicRef = useRef(true)
  const shouldEndRef = useRef(false)

  const [phaseType, setPhaseType] = useState<PhaseType | null>(null)
  const [instruction, setInstruction] = useState('Ready')
  const [countdown, setCountdown] = useState<number | null>(null)
  const [textVisible, setTextVisible] = useState(true)
  const [timerText, setTimerText] = useState('')
  const [cycleText, setCycleText] = useState('')
  const [phaseDuration, setPhaseDuration] = useState(4)

  const [completedTime, setCompletedTime] = useState('0:00')
  const [completedCycles, setCompletedCycles] = useState(0)

  const elapsedRef = useRef(0)
  const cycleCountRef = useRef(0)
  const intervalRef = useRef<number | null>(null)
  const timeoutRef = useRef<number | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const musicGainRef = useRef<GainNode | null>(null)
  const musicNodesRef = useRef<OscillatorNode[]>([])
  const pianoIntervalRef = useRef<number | null>(null)
  const reverbRef = useRef<ConvolverNode | null>(null)
  const cancelledRef = useRef(false)

  // Unlock AudioContext on first user touch/click anywhere on the page.
  // Mobile browsers block audio until a gesture has interacted with an AudioContext.
  useEffect(() => {
    if ('speechSynthesis' in window) speechSynthesis.getVoices()

    const ACtx = window.AudioContext || (window as any).webkitAudioContext
    if (!ACtx) return

    function unlockAudio() {
      if (audioCtxRef.current) return
      const ctx = new ACtx() as AudioContext
      const buf = ctx.createBuffer(1, 1, ctx.sampleRate)
      const src = ctx.createBufferSource()
      src.buffer = buf
      src.connect(ctx.destination)
      src.start(0)
      ctx.onstatechange = () => { if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') ctx.resume() }
      ctx.resume().then(() => { audioCtxRef.current = ctx })
      document.removeEventListener('touchstart', unlockAudio)
      document.removeEventListener('touchend', unlockAudio)
      document.removeEventListener('click', unlockAudio)
    }

    document.addEventListener('touchstart', unlockAudio, { once: false })
    document.addEventListener('touchend', unlockAudio, { once: false })
    document.addEventListener('click', unlockAudio, { once: false })

    return () => {
      document.removeEventListener('touchstart', unlockAudio)
      document.removeEventListener('touchend', unlockAudio)
      document.removeEventListener('click', unlockAudio)
    }
  }, [])

  const startMusic = useCallback(() => {
    if (!musicRef.current) return

    // If AudioContext wasn't unlocked yet, create one now
    const ACtx = window.AudioContext || (window as any).webkitAudioContext
    if (!audioCtxRef.current && ACtx) {
      const ctx = new ACtx() as AudioContext
      ctx.onstatechange = () => { if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') ctx.resume() }
      ctx.resume()
      audioCtxRef.current = ctx
    }
    const ctx = audioCtxRef.current
    if (!ctx) return
    if (ctx.state === 'suspended') ctx.resume()

    // Don't double-start music
    if (musicGainRef.current) return

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.01, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(1, ctx.currentTime + 5)
    gain.connect(ctx.destination)
    musicGainRef.current = gain

    const reverb = createReverb(ctx)
    reverbRef.current = reverb
    const reverbGain = ctx.createGain()
    reverbGain.gain.setValueAtTime(0.4, ctx.currentTime)
    reverb.connect(reverbGain)
    reverbGain.connect(gain)

    const padFreqs = [130.81, 196.00]
    padFreqs.forEach(freq => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      const padGain = ctx.createGain()
      padGain.gain.setValueAtTime(0.015, ctx.currentTime)
      osc.connect(padGain)
      padGain.connect(gain)
      osc.start()
      musicNodesRef.current.push(osc)
    })

    const chords = [
      [261.63, 329.63, 392.00, 493.88],
      [349.23, 440.00, 523.25, 659.25],
      [220.00, 261.63, 329.63, 392.00],
      [196.00, 246.94, 293.66, 369.99],
    ]
    let chordIndex = 0
    const playChord = () => {
      if (!audioCtxRef.current) return
      const chord = chords[chordIndex % chords.length]
      const now = audioCtxRef.current.currentTime
      chord.forEach((freq, i) => {
        playPianoNote(audioCtxRef.current!, gain, reverb, freq, now + i * 0.8, 0.055 + (i === 0 ? 0.01 : 0))
      })
      chordIndex++
    }
    // First chord via AudioContext scheduler (no setTimeout)
    const chords0 = chords[0]
    chords0.forEach((freq, i) => {
      playPianoNote(ctx, gain, reverb, freq, ctx.currentTime + 2 + i * 0.8, 0.055 + (i === 0 ? 0.01 : 0))
    })
    chordIndex = 1
    pianoIntervalRef.current = window.setInterval(playChord, 5500)
  }, [])

  const stopMusic = useCallback(() => {
    if (pianoIntervalRef.current) { clearInterval(pianoIntervalRef.current); pianoIntervalRef.current = null }
    // Capture current nodes so the delayed stop doesn't kill a new session's nodes
    const oldGain = musicGainRef.current
    const oldNodes = [...musicNodesRef.current]
    const oldReverb = reverbRef.current
    // Clear refs immediately so startMusic can create fresh ones
    musicGainRef.current = null
    musicNodesRef.current = []
    reverbRef.current = null
    if (oldGain && audioCtxRef.current) {
      oldGain.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 3)
    }
    setTimeout(() => {
      oldNodes.forEach(n => { try { n.stop() } catch {} })
      if (oldGain) try { oldGain.disconnect() } catch {}
      if (oldReverb) try { oldReverb.disconnect() } catch {}
    }, 4000)
  }, [])

  const cleanup = useCallback(() => {
    cancelledRef.current = true
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    if ('speechSynthesis' in window) speechSynthesis.cancel()
    stopMusic()
  }, [stopMusic])

  useEffect(() => {
    return () => {
      cancelledRef.current = true
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      if ('speechSynthesis' in window) speechSynthesis.cancel()
      if (pianoIntervalRef.current) clearInterval(pianoIntervalRef.current)
      musicNodesRef.current.forEach(n => { try { n.stop() } catch {} })
      if (audioCtxRef.current) { try { audioCtxRef.current.close() } catch {} }
    }
  }, [])

  const updateTimer = useCallback(() => {
    const remaining = Math.max(0, duration * 60 - elapsedRef.current)
    const mins = Math.floor(remaining / 60)
    const secs = remaining % 60
    setTimerText(`${mins}:${String(secs).padStart(2, '0')} remaining`)
  }, [duration])

  const completeSession = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    stopMusic()

    const mins = Math.floor(elapsedRef.current / 60)
    const secs = elapsedRef.current % 60
    setCompletedTime(`${mins}:${String(secs).padStart(2, '0')}`)
    setCompletedCycles(cycleCountRef.current)

    saveSession(selectedTechnique, elapsedRef.current, cycleCountRef.current)

    if (voiceEnabled) {
      speak(CLOSING_TEXT, VOICE_CONFIG.introRate, audioCtxRef.current)
    }

    setTimeout(() => setScreen('complete'), 1500)
  }, [stopMusic, saveSession, selectedTechnique, voiceEnabled])

  const startSession = useCallback(() => {
    setScreen('session')
    cancelledRef.current = false
    shouldEndRef.current = false
    elapsedRef.current = 0
    cycleCountRef.current = 0
    setInstruction('Ready')
    setCountdown(null)
    setPhaseType(null)
    setCycleText('')
    updateTimer()
    startMusic()

    const tech = TECHNIQUES[selectedTechnique]

    async function beginAfterIntro() {
      if (voiceRef.current) {
        await speak(INTRO_TEXT, VOICE_CONFIG.introRate, audioCtxRef.current)
        if (cancelledRef.current) return
        if (selectedTechnique === 'belly') {
          await new Promise(r => setTimeout(r, 1500))
          if (cancelledRef.current) return
          await speak(BELLY_INTRO, VOICE_CONFIG.introRate, audioCtxRef.current)
        }
        await new Promise(r => setTimeout(r, 2000))
      } else {
        await new Promise(r => setTimeout(r, 2000))
      }
      if (cancelledRef.current) return

      intervalRef.current = window.setInterval(() => {
        elapsedRef.current++
        updateTimer()
        // Just flag that time is up — the cycle loop will finish gracefully
        if (elapsedRef.current >= duration * 60) {
          shouldEndRef.current = true
          if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null }
        }
      }, 1000)

      runCycle()
    }

    function runCycle() {
      let phaseIndex = 0

      async function runPhase() {
        if (cancelledRef.current) return

        const phase = tech.phases[phaseIndex]
        setInstruction(phase.name)
        setPhaseDuration(phase.duration)
        setPhaseType(phase.type)

        if (voiceRef.current) {
          const phrases = tech.voice[phase.type]
          const phrase = phrases[cycleCountRef.current % phrases.length]
          const rate = phase.duration <= 4 ? VOICE_CONFIG.talkRate : VOICE_CONFIG.breathRate
          speak(phrase, rate, audioCtxRef.current)
        }

        let remaining = phase.duration
        setCountdown(remaining)
        const countInterval = window.setInterval(() => {
          remaining--
          if (remaining > 0) {
            setCountdown(remaining)
          } else {
            setCountdown(null)
            clearInterval(countInterval)
          }
        }, 1000)

        timeoutRef.current = window.setTimeout(async () => {
          clearInterval(countInterval)
          phaseIndex++
          if (phaseIndex >= tech.phases.length) {
            // Cycle complete
            phaseIndex = 0
            cycleCountRef.current++
            setCycleText('Cycle ' + cycleCountRef.current)

            // If time is up, finish gracefully after completing the cycle
            if (shouldEndRef.current) {
              completeSession()
              return
            }

            setPhaseType(null)
            setTextVisible(false)
            if (voiceRef.current) {
              await new Promise(r => setTimeout(r, 1500))
              if (cancelledRef.current) return
              await speak(CYCLE_BRIDGES[cycleCountRef.current % CYCLE_BRIDGES.length], VOICE_CONFIG.talkRate, audioCtxRef.current)
              await new Promise(r => setTimeout(r, 1800))
            } else {
              await new Promise(r => setTimeout(r, 3000))
            }
            setTextVisible(true)
          } else {
            setPhaseType(null)
            setTextVisible(false)
            await new Promise(r => setTimeout(r, 1200))
            setTextVisible(true)
          }
          if (!cancelledRef.current) runPhase()
        }, phase.duration * 1000)
      }

      runPhase()
    }

    beginAfterIntro()
  }, [selectedTechnique, duration, startMusic, updateTimer, completeSession])

  const endSession = useCallback(() => {
    cleanup()
    setScreen('pick')
  }, [cleanup])

  const toggleVoice = () => {
    const next = !voiceRef.current
    voiceRef.current = next
    setVoiceEnabled(next)
    if (!next && 'speechSynthesis' in window) speechSynthesis.cancel()
  }

  const toggleMusic = () => {
    const next = !musicRef.current
    musicRef.current = next
    setMusicEnabled(next)
    if (!next) {
      stopMusic()
    } else {
      startMusic()
    }
  }

  const flowerClass = [
    styles.flowerWrapper,
    phaseType === 'inhale' ? styles.inhale : '',
    phaseType === 'exhale' ? styles.exhale : '',
  ].filter(Boolean).join(' ')

  return (
    <div className={styles.page}>
      {/* SCREEN 1: Technique Picker */}
      <div className={`${styles.screen} ${styles.pickScreen} ${screen === 'pick' ? styles.screenActive : ''}`}>
        <HomeBackground />
        <div className={styles.pickContent}>
        <div className={styles.pickHeader}>
          <button className={styles.pickBack} onClick={() => { cleanup(); navigate('/') }}>&#8592;</button>
          <div className={styles.pickTitle}>Breathe</div>
          <div className={styles.headerSpacer} />
          <OrchidLogo size={36} />
        </div>

        <div className={styles.moodNotice}>
          {todayMood ? (
            <>You're feeling <strong>{MOOD_NAMES[todayMood] || todayMood}</strong> today. We've picked a breathing technique that can help.</>
          ) : (
            <>No mood logged today. We'll start with the classic <strong>4-7-8</strong> — it works for everything.</>
          )}
        </div>

        <div className={styles.techniqueGrid}>
          {Object.entries(TECHNIQUES).map(([key, tech]) => (
            <div
              key={key}
              className={styles.techniqueCard}
              onClick={() => { setSelectedTechnique(key); startSession() }}
            >
              <span className={styles.tcPattern}>{tech.pattern}</span>
              <span className={styles.tcName}>{tech.name}</span>
              <span className={styles.tcDesc}>{tech.desc}</span>
            </div>
          ))}
        </div>

        <div className={styles.durationRow}>
          <span className={styles.durLabel}>Duration</span>
          {DURATIONS.map(d => (
            <button
              key={d}
              className={`${styles.durBtn} ${duration === d ? styles.durBtnActive : ''}`}
              onClick={() => setDuration(d)}
            >
              {d} min
            </button>
          ))}
        </div>

        <div className={styles.disclaimer}>
          If you feel lightheaded, stop and breathe normally. Start slow and don't overdo it.
        </div>

        <BotanicalFooter visible showAffirmation={false} />
        </div>
      </div>

      {/* SCREEN 2: Breathing Session */}
      <div className={`${styles.screen} ${styles.sessionScreen} ${screen === 'session' ? styles.fadeIn : ''}`}>
        <div className={styles.ambientBg}>
          <div className={styles.ambientOrb} />
          <div className={styles.ambientOrb} />
          <div className={styles.ambientOrb} />
        </div>

        <div className={styles.breathContainer}>
          <div className={flowerClass} style={{ '--phase-duration': `${phaseDuration}s` } as React.CSSProperties}>
            <div className={styles.flowerGlow} />
            <svg className={styles.flowerSvg} viewBox="0 0 200 200" fill="none">
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(0, 100, 100)" fill="rgba(180,150,210,0.35)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(45, 100, 100)" fill="rgba(170,140,200,0.3)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(90, 100, 100)" fill="rgba(180,150,210,0.35)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(135, 100, 100)" fill="rgba(170,140,200,0.3)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(180, 100, 100)" fill="rgba(180,150,210,0.35)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(225, 100, 100)" fill="rgba(170,140,200,0.3)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(270, 100, 100)" fill="rgba(180,150,210,0.35)" /></g>
              <g><ellipse cx="100" cy="50" rx="28" ry="42" transform="rotate(315, 100, 100)" fill="rgba(170,140,200,0.3)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(22.5, 100, 100)" fill="rgba(200,170,230,0.4)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(67.5, 100, 100)" fill="rgba(190,160,220,0.35)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(112.5, 100, 100)" fill="rgba(200,170,230,0.4)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(157.5, 100, 100)" fill="rgba(190,160,220,0.35)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(202.5, 100, 100)" fill="rgba(200,170,230,0.4)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(247.5, 100, 100)" fill="rgba(190,160,220,0.35)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(292.5, 100, 100)" fill="rgba(200,170,230,0.4)" /></g>
              <g><ellipse cx="100" cy="65" rx="18" ry="30" transform="rotate(337.5, 100, 100)" fill="rgba(190,160,220,0.35)" /></g>
              <circle cx="100" cy="100" r="18" fill="rgba(230,210,250,0.2)" />
              <circle cx="100" cy="100" r="12" fill="rgba(142,122,181,0.5)" />
              <circle cx="100" cy="100" r="6" fill="rgba(230,220,245,0.6)" />
            </svg>
          </div>

          <div className={styles.breathTextArea} style={{ opacity: textVisible ? 1 : 0, transition: 'opacity 300ms ease' }}>
            <div className={styles.breathInstruction}>{instruction}</div>
            <div className={styles.breathCounter}>{countdown ?? ' '}</div>
          </div>

          <div className={styles.sessionInfo}>
            <div className={styles.sessionTechnique}>
              {TECHNIQUES[selectedTechnique].name} · {TECHNIQUES[selectedTechnique].pattern}
            </div>
            <div className={styles.sessionTimer}>{timerText}</div>
            {cycleText && <div className={styles.sessionCycles}>{cycleText}</div>}
          </div>
        </div>

        <div className={styles.sessionControls}>
          <button
            className={`${styles.ctrlBtn} ${!musicEnabled ? styles.ctrlBtnOff : ''}`}
            onClick={toggleMusic}
            title="Toggle music"
          >🎵</button>
          <button
            className={`${styles.ctrlBtn} ${!voiceEnabled ? styles.ctrlBtnOff : ''}`}
            onClick={toggleVoice}
            title="Toggle voice"
          >🔊</button>
          <button className={styles.ctrlBtn} onClick={endSession} title="End session">✕</button>
        </div>
      </div>

      {/* SCREEN 3: Complete */}
      <div className={`${styles.screen} ${styles.completeScreen} ${screen === 'complete' ? styles.fadeIn : ''}`}>
        <div className={styles.completeCheck}>✓</div>
        <div className={styles.completeTitle}>A moment well taken.</div>
        <div className={styles.completeSub}>Your breath is always there for you. Come back whenever you need it.</div>
        <div className={styles.completeStats}>
          <div className={styles.stat}>
            <div className={styles.statVal}>{completedTime}</div>
            <div className={styles.statLabel}>minutes</div>
          </div>
          <div className={styles.stat}>
            <div className={styles.statVal}>{completedCycles}</div>
            <div className={styles.statLabel}>cycles</div>
          </div>
        </div>
        <button className={styles.completeBtn} onClick={() => { setScreen('pick'); cleanup() }}>Breathe again</button>
        <button className={styles.completeLink} onClick={() => { cleanup(); navigate('/') }}>Back to Home</button>
      </div>
    </div>
  )
}
