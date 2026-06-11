import { useState, FormEvent } from 'react'
import { supabase } from '../lib/supabase'
import OrchidLogo from '../components/ui/OrchidLogo'
import Button from '../components/ui/Button'
import InputField from '../components/ui/InputField'
import styles from './AuthPage.module.css'

function maskEmail(email: string): string {
  const [local, domain] = email.split('@')
  if (!domain) return email
  const visible = local.slice(0, 2)
  return `${visible}${'*'.repeat(Math.max(local.length - 2, 2))}@${domain}`
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [signedUp, setSignedUp] = useState(false)
  const [resending, setResending] = useState(false)
  const [resent, setResent] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)

    if (isLogin) {
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
      if (authError) setError(authError.message)
    } else {
      const { data, error: authError } = await supabase.auth.signUp({ email, password })
      if (authError) {
        setError(authError.message)
      } else if (data.user && !data.session) {
        setSignedUp(true)
      }
    }

    setLoading(false)
  }

  const handleResend = async () => {
    setResending(true)
    setResent(false)
    const { error: resendError } = await supabase.auth.resend({
      type: 'signup',
      email,
    })
    setResending(false)
    if (resendError) {
      setError(resendError.message)
    } else {
      setResent(true)
    }
  }

  const goToLogin = () => {
    setSignedUp(false)
    setIsLogin(true)
    setPassword('')
    setConfirmPassword('')
    setError('')
    setResent(false)
  }

  const handleGoogle = async () => {
    setError('')
    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin },
    })
    if (authError) setError(authError.message)
  }

  if (signedUp) {
    return (
      <div className={styles.page}>
        <div className={styles.content}>
          <OrchidLogo size={80} />
          <h1 className={styles.title}>You're almost there</h1>

          <div className={styles.steps}>
            <div className={styles.step}>
              <span className={styles.stepNum}>1</span>
              <div className={styles.stepText}>
                <span className={styles.stepLabel}>Check your inbox</span>
                <span className={styles.stepDetail}>We sent a link to <strong>{maskEmail(email)}</strong></span>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>2</span>
              <div className={styles.stepText}>
                <span className={styles.stepLabel}>Tap the confirmation link</span>
                <span className={styles.stepDetail}>This verifies your email and activates your account</span>
              </div>
            </div>
            <div className={styles.step}>
              <span className={styles.stepNum}>3</span>
              <div className={styles.stepText}>
                <span className={styles.stepLabel}>Come back and log in</span>
                <span className={styles.stepDetail}>Then we'll get to know you a little</span>
              </div>
            </div>
          </div>

          <Button variant="primary" fullWidth onClick={goToLogin}>
            I've verified — log in
          </Button>

          <div className={styles.resendRow}>
            <span className={styles.resendLabel}>Didn't get the email?</span>
            <button
              type="button"
              className={styles.toggleBtn}
              onClick={handleResend}
              disabled={resending}
            >
              {resending ? 'Sending...' : 'Resend'}
            </button>
          </div>
          {resent && <p className={styles.success}>Email sent again — check your inbox and spam folder.</p>}
          {error && <p className={styles.error}>{error}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <OrchidLogo size={80} />
        <h1 className={styles.title}>Welcome to Joy</h1>
        <p className={styles.subtitle}>How you live shapes how you feel.</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <InputField
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            autoComplete="email"
          />
          <InputField
            type="password"
            placeholder={isLogin ? 'Password' : 'Create a password'}
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={8}
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />
          {!isLogin && (
            <InputField
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              autoComplete="new-password"
            />
          )}

          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" variant="primary" fullWidth loading={loading}>
            {isLogin ? 'Log in' : 'Create account'}
          </Button>
        </form>

        <p className={styles.toggle}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button type="button" className={styles.toggleBtn} onClick={() => { setIsLogin(!isLogin); setError(''); setConfirmPassword('') }}>
            {isLogin ? 'Sign Up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  )
}
