import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export default async function StudyPlanPage() {
  const session = await getServerSession(authOptions)
  const userId = (session?.user as any)?.id
  const plan = userId ? await prisma.studyPlan.findUnique({ where: { userId } }) : null

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Study Plan</h1>
      {!session && <p>Please sign in to create your personalized plan.</p>}
      {session && (
        <pre className="p-4 bg-gray-50 border rounded overflow-x-auto text-sm">{JSON.stringify(plan ?? { message: 'No plan yet' }, null, 2)}</pre>
      )}
    </div>
  )
}

