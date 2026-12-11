import type { Access, CollectionConfig, Where } from 'payload'
import { revalidatePath, revalidateTag } from 'next/cache'
import { ARTICLE_CATEGORIES } from '@/lib/categories'
import { computeReadTime } from '@/lib/article-meta'
import { getAudioDuration } from '@/lib/audio-duration'

export const ARTICLES_TAG = 'articles'

// Visitors only ever see articles that are published AND whose publish date has
// passed. Signed-in admins see everything (drafts and scheduled articles).
const readPublished: Access = ({ req }) => {
  if (req.user) return true
  const where: Where = {
    and: [
      { _status: { equals: 'published' } },
      { publishAt: { less_than_equal: new Date().toISOString() } },
    ],
  }
  return where
}

// CMS admins and dashboard editors can manage articles.
const isStaff: Access = ({ req }) => req.user?.collection === 'admins' || req.user?.collection === 'users'

const invalidate = () => {
  try {
    revalidateTag(ARTICLES_TAG, 'max')
    // Every public route (home, article pages, lists, sitemap, llms.txt)
    // shows article data, so refresh them all.
    revalidatePath('/', 'layout')
  } catch {
    // Not running inside a Next.js request (e.g. CLI seeding); the 60s ISR
    // window on the home page still picks the change up.
  }
}

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Articles' },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'publishAt', '_status', 'number'],
    description:
      'Schedule articles by setting a publish date and time and clicking Publish. An article goes live on the site once that moment has passed.',
  },
  defaultSort: '-publishAt',
  access: {
    read: readPublished,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
    readVersions: isStaff,
  },
  versions: { drafts: true },
  hooks: {
    beforeValidate: [
      // Reading time and audio duration are always derived, never typed in.
      async ({ data, originalDoc, req }) => {
        if (!data) return data
        if (typeof data.content === 'string') data.readTime = computeReadTime(data.content)
        const audioId = data.audio !== undefined ? data.audio : originalDoc?.audio
        const resolvedId = audioId && typeof audioId === 'object' ? audioId.id : audioId
        if (!resolvedId) {
          data.audioDuration = ''
        } else {
          const previousId = originalDoc?.audio && typeof originalDoc.audio === 'object' ? originalDoc.audio.id : originalDoc?.audio
          const audioChanged = resolvedId !== previousId
          const overridden = data.audioDuration !== undefined && data.audioDuration !== originalDoc?.audioDuration
          if (audioChanged || overridden || !originalDoc?.audioDuration) {
            const media = await req.payload.findByID({ collection: 'media', id: resolvedId, depth: 0, overrideAccess: true, req })
            data.audioDuration = media?.url ? await getAudioDuration(media.url) : ''
          } else {
            data.audioDuration = originalDoc.audioDuration
          }
        }
        return data
      },
      // Stable public number used in article URLs (/articles/N-title).
      async ({ data, operation, req }) => {
        if (operation !== 'create' || !data || data.number) return data
        const last = await req.payload.find({
          collection: 'articles',
          sort: '-number',
          limit: 1,
          depth: 0,
          draft: true,
          overrideAccess: true,
          select: { number: true },
          req,
        })
        data.number = (last.docs[0]?.number ?? 0) + 1
        return data
      },
    ],
    afterChange: [
      ({ doc }) => {
        invalidate()
        return doc
      },
    ],
    afterDelete: [
      ({ doc }) => {
        invalidate()
        return doc
      },
    ],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'excerpt', type: 'textarea', required: true },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      admin: { description: 'Cover image shown on cards and the article page.' },
    },
    {
      name: 'audio',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'MP3 audio version of the article (optional).' },
    },
    {
      name: 'content',
      type: 'textarea',
      required: true,
      admin: {
        rows: 24,
        description:
          'Markdown: ## headings, **bold**, *italic*, "- " bullet lists. Blank line between paragraphs.',
      },
    },
    {
      name: 'publishAt',
      type: 'date',
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
        description: 'Goes live at this date and time (once published). The newest live article is featured.',
      },
    },
    { name: 'author', type: 'text', defaultValue: 'Alan Gulino', admin: { position: 'sidebar' } },
    {
      name: 'category',
      type: 'select',
      options: ARTICLE_CATEGORIES,
      // Older articles may still store a retired category; never block saving them.
      validate: () => true as const,
      admin: { position: 'sidebar' },
    },
    {
      name: 'readTime',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true, description: 'Calculated automatically from the article text.' },
    },
    {
      name: 'audioDuration',
      type: 'text',
      admin: { position: 'sidebar', readOnly: true, description: 'Calculated automatically from the MP3 file.' },
    },
    {
      name: 'number',
      type: 'number',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Assigned automatically. Used in article links.',
      },
    },
  ],
}
