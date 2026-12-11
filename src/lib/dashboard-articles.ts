import type { Payload } from 'payload'
import { ARTICLE_CATEGORIES } from '@/lib/categories'

type DashboardUser = NonNullable<Parameters<Payload['create']>[0]['user']>

const MAX_IMAGE = 10 * 1024 * 1024
const MAX_AUDIO = 60 * 1024 * 1024

export class ValidationError extends Error {}

function text(form: FormData, key: string, max = 200_000) {
  const v = form.get(key)
  const s = typeof v === 'string' ? v.trim() : ''
  if (s.length > max) throw new ValidationError(`${key} is too long.`)
  return s
}

async function uploadMedia(
  payload: Payload,
  user: DashboardUser,
  file: File,
  alt: string,
  kind: 'image' | 'audio',
) {
  if (kind === 'image' && !file.type.startsWith('image/')) throw new ValidationError('Cover must be an image file.')
  if (kind === 'audio' && !(file.type === 'audio/mpeg' || file.name.toLowerCase().endsWith('.mp3')))
    throw new ValidationError('Audio must be an MP3 file.')
  if (file.size > (kind === 'image' ? MAX_IMAGE : MAX_AUDIO))
    throw new ValidationError(kind === 'image' ? 'Cover image is larger than 10 MB.' : 'MP3 is larger than 60 MB.')
  const data = Buffer.from(await file.arrayBuffer())
  const doc = await payload.create({
    collection: 'media',
    data: { alt },
    file: { data, mimetype: kind === 'audio' ? 'audio/mpeg' : file.type, name: file.name, size: data.length },
    user,
    overrideAccess: false,
  })
  return doc.id
}

// Validates the dashboard form and creates or updates an article.
export async function saveArticle(payload: Payload, user: DashboardUser, form: FormData, id?: string) {
  const title = text(form, 'title', 300)
  const excerpt = text(form, 'excerpt', 2000)
  const content = text(form, 'content')
  if (!title || !excerpt || !content) throw new ValidationError('Title, excerpt and content are required.')

  const publishAt = new Date(text(form, 'publishAt'))
  if (Number.isNaN(publishAt.getTime())) throw new ValidationError('Choose a valid publish date and time.')

  const status = text(form, 'status')
  if (status !== 'published' && status !== 'draft') throw new ValidationError('Invalid status.')

  const category = text(form, 'category')
  if (category && !(ARTICLE_CATEGORIES as string[]).includes(category)) throw new ValidationError('Invalid category.')

  const data: Record<string, unknown> = {
    title,
    excerpt,
    content,
    publishAt: publishAt.toISOString(),
    author: text(form, 'author', 120) || 'Alan Gulino',
    // readTime and audioDuration are derived on the server; never accepted from the form.
    category: category || null,
    _status: status,
  }

  const image = form.get('image')
  if (image instanceof File && image.size > 0) data.image = await uploadMedia(payload, user, image, title, 'image')
  else if (!id) throw new ValidationError('A cover image is required.')

  const audio = form.get('audio')
  if (audio instanceof File && audio.size > 0) data.audio = await uploadMedia(payload, user, audio, `Audio: ${title}`, 'audio')
  else if (form.get('removeAudio') === 'on') data.audio = null

  if (id) {
    return payload.update({
      collection: 'articles',
      id,
      data,
      draft: status === 'draft',
      user,
      overrideAccess: false,
    })
  }
  return payload.create({
    collection: 'articles',
    data: data as never,
    draft: status === 'draft',
    user,
    overrideAccess: false,
  })
}
