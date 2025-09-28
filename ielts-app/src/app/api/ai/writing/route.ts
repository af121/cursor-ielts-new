import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return new NextResponse('AI not configured', { status: 500 })
  }
  const body = await request.json().catch(() => ({}))
  const { prompt, essay } = body
  if (!essay) return new NextResponse('Missing essay', { status: 400 })

  // Stub response – integrate OpenAI later
  const fakeBand = 6.5
  const feedback = {
    band: fakeBand,
    corrections: [],
    tips: ['Use more varied complex sentences', 'Improve lexical resource with topic-specific vocabulary'],
  }
  return NextResponse.json(feedback)
}

