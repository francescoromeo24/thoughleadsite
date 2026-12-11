import { NextResponse } from 'next/server'
import { dashboardAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { saveArticle, ValidationError } from '@/lib/dashboard-articles'

type Ctx = { params: Promise<{ id: string }> }

export async function PATCH(req: Request, { params }: Ctx) {
  const user = await dashboardAuth.getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  const { id } = await params
  try {
    await saveArticle(await getPayloadClient(), user, await req.formData(), id)
    return NextResponse.json({ ok: true })
  } catch (e) {
    if (e instanceof ValidationError) return NextResponse.json({ error: e.message }, { status: 400 })
    console.error('dashboard update article failed', e)
    return NextResponse.json({ error: 'Could not save the article.' }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const user = await dashboardAuth.getCurrentUser()
  if (!user) return NextResponse.json({ error: 'Please sign in again.' }, { status: 401 })
  const { id } = await params
  try {
    const payload = await getPayloadClient()
    await payload.delete({ collection: 'articles', id, user, overrideAccess: false })
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('dashboard delete article failed', e)
    return NextResponse.json({ error: 'Could not delete the article.' }, { status: 500 })
  }
}
