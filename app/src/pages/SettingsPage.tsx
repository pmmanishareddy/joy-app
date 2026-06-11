import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import Chip from '../components/ui/Chip'
import SelectCard from '../components/ui/SelectCard'
import InputField from '../components/ui/InputField'
import Button from '../components/ui/Button'
import styles from './SettingsPage.module.css'

const AGE_RANGES = [
  { label: '18-24', value: 21 },
  { label: '25-34', value: 30 },
  { label: '35-44', value: 40 },
  { label: '45-54', value: 50 },
  { label: '55-64', value: 60 },
  { label: '65+', value: 70 },
]
const GENDERS = ['Female', 'Male', 'Non-binary', 'Prefer not to say']
const OCCUPATIONS = ['Student', 'Engineer', 'Teacher', 'Designer', 'Healthcare', 'Sales', 'Homemaker', 'Freelancer', 'Other']
const WORK_TIMINGS = ['9-5', 'Shift work', 'Flexible', 'Freelance', 'Not working']
const WAKE_TIMES = ['Before 6am', '6-8am', '8-10am', 'After 10am']
const WORK_PERIODS = ['Morning', 'Afternoon', 'Evening', 'Varies', "I don't currently"]
const WIND_DOWN = ['8pm', '9pm', '10pm', '11pm', 'After midnight']
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const EXERCISE_FREQ = ['Most days', 'A few times a week', 'When I remember to']

const ACTIVITIES = [
  { label: 'Reading or learning', icon: '📚' },
  { label: 'Music or podcasts', icon: '🎧' },
  { label: 'Being outdoors', icon: '⛰️' },
  { label: 'Cooking or baking', icon: '🍲' },
  { label: 'Gaming', icon: '🎮' },
  { label: 'Art or crafting', icon: '🎨' },
  { label: 'Sports or fitness', icon: '🏃' },
  { label: 'Writing or journaling', icon: '📝' },
  { label: 'Hanging out with people', icon: '👥' },
  { label: 'Animals or pets', icon: '🐾' },
  { label: 'Gardening or plants', icon: '🪴' },
  { label: 'Movies or TV', icon: '🍿' },
  { label: 'Dancing', icon: '💃' },
  { label: 'Volunteering or helping', icon: '🤝' },
  { label: 'Exploring new places', icon: '🧭' },
]

const STRESSORS = [
  'Work or career pressure',
  'Money or financial stress',
  'Relationship struggles',
  'Family dynamics',
  'Health concerns',
  'Loneliness or isolation',
  'Feeling stuck or unmotivated',
  'Grief or loss',
  'Parenting challenges',
  'School or academic pressure',
  'Uncertainty about the future',
  "I'm actually doing okay right now",
]

const COPING = [
  'I vent to someone',
  'I go quiet and internalize',
  'I try to fix it immediately',
  'I distract myself',
  'I get snappy (and then feel bad)',
  'I journal or reflect',
  "I honestly don't know",
]

const PEOPLE = [
  { label: 'A close friend or two', icon: '👫' },
  { label: 'My partner or spouse', icon: '💑' },
  { label: 'My family', icon: '👨‍👩‍👧' },
  { label: 'My pet(s)', icon: '🐕' },
  { label: 'Honestly, myself', icon: '🧘' },
  { label: 'A mix — depends on the day', icon: '🔄' },
]

const TIMES = [
  { label: 'Early morning', subtitle: 'Before the world wakes up', icon: '🌅' },
  { label: 'Daytime', subtitle: "When I'm in my groove", icon: '☀️' },
  { label: 'Evening', subtitle: 'When I can finally relax', icon: '🌇' },
  { label: 'Late night', subtitle: "When it's quiet and mine", icon: '🌙' },
]

interface ProfileData {
  name: string
  age: number
  gender: string
  occupation: string
  work_timings: string
  wake_time_range: string
  work_period: string
  wind_down_time: string
  work_days: string[]
  regular_rhythms: string[]
  exercise_frequency: string
  happy_activities: string[]
  people_comfort: string
  favorite_time_of_day: string
  favorite_time_reason: string
  heavy_stressors: string[]
  daily_irritants: string[]
  coping_style: string
  mood_icon: string
}

type Section = 'basics' | 'routine' | 'activities' | 'stressors' | 'comfort' | null

export default function SettingsPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [expanded, setExpanded] = useState<Section>(null)
  const [signingOut, setSigningOut] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState('')
  const savedTimer = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    if (!user) return
    supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setProfile({
            name: data.name,
            age: data.age,
            gender: data.gender ?? '',
            occupation: data.occupation,
            work_timings: data.work_timings,
            wake_time_range: data.wake_time_range,
            work_period: data.work_period,
            wind_down_time: data.wind_down_time,
            work_days: data.work_days ?? [],
            regular_rhythms: data.regular_rhythms ?? [],
            exercise_frequency: data.exercise_frequency ?? '',
            happy_activities: data.happy_activities ?? [],
            people_comfort: data.people_comfort,
            favorite_time_of_day: data.favorite_time_of_day,
            favorite_time_reason: data.favorite_time_reason ?? '',
            heavy_stressors: data.heavy_stressors ?? [],
            daily_irritants: data.daily_irritants ?? [],
            coping_style: data.coping_style,
            mood_icon: data.mood_icon,
          })
        }
        setLoading(false)
      })
  }, [user])

  const update = (patch: Partial<ProfileData>) => {
    setProfile(prev => prev ? { ...prev, ...patch } : prev)
  }

  const handleSave = async () => {
    if (!user || !profile) return
    setSaving(true)
    await supabase
      .from('profiles')
      .update({
        ...profile,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)
    setSaving(false)
    setSaved(true)
    clearTimeout(savedTimer.current)
    savedTimer.current = setTimeout(() => setSaved(false), 2500)
  }

  const handleSignOut = async () => {
    setSigningOut(true)
    await supabase.auth.signOut()
  }

  const handleDeleteAccount = async () => {
    setDeleting(true)
    setDeleteError('')
    const { error } = await supabase.functions.invoke('delete-account')
    if (error) {
      setDeleteError('Something went wrong. Please try again.')
      setDeleting(false)
      return
    }
    await supabase.auth.signOut()
  }

  const toggleSection = (section: Section) => {
    setExpanded(prev => prev === section ? null : section)
  }

  if (loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loader}>
          <div className={styles.spinner} />
        </div>
      </div>
    )
  }

  if (!profile) return null

  const OKAY = "I'm actually doing okay right now"
  const stressorAtMax = profile.heavy_stressors.filter(x => x !== OKAY).length >= 3

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <button className={styles.back} onClick={() => navigate('/')}>&#8592;</button>
        <h1 className={styles.title}>Settings</h1>
        <div className={styles.headerRight}>
          {saved && <span className={styles.savedBadge}>Saved</span>}
        </div>
      </div>

      <div className={styles.content}>
        {/* Basics */}
        <button className={styles.sectionHeader} onClick={() => toggleSection('basics')}>
          <span className={styles.sectionTitle}>Basics</span>
          <span className={styles.sectionSummary}>{profile.name}, {AGE_RANGES.find(a => a.value === profile.age)?.label ?? ''}</span>
          <span className={styles.chevron}>{expanded === 'basics' ? '▴' : '▾'}</span>
        </button>
        {expanded === 'basics' && (
          <div className={styles.sectionBody}>
            <div className={styles.field}>
              <InputField
                label="Name"
                value={profile.name}
                onChange={e => update({ name: e.target.value.replace(/[^a-zA-Z\s]/g, '') })}
                maxLength={30}
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Age range</label>
              <div className={styles.chipGrid}>
                {AGE_RANGES.map(a => (
                  <Chip key={a.label} label={a.label} selected={profile.age === a.value} onClick={() => update({ age: a.value })} />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Gender</label>
              <div className={styles.chipGrid}>
                {GENDERS.map(g => (
                  <Chip key={g} label={g} selected={profile.gender === g} onClick={() => update({ gender: profile.gender === g ? '' : g })} />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Occupation</label>
              <div className={styles.chipGrid}>
                {OCCUPATIONS.map(o => (
                  <Chip
                    key={o}
                    label={o}
                    selected={o === 'Other' ? profile.occupation !== '' && !OCCUPATIONS.slice(0, -1).includes(profile.occupation) : profile.occupation === o}
                    onClick={() => update({ occupation: o === 'Other' ? 'Other' : o })}
                  />
                ))}
              </div>
              {profile.occupation !== '' && !OCCUPATIONS.slice(0, -1).includes(profile.occupation) && (
                <div style={{ marginTop: 8 }}>
                  <InputField
                    placeholder="What do you do?"
                    value={profile.occupation === 'Other' ? '' : profile.occupation}
                    onChange={e => update({ occupation: e.target.value || 'Other' })}
                    maxLength={50}
                  />
                </div>
              )}
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Work timings</label>
              <div className={styles.chipGrid}>
                {WORK_TIMINGS.map(w => (
                  <Chip key={w} label={w} selected={profile.work_timings === w} onClick={() => update({ work_timings: w })} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Routine */}
        <button className={styles.sectionHeader} onClick={() => toggleSection('routine')}>
          <span className={styles.sectionTitle}>Daily routine</span>
          <span className={styles.sectionSummary}>Wake {profile.wake_time_range}, wind down {profile.wind_down_time}</span>
          <span className={styles.chevron}>{expanded === 'routine' ? '▴' : '▾'}</span>
        </button>
        {expanded === 'routine' && (
          <div className={styles.sectionBody}>
            <div className={styles.field}>
              <label className={styles.label}>I wake up around...</label>
              <div className={styles.chipGrid}>
                {WAKE_TIMES.map(t => (
                  <Chip key={t} label={t} selected={profile.wake_time_range === t} onClick={() => update({ wake_time_range: t })} />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>I work or study...</label>
              <div className={styles.chipGrid}>
                {WORK_PERIODS.map(p => (
                  <Chip key={p} label={p} selected={profile.work_period === p} onClick={() => update({ work_period: p })} />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>I wind down around...</label>
              <div className={styles.chipGrid}>
                {WIND_DOWN.map(t => (
                  <Chip key={t} label={t} selected={profile.wind_down_time === t} onClick={() => update({ wind_down_time: t })} />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Work/study days</label>
              <div className={styles.chipGrid}>
                {DAYS.map(d => (
                  <Chip key={d} label={d} selected={profile.work_days.includes(d)} onClick={() => {
                    const days = profile.work_days.includes(d)
                      ? profile.work_days.filter(x => x !== d)
                      : [...profile.work_days, d]
                    update({ work_days: days })
                  }} />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Exercise frequency</label>
              <div className={styles.chipGrid}>
                {EXERCISE_FREQ.map(f => (
                  <Chip key={f} label={f} selected={profile.exercise_frequency === f} onClick={() => update({ exercise_frequency: f })} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Activities & Rhythms */}
        <button className={styles.sectionHeader} onClick={() => toggleSection('activities')}>
          <span className={styles.sectionTitle}>What lights you up</span>
          <span className={styles.sectionSummary}>{profile.happy_activities.length} activities</span>
          <span className={styles.chevron}>{expanded === 'activities' ? '▴' : '▾'}</span>
        </button>
        {expanded === 'activities' && (
          <div className={styles.sectionBody}>
            <div className={styles.field}>
              <label className={styles.label}>Activities that make you feel like yourself</label>
              <div className={styles.chipGrid}>
                {ACTIVITIES.map(a => (
                  <Chip
                    key={a.label}
                    label={a.label}
                    icon={a.icon}
                    selected={profile.happy_activities.includes(a.label)}
                    onClick={() => {
                      const arr = profile.happy_activities.includes(a.label)
                        ? profile.happy_activities.filter(x => x !== a.label)
                        : [...profile.happy_activities, a.label]
                      update({ happy_activities: arr })
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Stressors & Coping */}
        <button className={styles.sectionHeader} onClick={() => toggleSection('stressors')}>
          <span className={styles.sectionTitle}>Stressors & coping</span>
          <span className={styles.sectionSummary}>{profile.heavy_stressors.length} stressors</span>
          <span className={styles.chevron}>{expanded === 'stressors' ? '▴' : '▾'}</span>
        </button>
        {expanded === 'stressors' && (
          <div className={styles.sectionBody}>
            <div className={styles.field}>
              <label className={styles.label}>What feels heaviest right now (up to 3)</label>
              <div className={styles.chipGrid}>
                {STRESSORS.map(s => {
                  const selected = profile.heavy_stressors.includes(s)
                  const dimmed = !selected && stressorAtMax && s !== OKAY
                  return (
                    <Chip key={s} label={s} selected={selected} dimmed={dimmed} onClick={() => {
                      if (s === OKAY) {
                        update({ heavy_stressors: profile.heavy_stressors.includes(OKAY) ? [] : [OKAY] })
                        return
                      }
                      if (profile.heavy_stressors.includes(s)) {
                        update({ heavy_stressors: profile.heavy_stressors.filter(x => x !== s) })
                        return
                      }
                      const without = profile.heavy_stressors.filter(x => x !== OKAY)
                      if (without.length >= 3) return
                      update({ heavy_stressors: [...without, s] })
                    }} />
                  )
                })}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>When something bothers you, what do you usually do?</label>
              <div className={styles.cardStack}>
                {COPING.map(c => (
                  <SelectCard key={c} label={c} selected={profile.coping_style === c} onClick={() => update({ coping_style: c })} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* People & Time */}
        <button className={styles.sectionHeader} onClick={() => toggleSection('comfort')}>
          <span className={styles.sectionTitle}>People & time</span>
          <span className={styles.sectionSummary}>{profile.favorite_time_of_day}</span>
          <span className={styles.chevron}>{expanded === 'comfort' ? '▴' : '▾'}</span>
        </button>
        {expanded === 'comfort' && (
          <div className={styles.sectionBody}>
            <div className={styles.field}>
              <label className={styles.label}>Who do you feel most yourself around?</label>
              <div className={styles.cardStack}>
                {PEOPLE.map(p => (
                  <SelectCard
                    key={p.label}
                    label={p.label}
                    icon={p.icon}
                    selected={profile.people_comfort === p.label}
                    onClick={() => update({ people_comfort: p.label })}
                  />
                ))}
              </div>
            </div>
            <div className={styles.field}>
              <label className={styles.label}>Favorite part of the day</label>
              <div className={styles.cardStack}>
                {TIMES.map(t => (
                  <SelectCard
                    key={t.label}
                    label={t.label}
                    subtitle={t.subtitle}
                    icon={t.icon}
                    selected={profile.favorite_time_of_day === t.label}
                    onClick={() => update({ favorite_time_of_day: t.label })}
                  />
                ))}
              </div>
            </div>
            {profile.favorite_time_of_day && (
              <div className={styles.field}>
                <InputField
                  label="What makes that time special?"
                  value={profile.favorite_time_reason}
                  onChange={e => update({ favorite_time_reason: e.target.value })}
                  maxLength={100}
                />
              </div>
            )}
          </div>
        )}

        <div className={styles.actions}>
          <Button variant="primary" fullWidth onClick={handleSave} loading={saving}>
            Save changes
          </Button>
        </div>

        <div className={styles.meetJoySection}>
          <button className={styles.meetJoy} onClick={() => navigate('/welcome')}>
            Meet Joy again
          </button>
        </div>

        <div className={styles.signOutSection}>
          <button className={styles.signOut} onClick={handleSignOut} disabled={signingOut}>
            {signingOut ? 'Signing out...' : 'Sign out'}
          </button>
        </div>

        <div className={styles.deleteSection}>
          <button className={styles.deleteBtn} onClick={() => setShowDeleteConfirm(true)}>
            Delete my account
          </button>
        </div>
      </div>

      {showDeleteConfirm && (
        <div className={styles.overlay} onClick={() => !deleting && setShowDeleteConfirm(false)}>
          <div className={styles.dialog} onClick={e => e.stopPropagation()}>
            <h3 className={styles.dialogTitle}>Delete your account?</h3>
            <p className={styles.dialogText}>
              This will permanently delete your profile, journal entries, mood data, and everything associated with your account. This cannot be undone.
            </p>
            {deleteError && <p className={styles.dialogError}>{deleteError}</p>}
            <div className={styles.dialogActions}>
              <button
                className={styles.dialogCancel}
                onClick={() => setShowDeleteConfirm(false)}
                disabled={deleting}
              >
                Keep my account
              </button>
              <button
                className={styles.dialogDelete}
                onClick={handleDeleteAccount}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Yes, delete everything'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
