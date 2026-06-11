import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useOneThing } from '../hooks/useOneThing'
import { checkCrisisKeywords } from '../utils/crisisDetection'
import { FEELINGS, FEELING_COLORS, FEELING_NAMES } from '../types/mood'
import type { Feeling } from '../types/mood'
import type { OneThingSuggestion } from '../types/oneThing'
import HomeBackground from '../components/home/HomeBackground'
import BotanicalFooter from '../components/oneThing/BotanicalFooter'
import OrchidLogo from '../components/ui/OrchidLogo'
import styles from './OneThingPage.module.css'

type ScreenState = 'input' | 'loading' | 'suggestion' | 'active' | 'completed' | 'crisis' | 'custom' | 'limit'

export default function OneThingPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const {
    todayEntry,
    completedCount,
    canDoAnother,
    loading: entryLoading,
    getSuggestion,
    saveEntry,
    completeEntry,
    replaceEntry,
    resetUsedSuggestions,
  } = useOneThing(user?.id)

  const [screen, setScreen] = useState<ScreenState>('input')
  const [feeling, setFeeling] = useState<Feeling | null>(null)
  const [inputText, setInputText] = useState('')
  const [currentSuggestion, setCurrentSuggestion] = useState<OneThingSuggestion | null>(null)
  const [triesLeft, setTriesLeft] = useState(3)
  const [customText, setCustomText] = useState('')

  const resolvedScreen = entryLoading
    ? 'loading'
    : screen === 'input' && todayEntry?.status === 'active'
      ? 'active'
      : screen === 'input' && !todayEntry && !canDoAnother
        ? 'limit'
        : screen

  const handleFeelingToggle = (f: Feeling) => {
    setFeeling(prev => prev === f ? null : f)
  }

  const handleSubmit = useCallback(async () => {
    const text = inputText.trim()
    if (text.length < 3 && !feeling) return

    if (checkCrisisKeywords(text)) {
      setScreen('crisis')
      return
    }

    setScreen('loading')
    setTriesLeft(3)

    const result = await getSuggestion(text, feeling)
    if (result === 'crisis') {
      setScreen('crisis')
      return
    }
    setCurrentSuggestion(result)
    setScreen('suggestion')
  }, [inputText, feeling, getSuggestion])

  const handleTryAnother = useCallback(async () => {
    if (triesLeft <= 1) return

    setScreen('loading')
    const newTriesLeft = triesLeft - 1
    setTriesLeft(newTriesLeft)

    const result = await getSuggestion(inputText.trim(), feeling)
    if (result === 'crisis') {
      setScreen('crisis')
      return
    }
    setCurrentSuggestion(result)
    setScreen('suggestion')
  }, [triesLeft, inputText, feeling, getSuggestion])

  const handleAccept = useCallback(async () => {
    if (!currentSuggestion) return
    await saveEntry(
      currentSuggestion.suggestion,
      currentSuggestion.why,
      currentSuggestion.est_minutes,
      inputText.trim(),
      feeling,
    )
    setScreen('active')
  }, [currentSuggestion, inputText, feeling, saveEntry])

  const handleMarkDone = useCallback(async () => {
    await completeEntry()
    setScreen('completed')
  }, [completeEntry])

  const handleChange = useCallback(async () => {
    await replaceEntry()
    resetUsedSuggestions()
    setInputText('')
    setFeeling(null)
    setCurrentSuggestion(null)
    setScreen('input')
  }, [replaceEntry, resetUsedSuggestions])

  const handleWriteOwn = () => {
    setCustomText('')
    setScreen('custom')
  }

  const handleSaveCustom = useCallback(async () => {
    const text = customText.trim()
    if (!text) return

    if (checkCrisisKeywords(text)) {
      setScreen('crisis')
      return
    }

    await saveEntry(text, '', 10, inputText.trim(), feeling, true)
    setScreen('active')
  }, [customText, inputText, feeling, saveEntry])

  const isCrisis = resolvedScreen === 'crisis'

  return (
    <div className={styles.page}>
      <HomeBackground />
      <div className={styles.content}>
        {/* Header */}
        <div className={styles.header}>
          <button className={styles.back} onClick={() => navigate('/')}>
            &#8592;
          </button>
          <span className={styles.headerTitle}>One Thing</span>
          <div className={styles.headerSpacer} />
          <OrchidLogo size={36} />
        </div>

        {/* INPUT STATE */}
        {resolvedScreen === 'input' && (
          <div className={styles.stateBlock}>
            <div className={styles.prompt}>
              <h2>What's going on today?</h2>
              <p>Tell me as much or as little as you'd like.</p>
            </div>

            <div className={styles.feelings}>
              {FEELINGS.map(f => (
                <button
                  key={f}
                  type="button"
                  className={`${styles.chip} ${feeling === f ? styles.chipActive : ''}`}
                  onClick={() => handleFeelingToggle(f)}
                >
                  <span className={styles.chipDot} style={{ background: FEELING_COLORS[f] }} />
                  {FEELING_NAMES[f]}
                </button>
              ))}
            </div>

            <textarea
              className={styles.textarea}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              maxLength={500}
              placeholder="I'm feeling overwhelmed with work and can't seem to focus..."
            />
            <div className={`${styles.charCount} ${inputText.length > 450 ? styles.charCountNear : ''}`}>
              {inputText.length} / 500
            </div>

            <button
              className={styles.primaryBtn}
              disabled={inputText.trim().length < 3 && !feeling}
              onClick={handleSubmit}
            >
              Suggest my one thing
            </button>
          </div>
        )}

        {/* LOADING STATE */}
        {resolvedScreen === 'loading' && (
          <div className={styles.centeredState}>
            <div className={styles.loadingDot} />
            <span className={styles.loadingText}>Thinking about what might help...</span>
          </div>
        )}

        {/* SUGGESTION STATE */}
        {resolvedScreen === 'suggestion' && currentSuggestion && (
          <div className={styles.stateBlock}>
            <div className={styles.suggestionCard}>
              <div className={styles.cardLabel}>Your one thing</div>
              <div className={styles.cardSuggestion}>{currentSuggestion.suggestion}</div>
              <div className={styles.cardWhy}>{currentSuggestion.why}</div>
              <div className={styles.cardTime}>&#9201; ~{currentSuggestion.est_minutes} min</div>
            </div>

            <div className={styles.actions}>
              <button className={styles.primaryBtn} onClick={handleAccept}>
                I'll do this
              </button>
              <div className={styles.secondaryRow}>
                <button
                  className={styles.secondaryBtn}
                  onClick={handleTryAnother}
                  disabled={triesLeft <= 1}
                >
                  Try another
                </button>
                <button className={styles.secondaryBtn} onClick={handleWriteOwn}>
                  I'll write my own
                </button>
              </div>
              {triesLeft < 3 && (
                <div className={styles.triesLeft}>
                  {triesLeft <= 1 ? 'No more suggestions' : `${triesLeft - 1} left`}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ACTIVE STATE */}
        {resolvedScreen === 'active' && (
          <div className={styles.centeredState}>
            <div className={styles.prompt} style={{ marginBottom: 0 }}>
              <h2>Your one thing for today</h2>
            </div>
            <div className={styles.activeCard}>
              <div className={styles.cardLabel}>Today's focus</div>
              <div className={styles.activeText}>
                {todayEntry?.suggestion ?? currentSuggestion?.suggestion ?? ''}
              </div>
              <button className={styles.primaryBtn} onClick={handleMarkDone}>
                I did it
              </button>
            </div>
            <span className={styles.changeLink} onClick={handleChange}>
              Change my one thing
            </span>
          </div>
        )}

        {/* COMPLETED STATE */}
        {resolvedScreen === 'completed' && (
          <div className={styles.centeredState}>
            <div className={styles.prompt} style={{ marginBottom: 0 }}>
              <h2>Your one thing for today</h2>
            </div>
            <div className={styles.completedCard}>
              <div className={styles.completedCheck}>&#10003;</div>
              <div className={styles.completedText}>Nice. That counts.</div>
            </div>
            <div className={styles.completedActions}>
              <button className={styles.completedBtn} onClick={() => {
                const text = todayEntry?.suggestion ?? currentSuggestion?.suggestion ?? ''
                navigate(`/journal?prompt=${encodeURIComponent('I completed my one thing: ' + text)}`)
              }}>
                <span>📝</span> Write about it
              </button>
              <button className={styles.completedBtn} onClick={() => navigate('/breathe')}>
                <span>🪷</span> Breathe
              </button>
            </div>
            <span className={styles.changeLink} onClick={() => navigate('/')}>
              Back to home
            </span>
          </div>
        )}

        {/* CRISIS STATE */}
        {resolvedScreen === 'crisis' && (
          <div className={styles.centeredState}>
            <div className={styles.crisisContent}>
              <div className={styles.crisisIcon}>&#128156;</div>
              <h2 className={styles.crisisHeading}>I hear you. You're not alone.</h2>
              <p className={styles.crisisText}>
                What you're feeling matters, and there are people who can help right now.
              </p>
              <div className={styles.crisisLinks}>
                <a href="tel:988" className={styles.crisisLink}>
                  &#128222; 988 Suicide &amp; Crisis Lifeline
                </a>
                <a href="sms:741741&body=HELLO" className={styles.crisisLink}>
                  &#128172; Crisis Text Line
                </a>
              </div>
              <div className={styles.crisisNote}>
                Joy is a wellness tool, not a crisis service. These resources have trained
                professionals available 24/7.
              </div>
              <button
                className={styles.secondaryBtn}
                style={{ marginTop: 24, padding: '14px 32px' }}
                onClick={() => navigate('/')}
              >
                Go back
              </button>
            </div>
          </div>
        )}

        {/* LIMIT STATE — used all 3 for today */}
        {resolvedScreen === 'limit' && (
          <div className={styles.centeredState}>
            <div className={styles.limitContent}>
              <div className={styles.limitIcon}><OrchidLogo size={64} /></div>
              <h2 className={styles.limitHeading}>You've done enough for today.</h2>
              <p className={styles.limitText}>
                Three one things is plenty. Rest now — tomorrow brings a fresh start and new possibilities.
              </p>
              <p className={styles.limitSubtext}>
                You showed up for yourself {completedCount} times today. That matters more than you think.
              </p>
              <button
                className={styles.primaryBtn}
                style={{ marginTop: 24 }}
                onClick={() => navigate('/')}
              >
                Back to home
              </button>
            </div>
          </div>
        )}

        {/* CUSTOM STATE */}
        {resolvedScreen === 'custom' && (
          <div className={styles.stateBlock}>
            <div className={styles.prompt}>
              <h2>What's your one thing?</h2>
              <p>Write a small, doable action for today.</p>
            </div>
            <textarea
              className={styles.textarea}
              value={customText}
              onChange={e => setCustomText(e.target.value)}
              maxLength={200}
              placeholder="Go for a walk after lunch..."
              style={{ minHeight: 80 }}
            />
            <button
              className={styles.primaryBtn}
              disabled={!customText.trim()}
              onClick={handleSaveCustom}
              style={{ marginTop: 16 }}
            >
              Save my one thing
            </button>
          </div>
        )}

        <BotanicalFooter visible={!isCrisis} />
      </div>
    </div>
  )
}
