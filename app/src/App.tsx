import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import { useProfile } from './hooks/useProfile'
import AuthPage from './pages/AuthPage'
import OnboardingPage from './pages/OnboardingPage'
import WelcomePage from './pages/WelcomePage'
import HomePage from './pages/HomePage'
import OneThingPage from './pages/OneThingPage'
import JournalPage from './pages/JournalPage'
import SettingsPage from './pages/SettingsPage'
import BreathePage from './pages/BreathePage'
import HappyMomentsPage from './pages/HappyMomentsPage'

function AppRoutes() {
  const { user, loading: authLoading } = useAuth()
  const { profile, loading: profileLoading, refetch: refetchProfile } = useProfile(user?.id)
  const [welcomeSeen, setWelcomeSeen] = useState(() => localStorage.getItem('joy_welcome_seen') === '1')

  if (authLoading || (user && profileLoading)) {
    return <div style={{ minHeight: '100dvh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--joy-bg)' }}>
      <div style={{ width: 32, height: 32, border: '3px solid var(--joy-primary-light)', borderTopColor: 'var(--joy-primary)', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
    </div>
  }

  if (!user) {
    return (
      <Routes>
        <Route path="*" element={<AuthPage />} />
      </Routes>
    )
  }

  if (!profile?.onboarding_complete) {
    return (
      <Routes>
        <Route path="/onboarding" element={<OnboardingPage onComplete={refetchProfile} />} />
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    )
  }

  if (!welcomeSeen) {
    return (
      <Routes>
        <Route path="*" element={<WelcomePage onComplete={() => setWelcomeSeen(true)} />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/one-thing" element={<OneThingPage />} />
      <Route path="/journal" element={<JournalPage />} />
      <Route path="/breathe" element={<BreathePage />} />
      <Route path="/happy-moments" element={<HappyMomentsPage />} />
      <Route path="/welcome" element={<WelcomePage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
