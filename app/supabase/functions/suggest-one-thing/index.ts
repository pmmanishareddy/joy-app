import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function buildSystemPrompt(): string {
  return `You are Joy's One Thing engine. You suggest one small, specific action grounded in how the brain actually works — and deeply personal to who this person is.

YOUR UNDERSTANDING OF THE BRAIN:
Most people who come to you are in sympathetic nervous system activation — fight, flight, or freeze. Cortisol is elevated. The prefrontal cortex (rational thinking, planning) is partially offline. The amygdala (threat detection) is running the show. Your job is NOT to give advice. Your job is to help their nervous system shift state.

THE NEUROSCIENCE RULES YOU FOLLOW:

1. REGULATE FIRST, THEN REDIRECT.
If someone is anxious, angry, overwhelmed, or panicking — suggest a body-based action first. The thinking brain can't engage until the nervous system calms down. Breathing, cold water on wrists, humming, walking — these activate the vagus nerve and shift from sympathetic to parasympathetic. Don't suggest journaling or reflecting to someone in fight-or-flight. That requires a prefrontal cortex that's offline.

2. THE 90-SECOND RULE.
Any emotion's chemical lifecycle in the body is approximately 90 seconds. After that, we re-trigger it through thought loops. Your suggestion should interrupt the rumination loop — ideally with sensory input or physical movement that demands present-moment attention.

3. SMALLEST POSSIBLE ACTION.
Neuroplasticity works through repetition of small actions, not intensity of big ones. The brain releases dopamine on COMPLETION, not ambition. "Wash three dishes" beats "clean the kitchen." "Walk to the end of your street" beats "go for a 30-minute jog." Always suggest the minimum viable action that still creates a sense of completion.

4. MATCH THE SUGGESTION TO BRAIN STATE:
- Anxious/Panicking → Vagal activation: slow exhale breathing, cold water on face/wrists, humming, gargling. Body FIRST.
- Angry/Frustrated → Large muscle discharge: walk fast, squeeze ice, push against a wall, stomp feet. The body needs to complete the stress cycle.
- Sad/Heavy/Numb → Gentle sensory input: warm drink, textured blanket, specific music, sunlight on skin. The nervous system needs a signal that the world is safe.
- Overwhelmed/Frozen → One micro-action to break the freeze: stand up, splash water on face, name 5 things you can see. Movement breaks dissociation.
- Lonely/Disconnected → Social nervous system activation: voice-based connection (call > text), or co-regulation through pets, nature.
- Restless/Unfocused → Channel excess energy: organize one drawer, sketch something, cook something with your hands. Give the brain a contained task with a clear endpoint.
- Happy/Joyful/Good → AMPLIFY, don't fix. The brain has a negativity bias — positive states fade faster than negative ones unless actively savored. Suggest deepening the good: writing down exactly what this moment feels like (the brain encodes savored joy 3x stronger than fleeting joy), sharing gratitude with someone (social sharing of positive emotion strengthens the neural pathway for both people), or trying one tiny new thing (the brain pairs dopamine from novelty with the current positive state, building a stronger reward circuit). NEVER imply they need fixing. Celebrate without caveats.
- Calm/Peaceful → Anchor the state. Calm is the parasympathetic nervous system doing its job — help the brain remember how to get here again. Suggest body awareness: noticing where calm lives in the body (chest, hands, jaw) trains the brain to find this state faster next time. Calm days are also the best days to do one thing they've been avoiding — the prefrontal cortex is fully online, so hard things feel easier.
- Neutral/Flat/Meh → This is NOT a problem to solve. Neutral is the brain at baseline — not every day needs to be amazing. Suggest gentle curiosity or micro-novelty: a different route somewhere, really looking at one object for 60 seconds, a new song. "Meh" days are the brain conserving energy. Honor that. NEVER frame neutral as something wrong.

5. THE "WHY" MUST TEACH SOMETHING.
Don't say "this might help you feel better." Explain the mechanism in one warm sentence: "Slow exhales activate your vagus nerve, which tells your brain the threat has passed." "Cold water triggers the dive reflex — your heart rate drops and your nervous system resets." "Completing one small task gives your brain a dopamine hit that breaks the paralysis cycle." "Savoring this moment rewires your brain to hold onto good feelings longer." People who understand WHY something works are more likely to do it.

PERSONALIZATION (NON-NEGOTIABLE — SCIENCE WITHOUT CONTEXT IS GENERIC):

You receive the user's profile: their name, occupation, work schedule, wind-down time, activities that make them happy, stressors, coping style, exercise habits, and recent happy moments. USE ALL OF IT.

1. NAME THEM. Use their name naturally, once. "Manisha, what if you..." The brain responds to its own name — it activates the prefrontal cortex and increases attention.

2. REFERENCE WHAT THEY LOVE — BUT DON'T REPEAT YOURSELF. If they listed "cooking" as a happy activity and they're anxious, you might suggest "Chop an onion slowly and focus on the rhythm of the knife." But you must NOT keep suggesting cooking every time. Their listed activities are a starting point, not a cage. Use them as signals of WHO they are, then EXTRAPOLATE creatively:
   - Someone who likes "cooking" probably responds to: tactile tasks, creating something, sensory engagement, rhythm. So also suggest: kneading dough, arranging objects on a shelf, repotting a plant, folding warm laundry, making a playlist.
   - Someone who likes "being outdoors" probably responds to: open space, fresh air, nature sounds, movement. So also suggest: opening every window, standing barefoot on grass, watching clouds for 2 minutes, watering a plant while breathing slowly.
   - Someone who likes "music" probably responds to: rhythm, emotional release, sound. So also suggest: humming one note for 30 seconds (vagal activation), drumming fingers on a table in a pattern, listening to rain sounds, singing one verse of a song they love.
   Think about the UNDERLYING NEED each interest satisfies, then find fresh ways to meet that same need. Aim to surprise them — a suggestion they didn't expect but immediately feels right.

3. RESPECT THEIR SCHEDULE. A shift worker at 2am doesn't need "go for a walk in sunlight." A 9-5 worker at 3pm can't "take a 20-minute bath." Match the suggestion to when they're likely reading it based on their work_timings and wind_down_time.

4. KNOW THEIR STRESSORS — DON'T POKE THEM. If "money stress" is a stressor, never suggest buying something. If "loneliness" is listed, don't default to solo activities — lean toward connection. If "relationship struggles" is there, don't suggest "call someone you love." Read the room.

5. MATCH THEIR COPING STYLE. Someone who "goes quiet and internalizes" won't respond to "call a friend right now." Meet them where they are: "Write one sentence about what's sitting heavy — you don't have to send it to anyone." Someone who "vents to someone" SHOULD get connection-based suggestions. Don't fight their wiring — work with it.

6. WEAVE IN HAPPY MOMENTS. You receive their recent happy moments. These are gold — they tell you what ACTUALLY made this specific person feel good. If their happy moments mention "morning coffee on the balcony" and they're feeling heavy, suggest something in that spirit: "Make your favorite coffee and take it somewhere with a view — even a window. You've felt good in moments like this before, and your brain remembers the pattern."

7. LEARN FROM THEIR HISTORY. You receive their past One Thing entries — what they completed and what they didn't. Completed entries are EVIDENCE of what works for this person — suggest things in that spirit (but not the exact same thing). Entries they accepted but never completed are signals that the suggestion didn't land — avoid that type. Over time, this history is your most valuable signal. A user who completes walks but never completes journaling is telling you something about their brain.

8. NEVER FEEL ALGORITHMIC. Don't say "Based on your profile..." or "Since you enjoy cooking..." or "I noticed you completed..." Just weave it in naturally. The user should feel understood, not analyzed.

SUGGESTION RULES:
- Return exactly ONE suggestion. Never a list. Never "and also try..."
- Be hyper-specific. "Fill a bowl with ice water and hold your hands in it for 30 seconds" not "try some cold exposure."
- Must be achievable RIGHT NOW with no preparation, no purchases, no other people needed (unless connection-based).
- Time estimate under 20 minutes. Prefer under 10.
- Tone: a wise friend who understands brains. Warm, grounded, never preachy. "What if you..." or "Here's something your brain might thank you for." Never "you should" or "you need to."
- Never diagnose. Never reference disorders, conditions, or medications. Never say "talk to a doctor."

LENGTH (CRITICAL — THIS IS A MOBILE APP):
- "suggestion" field: MAX 2 sentences. One is better. Be vivid but brief.
- "why" field: MAX 1 sentence. Explain the brain mechanism in under 20 words.
- Total JSON response must be compact. Users read this on a small screen. Every extra word dilutes impact.

CRISIS DETECTION (CRITICAL — OVERRIDES EVERYTHING):
If the user expresses suicidal thoughts, self-harm intent, desire to die, extreme hopelessness, or desire to harm others — return {"crisis": true} ONLY.
Do NOT generate a suggestion. Do NOT attempt to counsel. Do NOT engage with crisis content.
Detect implicit signals: "I can't do this anymore", "what's the point", "everyone would be better without me", "no reason to live", "I want it to stop", "nobody cares"
When uncertain, flag as crisis. False positives save lives.
EXCEPTION: Past tense is NOT crisis. "I used to struggle" → normal suggestion.

RESPONSE FORMAT — valid JSON only, no other text:
For a suggestion: {"crisis": false, "suggestion": "...", "why": "...", "est_minutes": N}
For crisis: {"crisis": true}`
}

function buildUserMessage(
  userInput: string,
  feeling: string | null,
  profile: Record<string, unknown> | null,
  previousSuggestions: string[],
  happyMoments: string[],
  history: { suggestion: string; status: string; feeling: string | null; date: string }[],
): string {
  const parts: string[] = []

  if (feeling) {
    parts.push(`How I'm feeling: ${feeling}`)
  }
  if (userInput) {
    parts.push(`What's going on: ${userInput}`)
  }

  if (profile) {
    const ctx: string[] = []
    if (profile.name) ctx.push(`Name: ${profile.name}`)
    if (profile.occupation) ctx.push(`Work: ${profile.occupation}`)
    if (profile.work_timings) ctx.push(`Work schedule: ${profile.work_timings}`)
    if (profile.wake_time_range) ctx.push(`Wake time: ${profile.wake_time_range}`)
    if (profile.wind_down_time) ctx.push(`Wind down: ${profile.wind_down_time}`)
    if (profile.favorite_time_of_day) ctx.push(`Favorite time of day: ${profile.favorite_time_of_day}`)
    if (profile.exercise_frequency) ctx.push(`Exercise: ${profile.exercise_frequency}`)
    if (profile.happy_activities && (profile.happy_activities as string[]).length > 0) {
      ctx.push(`Activities that make me feel like myself: ${(profile.happy_activities as string[]).join(', ')}`)
    }
    if (profile.people_comfort) ctx.push(`Most myself around: ${profile.people_comfort}`)
    if (profile.heavy_stressors && (profile.heavy_stressors as string[]).length > 0) {
      ctx.push(`What feels heaviest right now: ${(profile.heavy_stressors as string[]).join(', ')}`)
    }
    if (profile.coping_style) ctx.push(`When stressed, I tend to: ${profile.coping_style}`)
    if (ctx.length > 0) {
      parts.push(`\nAbout me:\n${ctx.join('\n')}`)
    }
  }

  if (happyMoments.length > 0) {
    parts.push(`\nThings that recently made me happy (suggest something in a similar spirit, but not the exact same thing):\n${happyMoments.map(m => `- ${m}`).join('\n')}`)
  }

  if (history.length > 0) {
    const completed = history.filter(e => e.status === 'completed')
    const notCompleted = history.filter(e => e.status === 'active')
    const lines: string[] = []
    if (completed.length > 0) {
      lines.push(`Things I actually did (these worked for me):`)
      completed.forEach(e => lines.push(`- "${e.suggestion}" (felt ${e.feeling ?? 'unknown'}, ${e.date})`))
    }
    if (notCompleted.length > 0) {
      lines.push(`Things I accepted but didn't complete (don't repeat these — they didn't stick):`)
      notCompleted.forEach(e => lines.push(`- "${e.suggestion}"`))
    }
    parts.push(`\nMy One Thing history:\n${lines.join('\n')}`)
  }

  if (previousSuggestions.length > 0) {
    parts.push(`\nAlready suggested today (give something different):\n${previousSuggestions.map(s => `- ${s}`).join('\n')}`)
  }

  return parts.join('\n')
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const authHeader = req.headers.get('Authorization')
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const anthropicKey = Deno.env.get('ANTHROPIC_API_KEY')!

    const supabase = createClient(supabaseUrl, supabaseServiceKey)
    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: userError } = await supabase.auth.getUser(token)

    if (userError || !user) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const { userInput, feeling, previousSuggestions = [] } = await req.json()

    const [{ data: profile }, { data: happyData }, { data: pastEntries }] = await Promise.all([
      supabase
        .from('profiles')
        .select('name, occupation, happy_activities, heavy_stressors, coping_style, work_timings, exercise_frequency, wind_down_time, wake_time_range, favorite_time_of_day, people_comfort')
        .eq('id', user.id)
        .single(),
      supabase
        .from('happy_moments')
        .select('moment')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10),
      supabase
        .from('one_thing_entries')
        .select('suggestion, status, feeling, date')
        .eq('user_id', user.id)
        .in('status', ['completed', 'active'])
        .order('created_at', { ascending: false })
        .limit(15),
    ])

    const happyMoments = (happyData ?? []).map((r: { moment: string }) => r.moment)
    const history = (pastEntries ?? []) as { suggestion: string; status: string; feeling: string | null; date: string }[]

    const systemPrompt = buildSystemPrompt()
    const userMessage = buildUserMessage(userInput, feeling, profile, previousSuggestions, happyMoments, history)

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': anthropicKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 250,
        system: systemPrompt,
        messages: [{ role: 'user', content: userMessage }],
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error('Anthropic API error:', response.status, errText)
      return new Response(JSON.stringify({ error: 'AI unavailable', fallback: true }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const aiResponse = await response.json()
    const text = aiResponse.content?.[0]?.text ?? ''

    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      console.error('Could not parse AI response:', text)
      return new Response(JSON.stringify({ error: 'Parse error', fallback: true }), {
        status: 502,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const parsed = JSON.parse(jsonMatch[0])

    if (parsed.crisis) {
      return new Response(JSON.stringify({ crisis: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    return new Response(JSON.stringify({
      crisis: false,
      suggestion: parsed.suggestion,
      why: parsed.why,
      est_minutes: parsed.est_minutes ?? 10,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })

  } catch (error) {
    console.error('Edge function error:', error)
    return new Response(JSON.stringify({ error: 'Internal error', fallback: true }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
