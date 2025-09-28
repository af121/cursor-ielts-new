import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id
  const skillProgress = userId
    ? await prisma.skillProgress.findMany({ where: { userId } })
    : []

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      {!session && <p>Please sign in to view your progress.</p>}
      {session && (
        <div>
          <p className="text-gray-600">Welcome, {session.user?.name || session.user?.email}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {skillProgress.map(sp => (
              <div key={sp.id} className="border rounded p-4">
                <div className="font-medium">{sp.skill}</div>
                <div className="text-sm text-gray-600">Band estimate: {sp.bandEstimate ?? '—'}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

