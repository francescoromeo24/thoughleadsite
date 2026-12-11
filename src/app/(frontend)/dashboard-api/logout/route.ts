import { NextResponse } from 'next/server'
import { dashboardAuth } from '@/lib/app-auth'

export async function POST() {
  await dashboardAuth.logout()
  return NextResponse.json({ ok: true })
}
