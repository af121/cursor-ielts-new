import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return new NextResponse('AI not configured', { status: 500 })
  }
  // For now, just echo a stub analysis
  const fake = {
    band: 6.0,
    fluency: 6.5,
    grammar: 6.0,
    vocabulary: 6.0,
    pronunciation: 6.0,
    feedback: 'Good overall clarity. Work on connected speech and reduce hesitations.'
  }
  return NextResponse.json(fake)
}

