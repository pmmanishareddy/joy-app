import { useEffect, useState, useCallback } from 'react'
import { supabase } from '../lib/supabase'

interface Profile {
  id: string
  name: string
  mood_icon: string
  onboarding_complete: boolean
}

export function useProfile(userId: string | undefined) {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchProfile = useCallback(() => {
    if (!userId) {
      setProfile(null)
      setLoading(false)
      return
    }

    supabase
      .from('profiles')
      .select('id, name, mood_icon, onboarding_complete')
      .eq('id', userId)
      .single()
      .then(({ data }) => {
        setProfile(data)
        setLoading(false)
      })
  }, [userId])

  useEffect(() => { fetchProfile() }, [fetchProfile])

  return { profile, loading, setProfile, refetch: fetchProfile }
}
