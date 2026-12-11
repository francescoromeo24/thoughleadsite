import { NextResponse } from 'next/server'
import { dashboardAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { saveArticle, ValidationError } from '@/lib/dashboard-articles'

export async function POST(req: Request) {
  const user = await dashboardAuth.getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  try {
    const doc = await saveArticle(await getPayloadClient(), user, await req.formData())
    return NextResponse.json({ ok: true, id: doc.id })
  } catch (e) {
    if (e instanceof ValidationError) return NextResponse.json({ error: e.message }, { status: 400 })
    console.error('dashboard create article failed', e)
    return NextResponse.json({ error: 'Could not save the article.' }, { status: 500 })
  }
}
