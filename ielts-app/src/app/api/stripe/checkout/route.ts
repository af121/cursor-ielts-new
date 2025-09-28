import { NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'

export async function POST() {
  if (!process.env.STRIPE_SECRET_KEY) {
    return new NextResponse('Stripe not configured', { status: 500 })
  }
  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [
      { price: process.env.STRIPE_PRICE_ID || 'price_123', quantity: 1 },
    ],
    success_url: `${process.env.NEXTAUTH_URL}/dashboard?status=success`,
    cancel_url: `${process.env.NEXTAUTH_URL}/pricing?status=cancel`,
  })
  return NextResponse.json({ url: session.url })
}

