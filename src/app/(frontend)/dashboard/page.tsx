import Link from 'next/link'
import { redirect } from 'next/navigation'
import { dashboardAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { LogoutButton, DeleteButton } from '@/dashboard/Buttons'

const fmt = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })

export default async function DashboardPage() {
  const user = await dashboardAuth.getCurrentUser()
  if (!user) redirect('/dashboard/login')
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'articles',
    draft: true,
    sort: '-publishAt',
    limit: 200,
    depth: 0,
    user,
    overrideAccess: false,
  })
  const now = Date.now()

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Articles</h1>
          <p className="text-sm text-gray-600">Times are shown in UTC. Signed in as {user.email}.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/articles/new" className="rounded-lg bg-[#F82B65] px-4 py-2 text-sm font-medium text-white hover:bg-[#E01E55]">
            New article
          </Link>
          <LogoutButton />
        </div>
      </div>

      {docs.length === 0 ? (
        <p className="rounded-xl bg-white p-8 text-center text-gray-600 ring-1 ring-gray-200">No articles yet.</p>
      ) : (
        <ul className="divide-y divide-gray-200 overflow-hidden rounded-xl bg-white ring-1 ring-gray-200">
          {docs.map((a) => {
            const live = a._status === 'published' && new Date(a.publishAt).getTime() <= now
            const scheduled = a._status === 'published' && !live
            const label = live ? 'Live' : scheduled ? 'Scheduled' : 'Draft'
            const color = live ? 'bg-green-100 text-green-800' : scheduled ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-700'
            return (
              <li key={a.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{a.title}</p>
                  <p className="text-xs text-gray-500">#{a.number} · {fmt.format(new Date(a.publishAt))}</p>
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${color}`}>{label}</span>
                <div className="flex items-center gap-3 text-sm">
                  <Link href={`/dashboard/articles/${a.id}`} className="font-medium text-[#F82B65] hover:underline">Edit</Link>
                  <DeleteButton id={String(a.id)} title={a.title} />
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </main>
  )
}
