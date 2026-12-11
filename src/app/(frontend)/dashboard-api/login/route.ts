import { NextResponse } from 'next/server'
import { dashboardAuth } from '@/lib/app-auth'

const failures = new Map<string, { n: number; until: number }>()

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { email?: string; password?: string } | null
  const email = (body?.email ?? '').trim().toLowerCase()
  const key = email || 'unknown'
  const f = failures.get(key)
  if (f && f.until > Date.now() && f.n >= 8)
    return NextResponse.json({ error: 'Too many attempts. Try again in a few minutes.' }, { status: 429 })

  const user = await dashboardAuth.login(email, body?.password ?? '')
  if (!user) {
    const prev = f && f.until > Date.now() ? f.n : 0
    failures.set(key, { n: prev + 1, until: Date.now() + 10 * 60 * 1000 })
    return NextResponse.json({ error: 'Incorrect email or password.' }, { status: 401 })
  }
  failures.delete(key)
  return NextResponse.json({ ok: true })
}
