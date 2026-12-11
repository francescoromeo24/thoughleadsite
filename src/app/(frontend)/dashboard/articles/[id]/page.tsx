import { notFound, redirect } from 'next/navigation'
import { dashboardAuth } from '@/lib/app-auth'
import { getPayloadClient } from '@/lib/payload'
import { ArticleForm } from '@/dashboard/ArticleForm'

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await dashboardAuth.getCurrentUser()
  if (!user) redirect('/dashboard/login')
  const { id } = await params
  const payload = await getPayloadClient()
  const a = await payload
    .findByID({ collection: 'articles', id, draft: true, depth: 1, user, overrideAccess: false })
    .catch(() => null)
  if (!a) notFound()
  const audio = typeof a.audio === 'object' && a.audio ? a.audio : null
  const image = typeof a.image === 'object' && a.image ? a.image : null
  return (
    <ArticleForm
      initial={{
        id: String(a.id),
        title: a.title,
        excerpt: a.excerpt,
        content: a.content,
        publishAt: a.publishAt,
        author: a.author ?? '',
        category: a.category ?? '',
        audioDuration: a.audioDuration ?? '',
        imageUrl: image?.url ?? null,
        status: a._status === 'published' ? 'published' : 'draft',
        imageName: image?.filename ?? null,
        audioName: audio?.filename ?? null,
      }}
    />
  )
}
