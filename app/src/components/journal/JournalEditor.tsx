import { useState, useRef, useEffect, useCallback } from 'react'
import { JOURNAL_PROMPTS, JOURNAL_COLORS, JOURNAL_STICKERS } from '../../types/journal'
import type { JournalEntry, JournalBlock } from '../../types/journal'
import OrchidLogo from '../ui/OrchidLogo'
import ConfirmDialog from '../ui/ConfirmDialog'
import styles from './JournalEditor.module.css'

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

interface JournalEditorProps {
  date: string
  entry: JournalEntry | null
  saving: boolean
  onBack: () => void
  onDateClick: () => void
  autoSave: (date: string, word: string, content: JournalBlock[], plain: string, stickers: boolean) => void
  flushSave: (date: string, word: string, content: JournalBlock[], plain: string, stickers: boolean) => Promise<void>
  prefillText?: string | null
  onDelete?: (id: string) => void
}

type PanelType = 'prompts' | 'colors' | 'stickers' | null

export default function JournalEditor({
  date,
  entry,
  saving: _,
  onBack,
  onDateClick,
  autoSave,
  flushSave,
  prefillText,
  onDelete,
}: JournalEditorProps) {
  const [word, setWord] = useState(entry?.word_of_day ?? '')
  const [activePanel, setActivePanel] = useState<PanelType>(null)
  const [activeColor, setActiveColor] = useState('#2D2D2D')
  const [promptCat, setPromptCat] = useState('Wellness')
  const [stickerCat, setStickerCat] = useState('Feelings')
  const [saved, setSaved] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const editorRef = useRef<HTMLDivElement>(null)
  const savedTimer = useRef<ReturnType<typeof setTimeout>>()

  const todayStr = (() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  })()

  const d = new Date(date + 'T00:00:00')
  const isToday = date === todayStr
  const dateLabel = isToday
    ? `Today, ${MONTHS[d.getMonth()]} ${d.getDate()}`
    : `${MONTHS[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`

  useEffect(() => {
    if (entry && editorRef.current) {
      if (Array.isArray(entry.content) && entry.content.length > 0) {
        editorRef.current.innerHTML = entry.content.map(block => {
          if (block.type === 'prompt') return `<span class="${styles.promptText}">${block.value}</span><br>`
          if (block.type === 'sticker') return `<span class="${styles.stickerInline}">${block.value}</span>`
          const color = block.color && block.color !== '#2D2D2D' ? ` style="color:${block.color}"` : ''
          return `<span${color}>${block.value}</span>`
        }).join('')
      } else if (entry.plain_text) {
        editorRef.current.textContent = entry.plain_text
      }
    }
  }, [entry])

  useEffect(() => {
    setWord(entry?.word_of_day ?? '')
  }, [entry, date])

  const getEditorState = useCallback(() => {
    if (!editorRef.current) return { content: [] as JournalBlock[], plainText: '', hasStickers: false }

    const blocks: JournalBlock[] = []
    let plainText = ''
    let hasStickers = false

    const walk = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent ?? ''
        if (text) {
          const parent = node.parentElement
          const color = parent?.style?.color || '#2D2D2D'
          blocks.push({ type: 'text', value: text, color })
          plainText += text
        }
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as HTMLElement
        if (el.classList.contains(styles.promptText)) {
          blocks.push({ type: 'prompt', value: el.textContent ?? '' })
          plainText += el.textContent ?? ''
        } else if (el.classList.contains(styles.stickerInline)) {
          blocks.push({ type: 'sticker', value: el.textContent ?? '' })
          hasStickers = true
        } else if (el.tagName === 'BR') {
          blocks.push({ type: 'text', value: '\n' })
          plainText += '\n'
        } else {
          el.childNodes.forEach(walk)
          if (el.tagName === 'DIV' || el.tagName === 'P') {
            blocks.push({ type: 'text', value: '\n' })
            plainText += '\n'
          }
        }
      }
    }
    editorRef.current.childNodes.forEach(walk)
    return { content: blocks, plainText: plainText.trim(), hasStickers }
  }, [])

  const triggerAutoSave = useCallback(() => {
    const { content, plainText, hasStickers } = getEditorState()
    autoSave(date, word, content, plainText, hasStickers)
    clearTimeout(savedTimer.current)
    setSaved(false)
    savedTimer.current = setTimeout(() => {
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 2500)
  }, [date, word, autoSave, getEditorState])

  useEffect(() => {
    if (prefillText && editorRef.current) {
      const existing = editorRef.current.textContent ?? ''
      if (!existing.includes(prefillText)) {
        if (existing.trim()) {
          editorRef.current.appendChild(document.createElement('br'))
          editorRef.current.appendChild(document.createElement('br'))
        }
        const span = document.createElement('span')
        span.className = styles.promptText
        span.textContent = prefillText
        editorRef.current.appendChild(span)
        editorRef.current.appendChild(document.createElement('br'))
        editorRef.current.appendChild(document.createElement('br'))
        placeCaretAtEnd(editorRef.current)
        triggerAutoSave()
      }
    }
  }, [prefillText, triggerAutoSave])

  const handleBack = async () => {
    const { content, plainText, hasStickers } = getEditorState()
    if (plainText || word) {
      await flushSave(date, word, content, plainText, hasStickers)
    }
    onBack()
  }

  const togglePanel = (panel: PanelType) => {
    setActivePanel(prev => prev === panel ? null : panel)
  }

  const insertPrompt = (text: string) => {
    if (!editorRef.current) return
    const span = document.createElement('span')
    span.className = styles.promptText
    span.textContent = text
    editorRef.current.appendChild(span)
    editorRef.current.appendChild(document.createElement('br'))
    editorRef.current.appendChild(document.createElement('br'))
    editorRef.current.focus()
    placeCaretAtEnd(editorRef.current)
    triggerAutoSave()
    setActivePanel(null)
  }

  const selectColor = (hex: string) => {
    setActiveColor(hex)
    document.execCommand('foreColor', false, hex)
    editorRef.current?.focus()
  }

  const insertSticker = (emoji: string) => {
    if (!editorRef.current) return
    const span = document.createElement('span')
    span.className = styles.stickerInline
    span.textContent = emoji

    const sel = window.getSelection()
    if (sel && sel.rangeCount > 0 && editorRef.current.contains(sel.anchorNode)) {
      const range = sel.getRangeAt(0)
      range.deleteContents()
      range.insertNode(span)
      range.setStartAfter(span)
      range.collapse(true)
      sel.removeAllRanges()
      sel.addRange(range)
    } else {
      editorRef.current.appendChild(span)
    }
    triggerAutoSave()
    editorRef.current.focus()
  }

  return (
    <div className={styles.page}>
      <div className={styles.topSection}>
        <svg className={styles.decoLeft} width="32" height="50" viewBox="0 0 32 50" fill="none">
          <path d="M16 48 C15 38, 12 28, 16 8" stroke="#7EA87A" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6"/>
          <ellipse cx="10" cy="18" rx="8" ry="5" transform="rotate(-30, 10, 18)" fill="#B89ED0" opacity="0.5"/>
          <ellipse cx="22" cy="12" rx="7" ry="4" transform="rotate(20, 22, 12)" fill="#D4C4E8" opacity="0.5"/>
          <ellipse cx="12" cy="6" rx="6" ry="4" transform="rotate(-10, 12, 6)" fill="#D4C4E8" opacity="0.4"/>
        </svg>
        <svg className={styles.decoRight} width="32" height="50" viewBox="0 0 32 50" fill="none">
          <path d="M16 48 C17 38, 20 28, 16 8" stroke="#7EA87A" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6"/>
          <ellipse cx="22" cy="18" rx="8" ry="5" transform="rotate(30, 22, 18)" fill="#D4C4E8" opacity="0.5"/>
          <ellipse cx="10" cy="12" rx="7" ry="4" transform="rotate(-20, 10, 12)" fill="#B89ED0" opacity="0.5"/>
          <ellipse cx="20" cy="6" rx="6" ry="4" transform="rotate(10, 20, 6)" fill="#D4C4E8" opacity="0.4"/>
        </svg>

        <div className={styles.topNav}>
          <button className={styles.back} onClick={handleBack}>&#8592;</button>
          <button className={styles.dateBtn} onClick={onDateClick}>{dateLabel}</button>
          <div className={styles.spacer} />
          <span className={`${styles.savedBadge} ${saved ? styles.savedVisible : ''}`}>&#10003; Saved</span>
          {onDelete && entry && (
            <button className={styles.deleteBtn} onClick={() => setConfirmDelete(true)}>🗑</button>
          )}
          <OrchidLogo size={34} />
        </div>

        <div className={styles.wordArea}>
          <input
            type="text"
            className={styles.wordInput}
            value={word}
            onChange={e => { setWord(e.target.value); triggerAutoSave() }}
            placeholder="One word for today..."
            maxLength={30}
          />
          <div className={styles.wordUnderline} />
        </div>
      </div>

      <div className={styles.writingArea}>
        <div
          ref={editorRef}
          className={styles.editor}
          contentEditable
          data-placeholder="What's on your mind?"
          onInput={triggerAutoSave}
          style={{ color: activeColor }}
        />
      </div>

      <div className={styles.toolbar}>
        <button className={`${styles.toolBtn} ${activePanel === 'prompts' ? styles.toolBtnActive : ''}`} onClick={() => togglePanel('prompts')}>
          <span className={styles.toolIcon}>💡</span> Prompts
        </button>
        <button className={`${styles.toolBtn} ${activePanel === 'colors' ? styles.toolBtnActive : ''}`} onClick={() => togglePanel('colors')}>
          <span className={styles.toolIcon}>🎨</span>
          <span className={styles.colorDot} style={{ background: activeColor }} />
        </button>
        <button className={`${styles.toolBtn} ${activePanel === 'stickers' ? styles.toolBtnActive : ''}`} onClick={() => togglePanel('stickers')}>
          <span className={styles.toolIcon}>😊</span> Stickers
        </button>
        {activePanel && (
          <button className={styles.panelCollapse} onClick={() => setActivePanel(null)}>&#8744;</button>
        )}
      </div>

      {activePanel === 'prompts' && (
        <div className={styles.panel}>
          <div className={styles.panelCats}>
            {Object.keys(JOURNAL_PROMPTS).map(cat => (
              <button key={cat} className={`${styles.catBtn} ${cat === promptCat ? styles.catBtnActive : ''}`} onClick={() => setPromptCat(cat)}>{cat}</button>
            ))}
          </div>
          <div className={styles.promptList}>
            {JOURNAL_PROMPTS[promptCat].map(p => (
              <div key={p} className={styles.promptItem} onClick={() => insertPrompt(p)}>{p}</div>
            ))}
          </div>
        </div>
      )}

      {activePanel === 'colors' && (
        <div className={styles.panel}>
          <div className={styles.colorGrid}>
            {JOURNAL_COLORS.map(c => (
              <div
                key={c.hex}
                className={`${styles.colorSwatch} ${c.hex === activeColor ? styles.colorSwatchActive : ''}`}
                style={{ background: c.hex }}
                title={c.name}
                onClick={() => selectColor(c.hex)}
              />
            ))}
          </div>
        </div>
      )}

      {activePanel === 'stickers' && (
        <div className={styles.panel}>
          <div className={styles.panelCats}>
            {Object.keys(JOURNAL_STICKERS).map(cat => (
              <button key={cat} className={`${styles.catBtn} ${cat === stickerCat ? styles.catBtnActive : ''}`} onClick={() => setStickerCat(cat)}>{cat}</button>
            ))}
          </div>
          <div className={styles.stickerGrid}>
            {JOURNAL_STICKERS[stickerCat].map(s => (
              <div key={s} className={styles.sticker} onClick={() => insertSticker(s)}>{s}</div>
            ))}
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmDelete}
        icon="🌻"
        title="Delete this entry?"
        message="This mood entry will be removed from your garden. This can't be undone."
        confirmLabel="Delete"
        cancelLabel="Keep it"
        onConfirm={() => {
          if (onDelete && entry) {
            onDelete(entry.id)
            setConfirmDelete(false)
            onBack()
          }
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  )
}

function placeCaretAtEnd(el: HTMLElement) {
  const range = document.createRange()
  range.selectNodeContents(el)
  range.collapse(false)
  const sel = window.getSelection()
  sel?.removeAllRanges()
  sel?.addRange(range)
}
