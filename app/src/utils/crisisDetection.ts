const CRISIS_KEYWORDS = [
  'suicide', 'kill myself', 'end my life', 'want to die',
  'dont want to be here', "don't want to be here",
  'hurt myself', 'self-harm', 'self harm', 'cutting myself', 'harming myself',
  'kill someone', 'hurt someone', 'harm someone',
  'no reason to live', 'better off dead', 'everyone would be better without me',
  'i want to disappear', 'end it all', 'take my own life', 'not worth living',
]

export function checkCrisisKeywords(text: string): boolean {
  const lower = text.toLowerCase()
  return CRISIS_KEYWORDS.some(keyword => lower.includes(keyword))
}
