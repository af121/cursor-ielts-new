import Link from 'next/link'

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <nav className="border-b bg-white/70 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link href="/" className="font-bold">IELTS Prep</Link>
          <div className="flex gap-3 text-sm">
            <Link href="/dashboard">Dashboard</Link>
            <Link href="/practice">Practice</Link>
            <Link href="/mock-exam">Mock Exam</Link>
            <Link href="/study-plan">Study Plan</Link>
          </div>
          <div className="ml-auto flex gap-3 text-sm">
            <Link href="/login">Sign in</Link>
            <Link href="/register" className="px-3 py-1 bg-blue-600 text-white rounded">Join</Link>
          </div>
        </div>
      </nav>
      <div className="min-h-[calc(100vh-56px)]">{children}</div>
    </div>
  )
}

