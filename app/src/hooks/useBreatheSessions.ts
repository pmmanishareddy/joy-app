import { useCallback } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from './useAuth'

export function useBreatheSessions() {
  const { user } = useAuth()

  const saveSession = useCallback(async (technique: string, durationSeconds: number, cycles: number) => {
    if (!user) return
    await supabase.from('breathe_sessions').insert({
      user_id: user.id,
      technique,
      duration_seconds: durationSeconds,
      cycles,
    })
  }, [user])

  return { saveSession }
}
