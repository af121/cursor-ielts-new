import Link from 'next/link'

export default function PracticePage() {
  return (
    <div className="max-w-3xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Practice</h1>
      <p>Select a skill to start practicing.</p>
      <div className="grid grid-cols-2 gap-4">
        <Link className="border rounded p-4" href="/practice/listening">Listening</Link>
        <Link className="border rounded p-4" href="/practice/reading">Reading</Link>
        <Link className="border rounded p-4" href="/practice/writing">Writing</Link>
        <Link className="border rounded p-4" href="/practice/speaking">Speaking</Link>
      </div>
    </div>
  )
}

