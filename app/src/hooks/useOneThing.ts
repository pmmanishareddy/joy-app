import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '../lib/supabase'
import { OT_DEMO_SUGGESTIONS } from '../types/oneThing'
import type { Feeling } from '../types/mood'
import type { OneThingEntry, OneThingSuggestion } from '../types/oneThing'

const MAX_PER_DAY = 3

function pickDemoSuggestion(
  feeling: Feeling | null,
  usedIndices: number[]
): OneThingSuggestion {
  let pool = OT_DEMO_SUGGESTIONS.map((s, i) => ({ ...s, _idx: i }))
    .filter(s => !usedIndices.includes(s._idx))

  if (feeling) {
    const tagged = pool.filter(s => s.tags.includes(feeling))
    if (tagged.length > 0) pool = tagged
  }

  if (pool.length === 0) {
    pool = OT_DEMO_SUGGESTIONS.map((s, i) => ({ ...s, _idx: i }))
  }

  const pick = pool[Math.floor(Math.random() * pool.length)]
  usedIndices.push(pick._idx)
  return pick
}

export function useOneThing(userId: string | undefined) {
  const [todayEntry, setTodayEntry] = useState<OneThingEntry | null>(null)
  const [completedCount, setCompletedCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [suggesting, setSuggesting] = useState(false)
  const usedIndicesRef = useRef<number[]>([])

  const todayStr = (() => {
    const now = new Date()
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  })()

  const fetchToday = useCallback(async () => {
    if (!userId) { setLoading(false); return }

    const { data: activeData } = await supabase
      .from('one_thing_entries')
      .select('*')
      .eq('user_id', userId)
      .eq('date', todayStr)
      .eq('status', 'active')
      .limit(1)
      .single()

    const { count } = await supabase
      .from('one_thing_entries')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('date', todayStr)
      .eq('status', 'completed')

    setTodayEntry(activeData ?? null)
    setCompletedCount(count ?? 0)
    setLoading(false)
  }, [userId, todayStr])

  useEffect(() => { fetchToday() }, [fetchToday])

  const previousSuggestionsRef = useRef<string[]>([])

  const getSuggestion = useCallback(async (
    userInput: string,
    feeling: Feeling | null,
  ): Promise<OneThingSuggestion | 'crisis'> => {
    setSuggesting(true)

    try {
      const { data, error } = await supabase.functions.invoke('suggest-one-thing', {
        body: { userInput, feeling, previousSuggestions: previousSuggestionsRef.current },
      })

      if (error || data?.fallback) throw new Error('Edge function unavailable')

      if (data?.crisis) {
        setSuggesting(false)
        return 'crisis'
      }

      const suggestion: OneThingSuggestion = {
        suggestion: data.suggestion,
        why: data.why,
        est_minutes: data.est_minutes,
        tags: feeling ? [feeling] : [],
      }
      previousSuggestionsRef.current.push(suggestion.suggestion)
      setSuggesting(false)
      return suggestion
    } catch (err) {
      console.error('[One Thing] AI call failed:', err)
      setSuggesting(false)
      return { suggestion: 'AI unavailable — check console.', why: '', est_minutes: 0, tags: [] }
    }
  }, [])

  const saveEntry = useCallback(async (
    suggestion: string,
    why: string,
    estMinutes: number,
    userInput: string,
    feeling: Feeling | null,
    isCustom = false,
  ) => {
    if (!userId) return

    await supabase
      .from('one_thing_entries')
      .insert({
        user_id: userId,
        date: todayStr,
        user_input: userInput,
        feeling,
        suggestion,
        why,
        est_minutes: estMinutes,
        is_custom: isCustom,
        status: 'active',
      })

    await fetchToday()
  }, [userId, todayStr, fetchToday])

  const completeEntry = useCallback(async () => {
    if (!todayEntry) return

    await supabase
      .from('one_thing_entries')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('id', todayEntry.id)

    await fetchToday()
  }, [todayEntry, fetchToday])

  const replaceEntry = useCallback(async () => {
    if (!todayEntry) return

    await supabase
      .from('one_thing_entries')
      .update({
        status: 'replaced',
        updated_at: new Date().toISOString(),
      })
      .eq('id', todayEntry.id)

    usedIndicesRef.current = []
    previousSuggestionsRef.current = []
    setTodayEntry(null)
  }, [todayEntry])

  const resetUsedSuggestions = useCallback(() => {
    usedIndicesRef.current = []
    previousSuggestionsRef.current = []
  }, [])

  const canDoAnother = completedCount < MAX_PER_DAY

  return {
    todayEntry,
    completedCount,
    canDoAnother,
    loading,
    suggesting,
    getSuggestion,
    saveEntry,
    completeEntry,
    replaceEntry,
    resetUsedSuggestions,
    refetch: fetchToday,
  }
}
