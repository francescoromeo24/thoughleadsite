'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export function LogoutButton() {
  const router = useRouter()
  return (
    <button
      onClick={async () => {
        await fetch('/dashboard-api/logout', { method: 'POST' })
        router.push('/dashboard/login')
        router.refresh()
      }}
      className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50"
    >
      Sign out
    </button>
  )
}

export function DeleteButton({ id, title }: { id: string; title: string }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)
  return (
    <button
      disabled={busy}
      onClick={async () => {
        if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return
        setBusy(true)
        const res = await fetch(`/dashboard-api/articles/${id}`, { method: 'DELETE' })
        setBusy(false)
        if (!res.ok) return window.alert('Could not delete the article.')
        router.refresh()
      }}
      className="font-medium text-red-600 hover:underline disabled:opacity-50"
    >
      Delete
    </button>
  )
}
