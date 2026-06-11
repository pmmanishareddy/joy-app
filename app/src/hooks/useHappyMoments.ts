import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import type { HappyMoment } from '../types/happyMoments'

export function useHappyMoments(userId: string | undefined) {
  const [moments, setMoments] = useState<HappyMoment[]>([])
  const [loading, setLoading] = useState(true)

  const fetchMoments = useCallback(async () => {
    if (!userId) { setLoading(false); return }
    const { data } = await supabase
      .from('happy_moments')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(50)

    setMoments(data ?? [])
    setLoading(false)
  }, [userId])

  useEffect(() => { fetchMoments() }, [fetchMoments])

  const addMoment = useCallback(async (text: string) => {
    if (!userId || !text.trim()) return
    await supabase.from('happy_moments').insert({
      user_id: userId,
      text: text.trim(),
    })
    await fetchMoments()
  }, [userId, fetchMoments])

  const deleteMoment = useCallback(async (id: string) => {
    await supabase.from('happy_moments').delete().eq('id', id)
    setMoments(prev => prev.filter(m => m.id !== id))
  }, [])

  const getRecentTexts = useCallback((count = 10): string[] => {
    return moments.slice(0, count).map(m => m.text)
  }, [moments])

  return { moments, loading, addMoment, deleteMoment, getRecentTexts, refetch: fetchMoments }
}
