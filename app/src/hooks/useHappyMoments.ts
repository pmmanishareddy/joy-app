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
    const now = new Date()
    const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    const { error } = await supabase.from('happy_moments').insert({
      user_id: userId,
      moment: text.trim(),
      date: dateStr,
    })
    if (error) console.error('[HappyMoments] insert error:', error)
    await fetchMoments()
  }, [userId, fetchMoments])

  const deleteMoment = useCallback(async (id: string) => {
    await supabase.from('happy_moments').delete().eq('id', id)
    setMoments(prev => prev.filter(m => m.id !== id))
  }, [])

  const getRecentTexts = useCallback((count = 10): string[] => {
    return moments.slice(0, count).map(m => m.moment)
  }, [moments])

  return { moments, loading, addMoment, deleteMoment, getRecentTexts, refetch: fetchMoments }
}
