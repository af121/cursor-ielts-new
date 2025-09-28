import { prisma } from '@/lib/prisma'

export async function userHasPremium(userId: string): Promise<boolean> {
  const sub = await prisma.subscription.findUnique({ where: { userId } })
  return !!sub && sub.plan === 'PREMIUM' && sub.status === 'active'
}

