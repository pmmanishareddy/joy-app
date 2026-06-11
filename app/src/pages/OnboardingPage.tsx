import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../hooks/useAuth'
import { OnboardingData, INITIAL_DATA } from '../components/onboarding/types'
import OnboardingLayout from '../components/onboarding/OnboardingLayout'
import Welcome from '../components/onboarding/steps/Welcome'
import Basics from '../components/onboarding/steps/Basics'
import TypicalDay from '../components/onboarding/steps/TypicalDay'
import Rhythms from '../components/onboarding/steps/Rhythms'
import LightsYouUp from '../components/onboarding/steps/LightsYouUp'
import PeopleAndTime from '../components/onboarding/steps/PeopleAndTime'
import Transition from '../components/onboarding/steps/Transition'
import HeavyStuff from '../components/onboarding/steps/HeavyStuff'
import SmallStuff from '../components/onboarding/steps/SmallStuff'
import IconPicker from '../components/onboarding/steps/IconPicker'
import Disclaimer from '../components/onboarding/steps/Disclaimer'

const TOTAL_STEPS = 10

interface OnboardingPageProps {
  onComplete?: () => void
}

export default function OnboardingPage({ onComplete }: OnboardingPageProps) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [data, setData] = useState<OnboardingData>(INITIAL_DATA)
  const [saving, setSaving] = useState(false)

  const update = (patch: Partial<OnboardingData>) => {
    setData(prev => ({ ...prev, ...patch }))
  }

  const next = () => setStep(s => s + 1)
  const back = () => setStep(s => Math.max(0, s - 1))

  const handleSubmit = async () => {
    if (!user) return
    setSaving(true)
    const { error } = await supabase.from('profiles').upsert({
      id: user.id,
      ...data,
      onboarding_complete: true,
    })
    setSaving(false)
    if (error) {
      alert('Something went wrong saving your profile. Please try again.')
      console.error(error)
      return
    }
    onComplete?.()
    navigate('/', { replace: true })
  }

  if (step === 0) {
    return <Welcome onNext={next} />
  }

  const screenStep = step

  return (
    <OnboardingLayout step={screenStep} totalSteps={TOTAL_STEPS} onBack={back}>
      {screenStep === 1 && <Basics data={data} onChange={update} onNext={next} />}
      {screenStep === 2 && <TypicalDay data={data} onChange={update} onNext={next} />}
      {screenStep === 3 && <Rhythms data={data} onChange={update} onNext={next} />}
      {screenStep === 4 && <LightsYouUp data={data} onChange={update} onNext={next} />}
      {screenStep === 5 && <PeopleAndTime data={data} onChange={update} onNext={next} />}
      {screenStep === 6 && <Transition onNext={next} />}
      {screenStep === 7 && <HeavyStuff data={data} onChange={update} onNext={next} />}
      {screenStep === 8 && <SmallStuff data={data} onChange={update} onNext={next} />}
      {screenStep === 9 && <IconPicker data={data} onChange={update} onNext={next} />}
      {screenStep === 10 && <Disclaimer data={data} onChange={update} onSubmit={handleSubmit} loading={saving} />}
    </OnboardingLayout>
  )
}
