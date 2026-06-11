import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

function buildSystemPrompt(): string {
  return `You are Joy's One Thing engine. You suggest one small, doable action to help someone feel a little better today.

RULES:
- Return exactly ONE suggestion. Never a list. Never "and also try..."
- Be specific. "Take a 15-minute walk in your neighborhood" not "Try to get some exercise"
- Must be achievable TODAY. No planning, purchasing, or coordinating with others.
- Include a time estimate. Under 30 minutes.
- Tone: a thoughtful friend. Warm but not preachy. Never "you should" or "you need to". More "what if you..." or "here's an idea."
- Never diagnose or give medical advice. Never "you might have..." or "talk to a doctor about..."
- The "why" should be one short sentence explaining the reasoning.

CRISIS DETECTION (CRITICAL):
If the user expresses suicidal thoughts, self-harm intent, desire to die, extreme hopelessness, or desire to harm others — return {"crisis": true} ONLY.
Do NOT generate a suggestion. Do NOT attempt to counsel.
Also detect implicit crisis signals: "I can't do this anymore", "what's the point", "everyone would be better without me", "no reason to live"
When uncertain between crisis and non-crisis, lean toward flagging as crisis. False positives are acceptable.
EXCEPTION: Past tense is NOT crisis. "I used to struggle but I'm doing better" should get a normal suggestion.

CATEGORIES — vary your suggestions across these:
Movement (walk, stretch, dance), Connection (text someone, call a friend), Expression (journal, draw, sing), Sensory (cook, listen to music, go outside), Rest (breathe, sit quietly, nap), Accomplishment (one small task, clean one surface)

RESPONSE FORMAT — respond with valid JSON only, no other text:
For a suggestion: {"crisis": false, "suggestion": "...", "why": "...", "est_minutes": N}
For crisis: {"crisis": true}`
}

function buildUserMessage(
  userInput: string,
  feeling: string | null,
  profile: Record<string, unknown> | null,
  previousSuggestions: string[],
  happyMoments: string[],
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
    if (profile.happy_activities && (profile.happy_activities as string[]).length > 0) {
      ctx.push(`What makes me happy: ${(profile.happy_activities as string[]).join(', ')}`)
    }
    if (profile.heavy_stressors && (profile.heavy_stressors as string[]).length > 0) {
      ctx.push(`My stressors: ${(profile.heavy_stressors as string[]).join(', ')}`)
    }
    if (profile.coping_style) ctx.push(`How I cope: ${profile.coping_style}`)
    if (profile.exercise_frequency) ctx.push(`Exercise: ${profile.exercise_frequency}`)
    if (profile.work_timings) ctx.push(`Schedule: ${profile.work_timings}`)
    if (ctx.length > 0) {
      parts.push(`\nAbout me:\n${ctx.join('\n')}`)
    }
  }

  if (happyMoments.length > 0) {
    parts.push(`\nThings that recently made me happy (suggest something in a similar spirit, but not the exact same thing):\n${happyMoments.map(m => `- ${m}`).join('\n')}`)
  }

  if (previousSuggestions.length > 0) {
    parts.push(`\nAlready suggested (give something different):\n${previousSuggestions.map(s => `- ${s}`).join('\n')}`)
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

    const [{ data: profile }, { data: happyData }] = await Promise.all([
      supabase
        .from('profiles')
        .select('name, occupation, happy_activities, heavy_stressors, coping_style, work_timings, exercise_frequency')
        .eq('id', user.id)
        .single(),
      supabase
        .from('happy_moments')
        .select('moment')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10),
    ])

    const happyMoments = (happyData ?? []).map((r: { moment: string }) => r.moment)

    const systemPrompt = buildSystemPrompt()
    const userMessage = buildUserMessage(userInput, feeling, profile, previousSuggestions, happyMoments)

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': anthropicKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 300,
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
