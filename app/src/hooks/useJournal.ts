import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '../lib/supabase'
import type { JournalEntry, JournalBlock } from '../types/journal'

function getWeekDates(offset: number): string[] {
  const today = new Date()
  const dates: string[] = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(today.getDate() + offset * 7 - i)
    dates.push(
      `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    )
  }
  return dates
}

export function useJournal(userId: string | undefined) {
  const [entries, setEntries] = useState<JournalEntry[]>([])
  const [weekOffset, setWeekOffset] = useState(0)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const saveTimer = useRef<ReturnType<typeof setTimeout>>()

  const weekDates = getWeekDates(weekOffset)
  const startDate = weekDates[0]
  const endDate = weekDates[6]

  const fetchWeek = useCallback(async () => {
    if (!userId) { setLoading(false); return }

    const { data } = await supabase
      .from('journal_entries')
      .select('*')
      .eq('user_id', userId)
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: false })

    setEntries(data ?? [])
    setLoading(false)
  }, [userId, startDate, endDate])

  useEffect(() => { fetchWeek() }, [fetchWeek])

  const getEntry = useCallback(async (date: string): Promise<JournalEntry | null> => {
    if (!userId) return null

    const { data } = await supabase
      .from('journal_entries')
      .select('*')
      .eq('user_id', userId)
      .eq('date', date)
      .limit(1)
      .single()

    return data ?? null
  }, [userId])

  const saveEntry = useCallback(async (
    date: string,
    wordOfDay: string,
    content: JournalBlock[],
    plainText: string,
    hasStickers: boolean,
  ) => {
    if (!userId) return

    setSaving(true)

    await supabase
      .from('journal_entries')
      .upsert(
        {
          user_id: userId,
          date,
          word_of_day: wordOfDay || null,
          content,
          plain_text: plainText,
          has_stickers: hasStickers,
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id,date' }
      )

    setSaving(false)
  }, [userId])

  const autoSave = useCallback((
    date: string,
    wordOfDay: string,
    content: JournalBlock[],
    plainText: string,
    hasStickers: boolean,
  ) => {
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      saveEntry(date, wordOfDay, content, plainText, hasStickers)
    }, 2000)
  }, [saveEntry])

  const flushSave = useCallback(async (
    date: string,
    wordOfDay: string,
    content: JournalBlock[],
    plainText: string,
    hasStickers: boolean,
  ) => {
    clearTimeout(saveTimer.current)
    await saveEntry(date, wordOfDay, content, plainText, hasStickers)
  }, [saveEntry])

  const changeWeek = useCallback((delta: number) => {
    if (weekOffset + delta > 0) return
    setWeekOffset(prev => prev + delta)
  }, [weekOffset])

  const jumpToDate = useCallback((date: string) => {
    const target = new Date(date + 'T00:00:00')
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const diffMs = target.getTime() - today.getTime()
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
    let offset = Math.floor(diffDays / 7)
    if (diffDays < 0 && diffDays % 7 !== 0) offset--
    setWeekOffset(offset)
  }, [])

  const weekLabel = (() => {
    if (weekOffset === 0) return 'This Week'
    if (weekOffset === -1) return 'Last Week'
    const s = new Date(startDate + 'T00:00:00')
    const e = new Date(endDate + 'T00:00:00')
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
    return `${months[s.getMonth()]} ${s.getDate()} – ${months[e.getMonth()]} ${e.getDate()}`
  })()

  const deleteEntry = useCallback(async (id: string) => {
    if (!userId) return
    await supabase.from('journal_entries').delete().eq('id', id)
    await fetchWeek()
  }, [userId, fetchWeek])

  return {
    entries,
    weekLabel,
    weekOffset,
    loading,
    saving,
    fetchWeek,
    getEntry,
    autoSave,
    flushSave,
    changeWeek,
    jumpToDate,
    deleteEntry,
  }
}
