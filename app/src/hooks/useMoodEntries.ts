import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { Feeling, MoodEntry } from '../types/mood'

export function useMoodEntries(userId: string | undefined) {
  const [moodMap, setMoodMap] = useState<Record<number, MoodEntry>>({})
  const [loading, setLoading] = useState(true)

  const now = new Date()
  const year = now.getFullYear()
  const month = now.getMonth()

  const fetch = useCallback(async () => {
    if (!userId) { setLoading(false); return }

    const firstDay = `${year}-${String(month + 1).padStart(2, '0')}-01`
    const lastDay = new Date(year, month + 1, 0).getDate()
    const lastDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`

    const { data } = await supabase
      .from('mood_entries')
      .select('*')
      .eq('user_id', userId)
      .gte('date', firstDay)
      .lte('date', lastDate)

    const map: Record<number, MoodEntry> = {}
    if (data) {
      for (const entry of data) {
        const day = new Date(entry.date + 'T00:00:00').getDate()
        map[day] = entry
      }
    }
    setMoodMap(map)
    setLoading(false)
  }, [userId, year, month])

  useEffect(() => { fetch() }, [fetch])

  const saveEntry = async (date: string, feeling: Feeling, note: string) => {
    if (!userId) return
    await supabase
      .from('mood_entries')
      .upsert(
        { user_id: userId, date, feeling, note, updated_at: new Date().toISOString() },
        { onConflict: 'user_id,date' }
      )
    await fetch()
  }

  const today = now.getDate()
  let streakCount = 0
  for (let d = today; d >= 1; d--) {
    if (moodMap[d]) streakCount++
    else break
  }

  const deleteEntry = async (id: string) => {
    await supabase.from('mood_entries').delete().eq('id', id)
    await fetch()
  }

  const updateEntry = async (id: string, feeling: Feeling, note: string) => {
    await supabase
      .from('mood_entries')
      .update({ feeling, note, updated_at: new Date().toISOString() })
      .eq('id', id)
    await fetch()
  }

  return { moodMap, loading, streakCount, saveEntry, deleteEntry, updateEntry, refetch: fetch }
}
